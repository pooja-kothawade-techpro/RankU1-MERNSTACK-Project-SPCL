import "dotenv/config";
import app from "../src/app.js";

// Connect to database before exporting app
const connectDB = async () => {
  try {
    const connectDBModule = await import("../src/config/db.js");
    await connectDBModule.default();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("⚠️  Database connection failed:", error.message);
    throw error; // Throw error to prevent app from starting without DB
  }
};

// Wait for DB connection before starting
await connectDB();

// Export the app after DB is connected
export default app;
