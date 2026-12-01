import { Request, Response } from "express";
import { Service } from "../models/Service.js";

export async function getServices(req: Request, res: Response): Promise<void> {
  try {
    const services = await Service.find().sort({ sortOrder: 1, createdAt: 1 });
    res.json({ success: true, services });
  } catch (error) {
    console.error("Get services error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch services." });
  }
}

export async function createService(req: Request, res: Response): Promise<void> {
  try {
    const { title, slug, shortDescription, fullDescription, features, sortOrder } = req.body;
    const normalizedSlug = String(slug || title)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const existing = await Service.findOne({ slug: normalizedSlug });
    if (existing) {
      res.status(409).json({ success: false, error: "A service with this slug already exists." });
      return;
    }

    const service = await Service.create({
      title: String(title).trim(),
      slug: normalizedSlug,
      shortDescription: String(shortDescription).trim(),
      fullDescription: String(fullDescription).trim(),
      features: Array.isArray(features) ? features.map((f: string) => String(f).trim()).filter(Boolean) : [],
      sortOrder: sortOrder !== undefined ? Number(sortOrder) : 0,
    });

    res.status(201).json({ success: true, service });
  } catch (error) {
    console.error("Create service error:", error);
    res.status(500).json({ success: false, error: "Failed to create service." });
  }
}

export async function updateService(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { title, slug, shortDescription, fullDescription, features, sortOrder } = req.body;

    const update: Record<string, any> = {};
    if (title !== undefined) update.title = String(title).trim();
    if (slug !== undefined) {
      update.slug = String(slug)
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }
    if (shortDescription !== undefined) update.shortDescription = String(shortDescription).trim();
    if (fullDescription !== undefined) update.fullDescription = String(fullDescription).trim();
    if (features !== undefined) {
      update.features = Array.isArray(features)
        ? features.map((f: string) => String(f).trim()).filter(Boolean)
        : [];
    }
    if (sortOrder !== undefined) update.sortOrder = Number(sortOrder);

    const service = await Service.findByIdAndUpdate(id, update, { new: true });
    if (!service) {
      res.status(404).json({ success: false, error: "Service not found." });
      return;
    }

    res.json({ success: true, service });
  } catch (error) {
    console.error("Update service error:", error);
    res.status(500).json({ success: false, error: "Failed to update service." });
  }
}

export async function deleteService(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const deleted = await Service.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ success: false, error: "Service not found." });
      return;
    }
    res.json({ success: true, message: "Service deleted successfully." });
  } catch (error) {
    console.error("Delete service error:", error);
    res.status(500).json({ success: false, error: "Failed to delete service." });
  }
}
