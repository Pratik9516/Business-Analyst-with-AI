const mongoose = require('mongoose');
require('dotenv').config();

async function dropFirms() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/test';
    await mongoose.connect(uri);
    console.log(`Connected to database: ${mongoose.connection.name}`);
    
    // Check if firms collection exists
    const collections = await mongoose.connection.db.listCollections({ name: 'firms' }).toArray();
    
    if (collections.length > 0) {
      await mongoose.connection.db.collection('firms').drop();
      console.log('Successfully dropped the unnecessary "firms" collection.');
    } else {
      console.log('Collection "firms" does not exist.');
    }
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

dropFirms();
