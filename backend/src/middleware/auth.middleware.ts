import { Request, Response, NextFunction } from "express";
import { verifyToken, TokenPayload } from "../utils/jwt.js";
import { Session } from "../models/Session.js";

export interface AuthRequest extends Request {
  user?: TokenPayload;
}

export async function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  let token: string | undefined;

  // Prefer httpOnly cookie, fallback to Bearer header
  if (req.cookies && req.cookies.jac_admin_token) {
    token = req.cookies.jac_admin_token;
  } else if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) {
    res.status(401).json({ success: false, error: "Access denied. Authentication session missing." });
    return;
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    res.clearCookie("jac_admin_token", { path: "/" });
    res.status(401).json({ success: false, error: "Invalid or expired session." });
    return;
  }

  if (decoded.sessionId) {
    const activeSession = await Session.findOne({
      sessionId: decoded.sessionId,
      isActive: true,
      expiresAt: { $gt: new Date() },
    });
    if (!activeSession) {
      res.clearCookie("jac_admin_token", { path: "/" });
      res.status(401).json({ success: false, error: "Session has been revoked or expired." });
      return;
    }
  }

  req.user = decoded;
  next();
}

export function requireRole(role: string) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user || req.user.role !== role) {
      res.status(403).json({ success: false, error: "Forbidden: Insufficient privileges." });
      return;
    }
    next();
  };
}
