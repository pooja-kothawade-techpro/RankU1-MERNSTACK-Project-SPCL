import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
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

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const allowedOrigins = [
  // Allow both prod Vercel deployments for testSeries
  "https://ranku1testseries-git-main-pooja-kothawade-projects.vercel.app",
  "https://ranku1testseries-git-main-pooja-kothawade-projects.vercel.app/",
  // existing origins

  "https://ranku1adminpanel-git-main-pooja-kothawade-projects.vercel.app",
  "https://ranku1testseries-git-main-pooja-kothawade-projects.vercel.app",
  "https://ranku1testseries-git-main-pooja-kothawade-projects.vercel.app/", 
  "https://ranku1.vercel.app",
  "https://ranku1server-git-main-pooja-kothawade-projects.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000",
];

// Add wildcard support for any ranku1.vercel.app subdomain
const vercelPattern = /^https:\/\/ranku1(-[\w-]+)?\.vercel\.app$/;
const isVercelRankU1 = (origin) => vercelPattern.test(origin);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1 || isVercelRankU1(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// ✅ Handle preflight OPTIONS requests
app.options('*', cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1 || isVercelRankU1(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use((req, res, next) => {
  if (req.path === '/health') return next();
  next();
});

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api/uploads', express.static(path.join(__dirname, '../uploads')));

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