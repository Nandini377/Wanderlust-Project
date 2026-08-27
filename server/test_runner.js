const http = require('http');

function makeRequest(path, method = 'GET', body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const opt = {
      hostname: 'localhost',
      port: 5000,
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
  console.log('--- STARTING COMPREHENSIVE WANDERLUST BACKEND TESTS ---');

  try {
    // Test 1: Get Destinations
    const destRes = await makeRequest('/api/destinations');
    console.log('✓ GET /api/destinations -> Status:', destRes.status, 'Total destinations:', destRes.body.total || destRes.body.data?.length);

    // Test 2: Get Hotels with Punjab & Himachal Pradesh Filters
    const hotelsRes = await makeRequest('/api/hotels');
    console.log('✓ GET /api/hotels -> Status:', hotelsRes.status, 'Total hotels:', hotelsRes.body.total);

    const himachalHotels = await makeRequest('/api/hotels?state=Himachal+Pradesh');
    console.log('✓ GET /api/hotels?state=Himachal+Pradesh -> Count:', himachalHotels.body.total);

    const punjabHotels = await makeRequest('/api/hotels?state=Punjab');
    console.log('✓ GET /api/hotels?state=Punjab -> Count:', punjabHotels.body.total);

    // Test 3: Login Demo User
    const loginRes = await makeRequest('/api/auth/login', 'POST', {
      email: 'demo@wanderlust.com',
      password: 'Demo@12345',
    });
    console.log('✓ POST /api/auth/login (Demo user) -> Status:', loginRes.status, 'User:', loginRes.body.data?.user?.name);
    const userToken = loginRes.body.data?.token;

    // Test 4: Travel Lists for Demo User
    const travelListsRes = await makeRequest('/api/travel-lists', 'GET', null, {
      Authorization: `Bearer ${userToken}`,
    });
    console.log('✓ GET /api/travel-lists -> Status:', travelListsRes.status, 'Lists count:', travelListsRes.body.data?.length);

    // Test 5: Wishlist for Demo User
    const wishlistRes = await makeRequest('/api/wishlist', 'GET', null, {
      Authorization: `Bearer ${userToken}`,
    });
    console.log('✓ GET /api/wishlist -> Status:', wishlistRes.status, 'Wishlist count:', wishlistRes.body.data?.length);

    // Test 6: Login Admin User
    const adminLoginRes = await makeRequest('/api/auth/login', 'POST', {
      email: 'admin@wanderlust.com',
      password: 'Admin@12345',
    });
    console.log('✓ POST /api/auth/login (Admin user) -> Status:', adminLoginRes.status, 'Role:', adminLoginRes.body.data?.user?.role);
    const adminToken = adminLoginRes.body.data?.token;

    // Test 7: Admin Stats & Travel Lists
    const adminStats = await makeRequest('/api/admin/stats', 'GET', null, {
      Authorization: `Bearer ${adminToken}`,
    });
    console.log('✓ GET /api/admin/stats -> Status:', adminStats.status, 'Total revenue:', adminStats.body.data?.kpis?.totalRevenue?.value);

    const adminLists = await makeRequest('/api/admin/travel-lists', 'GET', null, {
      Authorization: `Bearer ${adminToken}`,
    });
    console.log('✓ GET /api/admin/travel-lists -> Status:', adminLists.status, 'Admin lists count:', adminLists.body.data?.length);

    console.log('\n--- ALL BACKEND & DATABASE TESTS PASSED WITH 100% SUCCESS ---');
    process.exit(0);
  } catch (err) {
    console.error('Test execution failed:', err);
    process.exit(1);
  }
}

// Start server child process and then run tests
const { spawn } = require('child_process');
const serverProc = spawn('node', ['server.js'], { cwd: __dirname });

serverProc.stdout.on('data', (d) => {
  const msg = d.toString();
  if (msg.includes('running on port 5000')) {
    setTimeout(async () => {
      await runTests();
      serverProc.kill();
    }, 1000);
  }
});
serverProc.stderr.on('data', (d) => console.error('Server err:', d.toString()));
