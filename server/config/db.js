const mongoose = require('mongoose');

let mongoServer;

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/wanderlust';
  
  try {
    // Attempt connecting to the configured MONGO_URI
    console.log(`[DB] Attempting connection to MongoDB at: ${uri}...`);
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`[DB] MongoDB Connected successfully: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.warn(`[DB] Could not connect to local/remote MongoDB (${err.message}).`);
    console.log(`[DB] Starting embedded MongoMemoryServer fallback for seamless zero-setup execution...`);

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      mongoServer = await MongoMemoryServer.create();
      const memoryUri = mongoServer.getUri();
      
      const conn = await mongoose.connect(memoryUri);
      console.log(`[DB] Connected to embedded in-memory MongoDB server: ${memoryUri}`);
      return conn;
    } catch (memErr) {
      console.error(`[DB] Failed to start in-memory MongoDB:`, memErr.message);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
