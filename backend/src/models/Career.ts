import mongoose, { Schema, Document } from "mongoose";

export interface IJobOpening extends Document {
  title: string;
  department: string;
  location: string;
  type: "FULL_TIME" | "PART_TIME" | "INTERNSHIP" | "CONTRACT";
  experienceLevel: string;
  description: string;
  requirements: string[];
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const JobOpeningSchema = new Schema<IJobOpening>(
  {
    title: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    location: { type: String, required: true, default: "Erode / Remote", trim: true },
    type: {
      type: String,
      enum: ["FULL_TIME", "PART_TIME", "INTERNSHIP", "CONTRACT"],
      default: "FULL_TIME",
    },
    experienceLevel: { type: String, required: true, default: "Fresher / 0-2 Years", trim: true },
    description: { type: String, required: true },
    requirements: [{ type: String, trim: true }],
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const JobOpening = mongoose.model<IJobOpening>("JobOpening", JobOpeningSchema);

export interface IJobApplication extends Document {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  experienceLevel: string;
  college?: string;
  portfolioUrl?: string;
  coverLetter?: string;
  status: "NEW" | "SHORTLISTED" | "INTERVIEWED" | "HIRED" | "ARCHIVED";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const JobApplicationSchema = new Schema<IJobApplication>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    experienceLevel: { type: String, required: true, trim: true },
    college: { type: String, trim: true },
    portfolioUrl: { type: String, trim: true },
    coverLetter: { type: String },
    status: {
      type: String,
      enum: ["NEW", "SHORTLISTED", "INTERVIEWED", "HIRED", "ARCHIVED"],
      default: "NEW",
      index: true,
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export const JobApplication = mongoose.model<IJobApplication>("JobApplication", JobApplicationSchema);
