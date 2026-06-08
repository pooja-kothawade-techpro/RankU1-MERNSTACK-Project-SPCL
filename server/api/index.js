import "dotenv/config";
import app from "../src/app.js";
import connectDB from "../src/config/db.js";

const ensureDb = async () => {
  if (!globalThis.__mongoConnectionPromise) {
    globalThis.__mongoConnectionPromise = connectDB();
  }
  return globalThis.__mongoConnectionPromise;
};

export default async function handler(req, res) {
  await ensureDb();
  return app(req, res);
}
