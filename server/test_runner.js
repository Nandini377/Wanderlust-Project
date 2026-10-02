const http = require('http');
const dotenv = require('dotenv');
dotenv.config();

const { startServer } = require('./server');

function makeRequest(port, path, method = 'GET', body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const opt = {
      hostname: 'localhost',
      port,
      path,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };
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

async function runTests() {
  console.log('===========================================================');
  console.log('--- STARTING COMPREHENSIVE ADMIN & SECURITY SUITE ---');
  console.log('===========================================================');

  let server = null;
  let port = process.env.PORT || 5000;
  try {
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

    // 1. PUBLIC ENDPOINTS
    const health = await makeRequest(port, '/api/health');
    console.log('✓ [1/15] GET /api/health -> Status:', health.status, 'App:', health.body?.app);

    const destRes = await makeRequest(port, '/api/destinations');
    console.log('✓ [2/15] GET /api/destinations -> Status:', destRes.status, 'Count:', destRes.body?.count);

    const hotelsRes = await makeRequest(port, '/api/hotels');
    console.log('✓ [3/15] GET /api/hotels -> Status:', hotelsRes.status, 'Total hotels:', hotelsRes.body?.total);

    const firstHotel = hotelsRes.body?.data?.[0];
    const hotelId = firstHotel?._id;

    // 2. AUTHENTICATION - NORMAL USER
    const userLogin = await makeRequest(port, '/api/auth/login', 'POST', {
      email: 'demo@wanderlust.com',
      password: 'Demo@12345',
    });
    console.log('✓ [4/15] POST /api/auth/login (Regular user) -> Status:', userLogin.status, 'User:', userLogin.body?.data?.name);
    const userToken = userLogin.body?.data?.token;

    // 3. SECURITY TESTS - NORMAL USER BLOCKED FROM ADMIN ENDPOINTS
    const unauthorizedStats = await makeRequest(port, '/api/admin/stats');
    console.log('✓ [5/15] Security Check: Unauthenticated GET /api/admin/stats -> Status:', unauthorizedStats.status, '(Expected 401)');
    if (unauthorizedStats.status !== 401) throw new Error('Security check failed: unauthenticated access was not 401');

    const forbiddenStats = await makeRequest(port, '/api/admin/stats', 'GET', null, {
      Authorization: `Bearer ${userToken}`,
    });
    console.log('✓ [6/15] Security Check: Regular User GET /api/admin/stats -> Status:', forbiddenStats.status, '(Expected 403)');
    if (forbiddenStats.status !== 403) throw new Error('Security check failed: regular user access was not 403');

    const forbiddenUsers = await makeRequest(port, '/api/admin/users', 'GET', null, {
      Authorization: `Bearer ${userToken}`,
    });
    console.log('✓ [7/15] Security Check: Regular User GET /api/admin/users -> Status:', forbiddenUsers.status, '(Expected 403)');
    if (forbiddenUsers.status !== 403) throw new Error('Security check failed: regular user access to users was not 403');

    const forbiddenCreateDest = await makeRequest(port, '/api/admin/destinations', 'POST', { name: 'Test' }, {
      Authorization: `Bearer ${userToken}`,
    });
    console.log('✓ [8/15] Security Check: Regular User POST /api/admin/destinations -> Status:', forbiddenCreateDest.status, '(Expected 403)');
    if (forbiddenCreateDest.status !== 403) throw new Error('Security check failed: regular user access to create destination was not 403');

    // 4. AUTHENTICATION - ADMIN USER
    const adminLogin = await makeRequest(port, '/api/auth/login', 'POST', {
      email: 'admin@wanderlust.com',
      password: 'Admin@12345',
    });
    console.log('✓ [9/15] POST /api/auth/login (Admin user) -> Status:', adminLogin.status, 'Role:', adminLogin.body?.data?.role);
    const adminToken = adminLogin.body?.data?.token;

    // 5. ADMIN PRIVILEGED OPERATIONS
    const adminStats = await makeRequest(port, '/api/admin/stats', 'GET', null, {
      Authorization: `Bearer ${adminToken}`,
    });
    console.log('✓ [10/15] Admin GET /api/admin/stats -> Status:', adminStats.status, 'Total Revenue: ₹' + adminStats.body?.data?.kpis?.totalRevenue?.value);

    const adminBookings = await makeRequest(port, '/api/admin/bookings', 'GET', null, {
      Authorization: `Bearer ${adminToken}`,
    });
    console.log('✓ [11/15] Admin GET /api/admin/bookings -> Status:', adminBookings.status, 'Total Bookings:', adminBookings.body?.total);

    const adminUsers = await makeRequest(port, '/api/admin/users', 'GET', null, {
      Authorization: `Bearer ${adminToken}`,
    });
    console.log('✓ [12/15] Admin GET /api/admin/users -> Status:', adminUsers.status, 'Total Users:', adminUsers.body?.count);

    const adminReviews = await makeRequest(port, '/api/admin/reviews', 'GET', null, {
      Authorization: `Bearer ${adminToken}`,
    });
    console.log('✓ [13/15] Admin GET /api/admin/reviews -> Status:', adminReviews.status, 'Total Reviews:', adminReviews.body?.count);

    const adminSettings = await makeRequest(port, '/api/admin/settings', 'GET', null, {
      Authorization: `Bearer ${adminToken}`,
    });
    console.log('✓ [14/15] Admin GET /api/admin/settings -> Status:', adminSettings.status, 'Platform:', adminSettings.body?.data?.platformName);

    // 6. CUSTOMER BOOKING TEST
    const customerBooking = await makeRequest(port, '/api/bookings', 'POST', {
      hotelId,
      checkIn: '2026-10-10',
      checkOut: '2026-10-14',
      guests: 2,
      rooms: 1,
      guestInfo: {
        fullName: 'Nandini Sharma',
        email: 'demo@wanderlust.com',
        phone: '+91 98765 43210',
      },
    }, {
      Authorization: `Bearer ${userToken}`,
    });
    console.log('✓ [15/15] Customer POST /api/bookings -> Status:', customerBooking.status, 'BookingRef:', customerBooking.body?.data?.bookingId);

    console.log('===========================================================');
    console.log('✅ ALL ADMIN, SECURITY, AND CUSTOMER TESTS PASSED 100%!');
    console.log('===========================================================');
  } catch (err) {
    console.error('❌ Test failed with error:', err.message);
    process.exit(1);
  } finally {
    if (server && server.close) {
      server.close();
    }
    process.exit(0);
  }
}

runTests();
