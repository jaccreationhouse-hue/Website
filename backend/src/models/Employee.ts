import mongoose, { Schema, Document } from "mongoose";

export interface IEmployee extends Document {
  employeeId: string;
  fullName: string;
  email: string;
  phone?: string;
  designation: string;
  department: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "INTERN" | "CONTRACT";
  status: "ACTIVE" | "ON_LEAVE" | "INACTIVE";
  joiningDate?: Date;
  salary?: string;
  photoUrl?: string;
  cloudinaryPublicId?: string;
  showOnTeam: boolean;
  sortOrder: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeSchema = new Schema<IEmployee>(
  {
    employeeId: { type: String, required: true, unique: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    designation: { type: String, required: true, trim: true },
    department: { type: String, required: true, default: "Engineering", trim: true },
    employmentType: {
      type: String,
      enum: ["FULL_TIME", "PART_TIME", "INTERN", "CONTRACT"],
      default: "FULL_TIME",
    },
    status: {
      type: String,
      enum: ["ACTIVE", "ON_LEAVE", "INACTIVE"],
      default: "ACTIVE",
      index: true,
    },
    joiningDate: { type: Date },
    salary: { type: String, trim: true },
    photoUrl: { type: String, trim: true },
    cloudinaryPublicId: { type: String },
    showOnTeam: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    notes: { type: String },
  },
  { timestamps: true }
);

export const Employee = mongoose.model<IEmployee>("Employee", EmployeeSchema);
