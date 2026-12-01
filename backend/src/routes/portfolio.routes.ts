import { Router } from "express";
import multer from "multer";
import {
  getPortfolioItems,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} from "../controllers/portfolio.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

const router = Router();

// Public: view portfolio items
router.get("/portfolio", getPortfolioItems);

// Protected: add, update, or remove portfolio items
router.post("/portfolio", authMiddleware, upload.single("image"), createPortfolioItem);
router.patch("/portfolio/:id", authMiddleware, upload.single("image"), updatePortfolioItem);
router.delete("/portfolio/:id", authMiddleware, deletePortfolioItem);

export default router;
