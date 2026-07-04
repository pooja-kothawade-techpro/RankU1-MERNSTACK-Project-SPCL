import "dotenv/config";
import connectDB from "../src/config/db.js";
import app from "../src/app.js";

// Handle database connection errors gracefully
const initializeApp = async () => {
  try {
    await connectDB();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    // Continue anyway - some endpoints might work without DB
  }
  
  return app;
};

// Initialize and export
const exportedApp = await initializeApp();
export default exportedApp;
