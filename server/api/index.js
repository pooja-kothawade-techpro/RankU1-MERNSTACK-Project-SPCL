import "dotenv/config";
import connectDB from "../src/config/db.js";
import app from "../src/app.js";

// Initialize database connection
let isConnected = false;

try {
  await connectDB();
  isConnected = true;
  console.log("✅ Database connected successfully");
} catch (error) {
  console.error("❌ Database connection failed:", error.message);
  // Server will continue but DB-dependent endpoints will fail
}

// Export the app
export default app;
