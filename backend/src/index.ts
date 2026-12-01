import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response, NextFunction } from "express";
import path from "path";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";

// Routes
import authRoutes from "./routes/auth.routes.js";
import inquiryRoutes from "./routes/inquiry.routes.js";
import portfolioRoutes from "./routes/portfolio.routes.js";
import managementRoutes from "./routes/management.routes.js";

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const ADMIN_ORIGIN = process.env.ADMIN_ORIGIN || "http://localhost:5174";

// Connect to MongoDB
connectDB();

// Core Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const allowed = [CLIENT_ORIGIN, ADMIN_ORIGIN];
      if (
        allowed.includes(origin) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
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

  res.json({
    status: "ok",
    company: "JAC MediaLand IT Solutions",
    tagline: "DREAM ZONE",
    service: "REST API Server",
    mongo: mongoStatus,
    timestamp: new Date().toISOString(),
  });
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
