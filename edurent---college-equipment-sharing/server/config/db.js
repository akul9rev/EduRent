import mongoose from 'mongoose';

export const connectDB = async (retries = 5) => {
  for (let i = 0; i < retries; i++) {
    try {
      const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/edurent_db';
      const conn = await mongoose.connect(connStr, {
        serverSelectionTimeoutMS: 8000,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (error) {
      if (i < retries - 1) {
        console.log(`[INFO] MongoDB connection attempt ${i + 1} failed (${error.message}). Retrying in 3s...`);
        await new Promise((r) => setTimeout(r, 3000));
      } else {
        console.log(`[INFO] MongoDB offline after ${retries} attempts. Server running in API demonstration mode.`);
      }
    }
  }
};

