import mongoose from "mongoose";

let cachedConnection = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (cachedConnection) {
    return cachedConnection;
  }

  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("MONGO_URI environment variable is required");
    }

    cachedConnection = await mongoose.connect(mongoUri, {
      bufferCommands: false,
    });

    console.log("MongoDB Connected Successfully");
    return cachedConnection;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    cachedConnection = null;
    throw error;
  }
};

export default connectDB;