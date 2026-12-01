import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "jac-medialand-production-secret-key-2026";

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
  sessionId?: string;
}

export function signToken(payload: TokenPayload, expiresIn: string = "24h"): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as any);
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (error) {
    return null;
  }
}
