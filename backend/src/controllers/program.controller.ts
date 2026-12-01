import { Request, Response } from "express";
import { Program } from "../models/Program.js";

export async function getPrograms(req: Request, res: Response): Promise<void> {
  try {
    const onlyActive = req.query.active === "true";
    const filter = onlyActive ? { isActive: true } : {};
    const programs = await Program.find(filter).sort({ sortOrder: 1, createdAt: -1 });
    res.json({ success: true, programs });
  } catch (error) {
    console.error("Get programs error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch programs." });
  }
}

export async function createProgram(req: Request, res: Response): Promise<void> {
  try {
    const { title, category, duration, mode, description, highlights, fee, isActive, sortOrder } = req.body;
    const program = await Program.create({
      title: String(title).trim(),
      category: category || "INTERNSHIP",
      duration: String(duration).trim(),
      mode: mode ? String(mode).trim() : "Hybrid (Erode / Online)",
      description: String(description).trim(),
      highlights: Array.isArray(highlights)
        ? highlights.map((h: string) => String(h).trim()).filter(Boolean)
        : [],
      fee: fee ? String(fee).trim() : undefined,
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      sortOrder: sortOrder !== undefined ? Number(sortOrder) : 0,
    });
    res.status(201).json({ success: true, program });
  } catch (error) {
    console.error("Create program error:", error);
    res.status(500).json({ success: false, error: "Failed to create program." });
  }
}

export async function updateProgram(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const program = await Program.findByIdAndUpdate(id, req.body, { new: true });
    if (!program) {
      res.status(404).json({ success: false, error: "Program not found." });
      return;
    }
    res.json({ success: true, program });
  } catch (error) {
    console.error("Update program error:", error);
    res.status(500).json({ success: false, error: "Failed to update program." });
  }
}

export async function deleteProgram(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const deleted = await Program.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ success: false, error: "Program not found." });
      return;
    }
    res.json({ success: true, message: "Program deleted successfully." });
  } catch (error) {
    console.error("Delete program error:", error);
    res.status(500).json({ success: false, error: "Failed to delete program." });
  }
}
