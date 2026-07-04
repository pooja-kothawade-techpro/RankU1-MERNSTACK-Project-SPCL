import "dotenv/config";
import connectDB from "../src/config/db.js";
import app from "../src/app.js";

// Initialize database connection (non-blocking)
connectDB()
  .then(() => console.log("✅ Database connected successfully"))
  .catch((error) => console.error("❌ Database connection failed:", error.message));

// Export the app immediately (don't wait for DB)
export default app;
