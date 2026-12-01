import { Request, Response } from "express";
import { Portfolio } from "../models/Portfolio.js";
import { cloudinary } from "../config/cloudinary.js";
import { uploadImageWithFallback } from "../utils/uploadImage.js";

export async function getPortfolioItems(req: Request, res: Response): Promise<void> {
  try {
    const items = await Portfolio.find().sort({ sortOrder: 1, createdAt: -1 });
    res.json({ success: true, items });
  } catch (error) {
    console.error("Get portfolio error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch portfolio items." });
  }
}

export async function createPortfolioItem(req: Request, res: Response): Promise<void> {
  try {
    const { title, category, description, demoUrl, sortOrder, imageUrl: bodyImageUrl } = req.body;

    let imageUrl: string | undefined = bodyImageUrl ? String(bodyImageUrl).trim() : undefined;
    let cloudinaryPublicId: string | undefined;

    // Check if file was uploaded via multer
    const file = (req as any).file;
    if (file) {
      const uploadResult = await uploadImageWithFallback(file, "jac_portfolio");
      imageUrl = uploadResult.url;
      cloudinaryPublicId = uploadResult.publicId;
    }

    const item = await Portfolio.create({
      title: String(title).trim(),
      category: String(category).trim(),
      description: String(description).trim(),
      demoUrl: demoUrl ? String(demoUrl).trim() : "https://service.jacmedialand.com/",
      imageUrl,
      cloudinaryPublicId,
      sortOrder: sortOrder ? Number(sortOrder) : 0,
    });

    res.status(201).json({ success: true, item });
  } catch (error) {
    console.error("Create portfolio error:", error);
    res.status(500).json({ success: false, error: "Failed to create portfolio item." });
  }
}

export async function updatePortfolioItem(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const item = await Portfolio.findById(id);
    if (!item) {
      res.status(404).json({ success: false, error: "Portfolio item not found." });
      return;
    }

    const { title, category, description, demoUrl, sortOrder, imageUrl: bodyImageUrl } = req.body;

    const file = (req as any).file;
    if (file) {
      if (item.cloudinaryPublicId) {
        await cloudinary.uploader.destroy(item.cloudinaryPublicId).catch(() => {});
      }
      const uploadResult = await uploadImageWithFallback(file, "jac_portfolio");
      item.imageUrl = uploadResult.url;
      item.cloudinaryPublicId = uploadResult.publicId;
    } else if (bodyImageUrl !== undefined) {
      item.imageUrl = String(bodyImageUrl).trim() || undefined;
    }

    if (title !== undefined) item.title = String(title).trim();
    if (category !== undefined) item.category = String(category).trim();
    if (description !== undefined) item.description = String(description).trim();
    if (demoUrl !== undefined) item.demoUrl = String(demoUrl).trim();
    if (sortOrder !== undefined) item.sortOrder = Number(sortOrder);

    await item.save();
    res.json({ success: true, item });
  } catch (error) {
    console.error("Update portfolio error:", error);
    res.status(500).json({ success: false, error: "Failed to update portfolio item." });
  }
}

export async function deletePortfolioItem(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const item = await Portfolio.findById(id);

    if (!item) {
      res.status(404).json({ success: false, error: "Portfolio item not found." });
      return;
    }

    if (item.cloudinaryPublicId) {
      await cloudinary.uploader.destroy(item.cloudinaryPublicId);
    }

    await Portfolio.findByIdAndDelete(id);

    res.json({ success: true, message: "Portfolio item deleted successfully." });
  } catch (error) {
    console.error("Delete portfolio error:", error);
    res.status(500).json({ success: false, error: "Failed to delete portfolio item." });
  }
}
