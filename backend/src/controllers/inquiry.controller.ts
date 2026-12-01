import { Request, Response } from "express";
import { Inquiry } from "../models/Inquiry.js";
import { Portfolio } from "../models/Portfolio.js";
import { Service } from "../models/Service.js";
import { JobOpening, JobApplication } from "../models/Career.js";
import { Program } from "../models/Program.js";
import { User } from "../models/User.js";
import { Employee } from "../models/Employee.js";

export async function createInquiry(req: Request, res: Response): Promise<void> {
  try {
    const { name, email, phone, company, subject, service, message } = req.body;

    const inquiry = await Inquiry.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : undefined,
      company: company ? String(company).trim() : undefined,
      subject: subject ? String(subject).trim() : "General Corporate Enquiry",
      service: service ? String(service).trim() : undefined,
      message: String(message).trim(),
      status: "NEW",
    });

    res.status(201).json({
      success: true,
      message:
        "Your enquiry has been successfully received. A JAC MediaLand technical representative will contact you within 4 business hours.",
      inquiryId: inquiry._id,
    });
  } catch (error) {
    console.error("Create enquiry error:", error);
    res.status(500).json({ success: false, error: "Failed to record enquiry." });
  }
}

export async function getAdminStats(req: Request, res: Response): Promise<void> {
  try {
    const total = await Inquiry.countDocuments();
    const newCount = await Inquiry.countDocuments({ status: "NEW" });
    const inProgress = await Inquiry.countDocuments({ status: "IN_PROGRESS" });
    const contacted = await Inquiry.countDocuments({ status: "CONTACTED" });
    const closed = await Inquiry.countDocuments({ status: "CLOSED" });

    const byService = await Inquiry.aggregate([
      {
        $group: {
          _id: "$service",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    const recent = await Inquiry.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const [
      portfolioCount,
      servicesCount,
      jobsCount,
      applicationsCount,
      newApplicationsCount,
      programsCount,
      usersCount,
      employeesCount,
    ] = await Promise.all([
      Portfolio.countDocuments(),
      Service.countDocuments(),
      JobOpening.countDocuments({ isActive: true }),
      JobApplication.countDocuments(),
      JobApplication.countDocuments({ status: "NEW" }),
      Program.countDocuments({ isActive: true }),
      User.countDocuments(),
      Employee.countDocuments({ status: "ACTIVE" }),
    ]);

    res.json({
      success: true,
      metrics: {
        total,
        new: newCount,
        inProgress,
        contacted,
        closed,
      },
      overview: {
        portfolioCount,
        servicesCount,
        jobsCount,
        applicationsCount,
        newApplicationsCount,
        programsCount,
        usersCount,
        employeesCount,
      },
      byService,
      recent,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch stats." });
  }
}

export async function getInquiries(req: Request, res: Response): Promise<void> {
  try {
    const { search, status } = req.query;

    const query: any = {};

    if (status && status !== "ALL") {
      query.status = status;
    }

    if (search && typeof search === "string" && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      query.$or = [
        { name: regex },
        { email: regex },
        { company: regex },
        { subject: regex },
        { message: regex },
      ];
    }

    const inquiries = await Inquiry.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      inquiries,
    });
  } catch (error) {
    console.error("Get inquiries error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch enquiries." });
  }
}

export async function updateInquiry(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const updateData: any = {};
    if (status !== undefined) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;

    const updated = await Inquiry.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      res.status(404).json({ success: false, error: "Enquiry not found." });
      return;
    }

    res.json({
      success: true,
      message: "Enquiry updated successfully.",
      inquiry: updated,
    });
  } catch (error) {
    console.error("Update enquiry error:", error);
    res.status(500).json({ success: false, error: "Failed to update enquiry." });
  }
}

export async function deleteInquiry(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    const deleted = await Inquiry.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ success: false, error: "Enquiry not found." });
      return;
    }

    res.json({
      success: true,
      message: "Enquiry deleted successfully.",
    });
  } catch (error) {
    console.error("Delete enquiry error:", error);
    res.status(500).json({ success: false, error: "Failed to delete enquiry." });
  }
}
