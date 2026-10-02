const http = require('http');
const dotenv = require('dotenv');
dotenv.config();

const { startServer } = require('./server');

function makeRequest(port, path, method = 'GET', body = null, token = null) {
  return new Promise((resolve, reject) => {
    const opt = {
      hostname: 'localhost',
      port,
      path: '/api' + path,
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      opt.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(opt, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runMultiAdminTestSuite() {
  console.log('===========================================================');
  console.log('--- STARTING COMPREHENSIVE MULTI-ADMIN VERIFICATION ---');
  console.log('===========================================================');

  let server = null;
  let port = process.env.PORT || 5000;

  try {
    // Check if server is already running
    const isRunning = await new Promise((resolve) => {
      const ping = http.get(`http://localhost:${port}/api/health`, (res) => {
        resolve(res.statusCode === 200);
      });
      ping.on('error', () => resolve(false));
    });

    if (!isRunning) {
      server = await startServer();
      port = server.address().port;
    } else {
      console.log(`[Test] Using live running server at http://localhost:${port}`);
    }

    // 1. Health check
    const health = await makeRequest(port, '/health');
    console.log(`✓ [1/10] Server Health: ${health.status} (${health.body.message})`);

    // 2. Scenario 1: Admin 1 Login (admin@wanderlust.com)
    console.log('\n--- Scenario 1: Admin 1 (admin@wanderlust.com) ---');
    const admin1Login = await makeRequest(port, '/auth/login', 'POST', {
      email: 'admin@wanderlust.com',
      password: 'Admin@12345',
    });
    console.log(`✓ [2/10] Admin 1 Login Status: ${admin1Login.status} - Role: ${admin1Login.body?.data?.role}`);
    if (admin1Login.status !== 200 || admin1Login.body?.data?.role !== 'admin') {
      throw new Error('Admin 1 login failed or role is not admin');
    }
    const admin1Token = admin1Login.body.token;

    // Verify Admin 1 can access /api/admin/stats and /api/admin/users
    const admin1Stats = await makeRequest(port, '/admin/stats', 'GET', null, admin1Token);
    console.log(`✓ [3/10] Admin 1 GET /api/admin/stats -> Status: ${admin1Stats.status}, Users: ${admin1Stats.body?.data?.totalUsers}, Hotels: ${admin1Stats.body?.data?.totalHotels}, Revenue: ₹${admin1Stats.body?.data?.totalRevenue}`);
    if (admin1Stats.status !== 200) throw new Error('Admin 1 cannot access /admin/stats');

    // 3. Scenario 2: Normal User (role: user) Security Check
    console.log('\n--- Scenario 2: Normal User (role = user) Access Control ---');
    let userLogin = await makeRequest(port, '/auth/login', 'POST', {
      email: 'user.test@wanderlust.com',
      password: 'Password@123',
    });

    if (userLogin.status !== 200) {
      const userReg = await makeRequest(port, '/auth/register', 'POST', {
        name: 'Regular Traveler',
        email: 'user.test@wanderlust.com',
        password: 'Password@123',
      });
      userLogin = userReg;
    }

    const userToken = userLogin.body?.token;
    const userRole = userLogin.body?.data?.role || userLogin.body?.user?.role;
    console.log(`✓ [4/10] Normal User Login Status: ${userLogin.status} - Role: ${userRole}`);

    // Normal User attempts /api/admin/stats -> must be 403 Forbidden
    const userStatsAttempt = await makeRequest(port, '/admin/stats', 'GET', null, userToken);
    console.log(`✓ [5/10] Security Check: Normal User GET /api/admin/stats -> Status: ${userStatsAttempt.status} (Expected 403 Forbidden)`);
    if (userStatsAttempt.status !== 403) throw new Error(`Expected 403 for regular user, got ${userStatsAttempt.status}`);

    // Normal User attempts /api/admin/users -> must be 403 Forbidden
    const userUsersAttempt = await makeRequest(port, '/admin/users', 'GET', null, userToken);
    console.log(`✓ [6/10] Security Check: Normal User GET /api/admin/users -> Status: ${userUsersAttempt.status} (Expected 403 Forbidden)`);
    if (userUsersAttempt.status !== 403) throw new Error(`Expected 403 for regular user, got ${userUsersAttempt.status}`);

    // 4. Scenario 3: Create Admin 2 via Admin 1 & Verify Identical Admin Permissions
    console.log('\n--- Scenario 3: Create Admin 2 (admin2@wanderlust.com) & Verify Permissions ---');
    const admin2Email = `admin2_${Date.now()}@wanderlust.com`;
    const createAdmin2 = await makeRequest(
      port,
      '/admin/users',
      'POST',
      {
        name: 'Secondary Admin',
        email: admin2Email,
        password: 'AdminPassword@123',
        phone: '+91 98765 00002',
        role: 'admin',
      },
      admin1Token
    );
    console.log(`✓ [7/10] Admin 1 creates Admin 2 -> Status: ${createAdmin2.status} - Email: ${createAdmin2.body?.data?.email}, Role: ${createAdmin2.body?.data?.role}`);
    if (createAdmin2.status !== 201 || createAdmin2.body?.data?.role !== 'admin') {
      throw new Error('Failed to create Admin 2');
    }

    // Admin 2 Login
    const admin2Login = await makeRequest(port, '/auth/login', 'POST', {
      email: admin2Email,
      password: 'AdminPassword@123',
    });
    console.log(`✓ [8/10] Admin 2 Login -> Status: ${admin2Login.status} - User: ${admin2Login.body?.data?.name}, Role: ${admin2Login.body?.data?.role}`);
    if (admin2Login.status !== 200 || admin2Login.body?.data?.role !== 'admin') {
      throw new Error('Admin 2 login failed');
    }
    const admin2Token = admin2Login.body.token;

    // Verify Admin 2 can access all Admin APIs identically to Admin 1
    const admin2UsersAccess = await makeRequest(port, '/admin/users', 'GET', null, admin2Token);
    const admin2BookingsAccess = await makeRequest(port, '/admin/bookings', 'GET', null, admin2Token);
    console.log(`✓ [9/10] Admin 2 Access: GET /api/admin/users -> Status: ${admin2UsersAccess.status} (${admin2UsersAccess.body?.count} users), GET /api/admin/bookings -> Status: ${admin2BookingsAccess.status}`);
    if (admin2UsersAccess.status !== 200 || admin2BookingsAccess.status !== 200) {
      throw new Error('Admin 2 does not have full admin access');
    }

    // 5. Scenario 4: Role Promotion & Demotion Lifecycle
    console.log('\n--- Scenario 4: Promote & Demote Lifecycle Verification ---');
    const targetUserId = userLogin.body?.data?._id || userLogin.body?.user?._id;
    
    // Admin 2 promotes Normal User to Admin
    const promoteUser = await makeRequest(
      port,
      `/admin/users/${targetUserId}/role`,
      'PUT',
      { role: 'admin' },
      admin2Token
    );
    console.log(`✓ [10/10] (a) Admin 2 promotes Normal User -> Status: ${promoteUser.status} - New Role: ${promoteUser.body?.data?.role}`);
    if (promoteUser.status !== 200 || promoteUser.body?.data?.role !== 'admin') {
      throw new Error('Role promotion failed');
    }

    // Verify promoted user can now access admin endpoints
    const promotedUserAccess = await makeRequest(port, '/admin/stats', 'GET', null, userToken);
    console.log(`         (b) Promoted User GET /api/admin/stats -> Status: ${promotedUserAccess.status} (Expected 200 OK)`);
    if (promotedUserAccess.status !== 200) throw new Error('Promoted user failed to access admin endpoints');

    // Admin 1 demotes user back to regular user
    const demoteUser = await makeRequest(
      port,
      `/admin/users/${targetUserId}/role`,
      'PUT',
      { role: 'user' },
      admin1Token
    );
    console.log(`         (c) Admin 1 demotes user back to 'user' -> Status: ${demoteUser.status} - Role: ${demoteUser.body?.data?.role}`);
    if (demoteUser.status !== 200 || demoteUser.body?.data?.role !== 'user') {
      throw new Error('Role demotion failed');
    }

    // Verify demoted user is immediately forbidden from admin endpoints
    const demotedUserAccess = await makeRequest(port, '/admin/stats', 'GET', null, userToken);
    console.log(`         (d) Demoted User GET /api/admin/stats -> Status: ${demotedUserAccess.status} (Expected 403 Forbidden)`);
    if (demotedUserAccess.status !== 403) throw new Error('Demoted user still has admin access');

    console.log('\n===========================================================');
    console.log('🎉 ALL MULTI-ADMIN & DATABASE ROLE SECURITY TESTS PASSED 100%!');
    console.log('===========================================================');

    if (server && server.close) server.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ MULTI-ADMIN TEST SUITE FAILED:', err.message);
    if (server && server.close) server.close();
    process.exit(1);
  }
}

runMultiAdminTestSuite();
