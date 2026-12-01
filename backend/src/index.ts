import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response, NextFunction } from "express";
import path from "path";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { connectDB, getLastDbError } from "./config/db.js";

// Routes
import authRoutes from "./routes/auth.routes.js";
import inquiryRoutes from "./routes/inquiry.routes.js";
import portfolioRoutes from "./routes/portfolio.routes.js";
import managementRoutes from "./routes/management.routes.js";

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000;
const normalizeOrigin = (url?: string) => (url ? url.trim().replace(/\/+$/, "") : "");

const DEFAULT_ORIGINS = [
  "https://www.jacmedialand.com",
  "https://jacmedialand.com",
  "https://admin.jacmedialand.com",
  "https://service.jacmedialand.com",
  "https://jac-web-b6pz-ie7em6i5p-jac-media-land.vercel.app",
  "https://jac-web-5jmm-l3pfbz3ea-jac-media-land.vercel.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
];

const ENV_ORIGINS = [
  ...(process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(",") : []),
  ...(process.env.ADMIN_ORIGIN ? process.env.ADMIN_ORIGIN.split(",") : []),
  ...(process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(",") : []),
]
  .map(normalizeOrigin)
  .filter(Boolean);

const ALLOWED_ORIGINS = new Set([...DEFAULT_ORIGINS, ...ENV_ORIGINS]);

// Connect to MongoDB
connectDB();

// Core Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const cleanOrigin = normalizeOrigin(origin);
      if (
        ALLOWED_ORIGINS.has(cleanOrigin) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(cleanOrigin) ||
        /^https:\/\/([a-z0-9-]+\.)?jacmedialand\.com$/.test(cleanOrigin) ||
        /^https:\/\/[a-z0-9-]+\.(vercel\.app|onrender\.com)$/.test(cleanOrigin)
      ) {
        return callback(null, true);
      }
      return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/api/uploads", express.static(path.resolve(process.cwd(), "uploads")));

// Health Check
app.get("/api/health", (req: Request, res: Response) => {
  const mongoStates = ["Disconnected", "Connected", "Connecting", "Disconnecting"];
  const mongoStatus = mongoStates[mongoose.connection.readyState] || "Unknown";

  res.status(mongoose.connection.readyState === 1 ? 200 : 503).json({
    status: mongoose.connection.readyState === 1 ? "ok" : "degraded",
    company: "JAC MediaLand IT Solutions",
    tagline: "DREAM ZONE",
    service: "REST API Server",
    mongo: mongoStatus,
    ...(mongoose.connection.readyState !== 1 && getLastDbError()
      ? { dbError: getLastDbError() }
      : {}),
    timestamp: new Date().toISOString(),
  });
});

// Fail fast with a clear JSON error if database is not connected
app.use("/api", async (req: Request, res: Response, next: NextFunction) => {
  if (req.path === "/health" || req.method === "OPTIONS") {
    next();
    return;
  }
  if (mongoose.connection.readyState !== 1) {
    if (mongoose.connection.readyState === 0) {
      await connectDB();
    }
    if (Number(mongoose.connection.readyState) !== 1) {
      res.status(503).json({
        success: false,
        error: `Database is not connected (${getLastDbError() || "Check MONGODB_URI and MongoDB Atlas Network Access 0.0.0.0/0"}).`,
      });
      return;
    }
  }
  next();
});

// Mount Routes
app.use("/api/auth", authRoutes);
app.use("/api", inquiryRoutes);
app.use("/api", portfolioRoutes);
app.use("/api", managementRoutes);

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, error: "Requested API endpoint not found." });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("[Server Error]", err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Internal Server Error",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`[JAC MediaLand Server] Running on http://localhost:${PORT}`);
  console.log(`[JAC MediaLand Server] Health endpoint: http://localhost:${PORT}/api/health`);
});

export default app;
