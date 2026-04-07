const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGO_URI || process.env.MONGO_URL;
  if (!uri) {
    console.error('MONGO_URI not configured in environment variables.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected.');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    if (error.name === 'MongooseServerSelectionError' || error.message?.includes('whitelist')) {
      console.error('Hint: check your Atlas cluster Network Access and add your current IP address or 0.0.0.0/0 temporarily.');
    }
    process.exit(1);
  }
}

module.exports = connectDB;
