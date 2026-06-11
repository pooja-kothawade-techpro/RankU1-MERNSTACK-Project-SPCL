import "dotenv/config";
import connectDB from "../src/config/db.js";
import app from "../src/app.js";

// Don't crash if DB fails — let the per-request middleware handle it
connectDB().catch(err => {
  console.error("Initial DB connection failed:", err.message);
});

export default app;