const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('../config/db');
const seedDatabase = require('./seedData');

const runSeeder = async () => {
  try {
    await connectDB();
    await seedDatabase();
    console.log('[Seeder] Seeding process finished successfully.');
    process.exit(0);
  } catch (error) {
    console.error('[Seeder] Execution failed:', error.message);
    process.exit(1);
  }
};

runSeeder();
