import { Router } from "express";
import {
  login,
  logout,
  getMe,
  getSessions,
  revokeSession,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { loginSchema } from "../validators/schemas.js";

const router = Router();

router.post("/login", validate(loginSchema), login);
router.delete("/logout", authMiddleware, logout);
router.get("/me", authMiddleware, getMe);
router.get("/sessions", authMiddleware, getSessions);
router.delete("/sessions/:sessionId", authMiddleware, revokeSession);

export default router;
