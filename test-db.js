import { MongoClient } from 'mongoose';
import * as dotenv from 'dotenv';
import * as path from 'path';

async function testConnection() {
  dotenv.config({ path: path.join(__dirname, 'backend', '.env') });
  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    console.error('MONGODB_URI not found in .env');
    process.exit(1);
  }

  console.log('Connecting to MongoDB...');
  // Using a simple mongoose connection test
  const mongoose = require('mongoose');
  try {
    await mongoose.connect(uri);
    console.log('Successfully connected to MongoDB!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
}

testConnection();
