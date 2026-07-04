import "dotenv/config";
import app from "../src/app.js";

// Try to connect to database but don't crash if it fails
const connectDB = async () => {
  try {
    const connectDBModule = await import("../src/config/db.js");
    await connectDBModule.default();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("⚠️  Database connection failed:", error.message);
    console.log("⚠️  Server will continue but database features will not work");
  }
};

// Connect to DB in background
connectDB();

// Export the app immediately
export default app;
