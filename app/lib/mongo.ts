import mongoose from 'mongoose';

let isConnected = false;

export async function connectToDatabase() {
  // Prevent multiple connections in dev/hot-reload
  if (isConnected) return;

  try {
    await mongoose.connect(process.env.MONGODB_URI!, {
      dbName: 'web3-ai-app', // Your DB name
      // (optional options can go here)
    });
    isConnected = true;
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
    throw new Error('Failed to connect to MongoDB');
  }
}
