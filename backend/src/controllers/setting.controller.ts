import { Request, Response } from "express";
import { SiteSetting } from "../models/SiteSetting.js";

export async function getSiteSettings(req: Request, res: Response): Promise<void> {
  try {
    let settings = await SiteSetting.findOne({ key: "default" });
    if (!settings) {
      settings = await SiteSetting.create({ key: "default" });
    }
    res.json({ success: true, settings });
  } catch (error) {
    console.error("Get site settings error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch site settings." });
  }
}

export async function updateSiteSettings(req: Request, res: Response): Promise<void> {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.key;

    const settings = await SiteSetting.findOneAndUpdate(
      { key: "default" },
      { $set: payload },
      { upsert: true, new: true }
    );
    res.json({ success: true, settings });
  } catch (error) {
    console.error("Update site settings error:", error);
    res.status(500).json({ success: false, error: "Failed to update site settings." });
  }
}
