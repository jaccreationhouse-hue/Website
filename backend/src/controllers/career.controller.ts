import { Request, Response } from "express";
import { JobOpening, JobApplication } from "../models/Career.js";

// --- Job Openings ---

export async function getPublicJobs(req: Request, res: Response): Promise<void> {
  try {
    const jobs = await JobOpening.find({ isActive: true }).sort({ sortOrder: 1, createdAt: -1 });
    res.json({ success: true, jobs });
  } catch (error) {
    console.error("Get public jobs error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch job openings." });
  }
}

export async function getAllJobs(req: Request, res: Response): Promise<void> {
  try {
    const jobs = await JobOpening.find().sort({ sortOrder: 1, createdAt: -1 });
    res.json({ success: true, jobs });
  } catch (error) {
    console.error("Get all jobs error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch job openings." });
  }
}

export async function createJob(req: Request, res: Response): Promise<void> {
  try {
    const { title, department, location, type, experienceLevel, description, requirements, isActive, sortOrder } = req.body;
    const job = await JobOpening.create({
      title: String(title).trim(),
      department: String(department).trim(),
      location: location ? String(location).trim() : "Erode / Remote",
      type: type || "FULL_TIME",
      experienceLevel: experienceLevel ? String(experienceLevel).trim() : "Fresher / 0-2 Years",
      description: String(description).trim(),
      requirements: Array.isArray(requirements)
        ? requirements.map((r: string) => String(r).trim()).filter(Boolean)
        : [],
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      sortOrder: sortOrder !== undefined ? Number(sortOrder) : 0,
    });
    res.status(201).json({ success: true, job });
  } catch (error) {
    console.error("Create job error:", error);
    res.status(500).json({ success: false, error: "Failed to create job opening." });
  }
}

export async function updateJob(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const job = await JobOpening.findByIdAndUpdate(id, req.body, { new: true });
    if (!job) {
      res.status(404).json({ success: false, error: "Job opening not found." });
      return;
    }
    res.json({ success: true, job });
  } catch (error) {
    console.error("Update job error:", error);
    res.status(500).json({ success: false, error: "Failed to update job opening." });
  }
}

export async function deleteJob(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const deleted = await JobOpening.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ success: false, error: "Job opening not found." });
      return;
    }
    res.json({ success: true, message: "Job opening deleted successfully." });
  } catch (error) {
    console.error("Delete job error:", error);
    res.status(500).json({ success: false, error: "Failed to delete job opening." });
  }
}

// --- Job Applications ---

export async function submitApplication(req: Request, res: Response): Promise<void> {
  try {
    const { fullName, email, phone, position, experienceLevel, college, portfolioUrl, coverLetter } = req.body;
    const application = await JobApplication.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      position: String(position).trim(),
      experienceLevel: String(experienceLevel || "Fresher").trim(),
      college: college ? String(college).trim() : undefined,
      portfolioUrl: portfolioUrl ? String(portfolioUrl).trim() : undefined,
      coverLetter: coverLetter ? String(coverLetter).trim() : undefined,
      status: "NEW",
    });
    res.status(201).json({ success: true, message: "Application submitted successfully.", application });
  } catch (error) {
    console.error("Submit application error:", error);
    res.status(500).json({ success: false, error: "Failed to submit application." });
  }
}

export async function getApplications(req: Request, res: Response): Promise<void> {
  try {
    const { status, search } = req.query;
    const query: Record<string, any> = {};
    if (status && status !== "ALL") query.status = String(status);
    if (search) {
      const regex = new RegExp(String(search), "i");
      query.$or = [{ fullName: regex }, { email: regex }, { position: regex }, { college: regex }];
    }
    const applications = await JobApplication.find(query).sort({ createdAt: -1 });
    res.json({ success: true, applications });
  } catch (error) {
    console.error("Get applications error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch applications." });
  }
}

export async function updateApplication(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const update: Record<string, any> = {};
    if (status) update.status = status;
    if (notes !== undefined) update.notes = notes;
    const application = await JobApplication.findByIdAndUpdate(id, update, { new: true });
    if (!application) {
      res.status(404).json({ success: false, error: "Application not found." });
      return;
    }
    res.json({ success: true, application });
  } catch (error) {
    console.error("Update application error:", error);
    res.status(500).json({ success: false, error: "Failed to update application." });
  }
}

export async function deleteApplication(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const deleted = await JobApplication.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ success: false, error: "Application not found." });
      return;
    }
    res.json({ success: true, message: "Application deleted successfully." });
  } catch (error) {
    console.error("Delete application error:", error);
    res.status(500).json({ success: false, error: "Failed to delete application." });
  }
}
