import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import rewardRoutes from "./routes/rewardRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import planRoutes from "./routes/planRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
const app = express();
// enable CORS
// Allow only your Vercel frontend origins (required for browser preflight to pass)
app.use(
  cors({
    origin: [
      "https://ranku1adminpanel.vercel.app",
      "https://ranku1testseries.vercel.app",
      "https://ranku1-nine.vercel.app",
      "https://ranku1.vercel.app",        // ← add this
      "http://localhost:5173",             // ← add this for local dev
      "http://localhost:3000",             // ← add this for local dev
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
// Useful to confirm backend is up when frontend calls the API.
app.use((req, res, next) => {
  if (req.path === '/health') return next();
  // no-op; placeholder for future request logging
  next();
});
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
// Database connection middleware
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});
// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    mongoUri: process.env.MONGO_URI ? 'configured' : 'NOT CONFIGURED'
  });
});
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/rewards", rewardRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/plans", planRoutes);
app.use(errorHandler);
export default app;