import { Request, Response } from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { Session } from "../models/Session.js";
import { signToken } from "../utils/jwt.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

function getCookieOptions(httpOnly = true) {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly,
    secure: isProd,
    sameSite: (isProd ? "none" : "lax") as "none" | "lax",
    path: "/",
    maxAge: SESSION_TTL_MS,
  };
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      res.status(401).json({ success: false, error: "Invalid administrative credentials." });
      return;
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      res.status(401).json({ success: false, error: "Invalid administrative credentials." });
      return;
    }

    const sessionId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

    await Session.create({
      sessionId,
      userId: user._id,
      email: user.email,
      role: user.role,
      userAgent: req.headers["user-agent"] || "Unknown",
      ipAddress: req.ip || req.socket.remoteAddress || "Unknown",
      isActive: true,
      expiresAt,
    });

    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      sessionId,
    });

    res.cookie("jac_admin_token", token, getCookieOptions(true));
    res.cookie("jac_session_active", "1", getCookieOptions(false));

    res.json({
      success: true,
      message: "Authentication successful.",
      token,
      sessionId,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Auth login error:", error);
    res.status(500).json({ success: false, error: "Authentication server error." });
  }
}

export async function logout(req: AuthRequest, res: Response): Promise<void> {
  try {
    if (req.user?.sessionId) {
      await Session.findOneAndUpdate(
        { sessionId: req.user.sessionId },
        { isActive: false }
      );
    }
  } catch (err) {
    console.error("Session logout cleanup error:", err);
  }
  const clearOpts = {
    path: "/",
    secure: process.env.NODE_ENV === "production",
    sameSite: (process.env.NODE_ENV === "production" ? "none" : "lax") as "none" | "lax",
  };
  res.clearCookie("jac_admin_token", clearOpts);
  res.clearCookie("jac_session_active", clearOpts);
  res.json({ success: true, message: "Logged out successfully." });
}

export async function getMe(req: AuthRequest, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ success: false, authenticated: false });
    return;
  }

  const user = await User.findById(req.user.userId).select("-password");
  if (!user) {
    res.status(404).json({ success: false, error: "User not found." });
    return;
  }

  res.json({
    success: true,
    authenticated: true,
    sessionId: req.user.sessionId,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

export async function getSessions(req: AuthRequest, res: Response): Promise<void> {
  try {
    const sessions = await Session.find({
      userId: req.user?.userId,
      isActive: true,
      expiresAt: { $gt: new Date() },
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      currentSessionId: req.user?.sessionId,
      sessions,
    });
  } catch (error) {
    console.error("Get sessions error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch active sessions." });
  }
}

export async function revokeSession(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { sessionId } = req.params;
    const session = await Session.findOneAndUpdate(
      { sessionId, userId: req.user?.userId },
      { isActive: false },
      { new: true }
    );
    if (!session) {
      res.status(404).json({ success: false, error: "Session not found." });
      return;
    }
    if (req.user?.sessionId === sessionId) {
      const clearOpts = {
        path: "/",
        secure: process.env.NODE_ENV === "production",
        sameSite: (process.env.NODE_ENV === "production" ? "none" : "lax") as "none" | "lax",
      };
      res.clearCookie("jac_admin_token", clearOpts);
      res.clearCookie("jac_session_active", clearOpts);
    }
    res.json({ success: true, message: "Session revoked." });
  } catch (error) {
    console.error("Revoke session error:", error);
    res.status(500).json({ success: false, error: "Failed to revoke session." });
  }
}
