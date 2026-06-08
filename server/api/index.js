import "dotenv/config";
import app from "../src/app.js";
import connectDB from "../src/config/db.js";

let dbConnected = false;

const ensureDb = async () => {
  if (!dbConnected) {
    try {
      await connectDB();
      dbConnected = true;
      console.log("Database connection established");
    } catch (error) {
      console.error("Failed to connect to database:", error.message);
      throw error;
    }
  }
};

export default async function handler(req, res) {
  try {
    await ensureDb();
    return new Promise((resolve, reject) => {
      app(req, res, (err) => {
        if (err) {
          reject(err);
        }
      });
    });
  } catch (error) {
    console.error("Handler error:", error);
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message,
      code: "FUNCTION_ERROR"
    });
  }
}
