import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/property-rental');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Log and continue: exiting here crashes the serverless function on
    // transient cold-start failures and yields header-less 500s
    console.error(`MongoDB Connection Error: ${error.message}`);
  }
};

export default connectDB;
