const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });
const uri = process.env.MONGODB_URI;

async function check() {
  console.log('--- DB Diagnosis ---');
  if (!uri) {
    console.error('Error: MONGODB_URI is missing in .env');
    process.exit(1);
  }

  try {
    console.log('Connecting to Atlas...');
    await mongoose.connect(uri);
    console.log('✅ Connection Successful!');

    // Check collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections found:', collections.map(c => c.name).join(', '));

    // Stats
    const mealsCount = await mongoose.connection.db.collection('meals').countDocuments();
    const vendorsCount = await mongoose.connection.db.collection('vendors').countDocuments();
    console.log(`Summary: ${mealsCount} meals, ${vendorsCount} vendors.`);

    await mongoose.disconnect();
    console.log('Disconnected.');
  } catch (err) {
    console.error('❌ Connection Failed:', err.message);
  }
}

check();
