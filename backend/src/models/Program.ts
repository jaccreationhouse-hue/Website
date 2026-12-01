import mongoose, { Schema, Document } from "mongoose";

export interface IProgram extends Document {
  title: string;
  category: "INTERNSHIP" | "BOOTCAMP" | "WORKSHOP" | "CERTIFICATION";
  duration: string;
  mode: string;
  description: string;
  highlights: string[];
  fee?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProgramSchema = new Schema<IProgram>(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["INTERNSHIP", "BOOTCAMP", "WORKSHOP", "CERTIFICATION"],
      default: "INTERNSHIP",
    },
    duration: { type: String, required: true, trim: true },
    mode: { type: String, required: true, default: "Hybrid (Erode / Online)", trim: true },
    description: { type: String, required: true },
    highlights: [{ type: String, trim: true }],
    fee: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Program = mongoose.model<IProgram>("Program", ProgramSchema);
