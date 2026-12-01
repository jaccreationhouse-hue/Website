import { Router } from "express";
import {
  createInquiry,
  getAdminStats,
  getInquiries,
  updateInquiry,
  deleteInquiry,
} from "../controllers/inquiry.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { inquirySchema, updateInquirySchema } from "../validators/schemas.js";

const router = Router();

// Public route: submit contact inquiry/enquiry
router.post("/inquiries", validate(inquirySchema), createInquiry);
router.post("/enquiries", validate(inquirySchema), createInquiry);

// Protected Admin routes
router.get("/admin/stats", authMiddleware, getAdminStats);
router.get("/admin/inquiries", authMiddleware, getInquiries);
router.get("/admin/enquiries", authMiddleware, getInquiries);
router.patch("/admin/inquiries/:id", authMiddleware, validate(updateInquirySchema), updateInquiry);
router.patch("/admin/enquiries/:id", authMiddleware, validate(updateInquirySchema), updateInquiry);
router.delete("/admin/inquiries/:id", authMiddleware, deleteInquiry);
router.delete("/admin/enquiries/:id", authMiddleware, deleteInquiry);

export default router;
