import { Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

export async function getAdminUsers(req: AuthRequest, res: Response): Promise<void> {
  try {
    const users = await User.find().select("-password").sort({ createdAt: 1 });
    res.json({ success: true, users });
  } catch (error) {
    console.error("Get admin users error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch admin users." });
  }
}

export async function createAdminUser(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { name, email, password, role } = req.body;
    const normalizedEmail = String(email).trim().toLowerCase();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      res.status(409).json({ success: false, error: "An administrator with this email already exists." });
      return;
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: role === "SUPER_ADMIN" ? "SUPER_ADMIN" : "ADMIN",
    });

    res.status(201).json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Create admin user error:", error);
    res.status(500).json({ success: false, error: "Failed to create admin user." });
  }
}

export async function updateAdminUser(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { name, role, password } = req.body;
    const update: Record<string, any> = {};

    if (name !== undefined) update.name = String(name).trim();
    if (role !== undefined && ["ADMIN", "SUPER_ADMIN"].includes(role)) update.role = role;
    if (password && String(password).length >= 6) {
      update.password = await bcrypt.hash(String(password), 10);
    }

    const user = await User.findByIdAndUpdate(id, update, { new: true }).select("-password");
    if (!user) {
      res.status(404).json({ success: false, error: "Admin user not found." });
      return;
    }

    res.json({ success: true, user });
  } catch (error) {
    console.error("Update admin user error:", error);
    res.status(500).json({ success: false, error: "Failed to update admin user." });
  }
}

export async function deleteAdminUser(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    if (req.user?.userId === id) {
      res.status(400).json({ success: false, error: "You cannot delete your own active account." });
      return;
    }

    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ success: false, error: "Admin user not found." });
      return;
    }

    res.json({ success: true, message: "Admin user deleted successfully." });
  } catch (error) {
    console.error("Delete admin user error:", error);
    res.status(500).json({ success: false, error: "Failed to delete admin user." });
  }
}
