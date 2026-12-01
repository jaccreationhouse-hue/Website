import mongoose, { Schema, Document } from "mongoose";

export interface IPortfolio extends Document {
  title: string;
  category: string;
  description: string;
  demoUrl: string;
  imageUrl?: string;
  cloudinaryPublicId?: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const PortfolioSchema = new Schema<IPortfolio>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    demoUrl: {
      type: String,
      required: true,
      default: "https://service.jacmedialand.com/",
    },
    imageUrl: {
      type: String,
    },
    cloudinaryPublicId: {
      type: String,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const Portfolio = mongoose.model<IPortfolio>("Portfolio", PortfolioSchema);
