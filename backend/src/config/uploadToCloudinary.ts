import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { cloudinary } from "./cloudinary.js";
import { connectDB } from "./db.js";
import { Employee } from "../models/Employee.js";
import { Portfolio } from "../models/Portfolio.js";

async function uploadLocalFile(localFilePath: string, folder: string) {
  return cloudinary.uploader.upload(localFilePath, {
    folder,
    resource_type: "image",
  });
}

async function run() {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    console.error(
      "[Cloudinary] Missing CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, or CLOUDINARY_API_SECRET in backend/.env"
    );
    process.exit(1);
  }

  await connectDB();
  const frontendPublicDir = path.resolve(process.cwd(), "../frontend/public");

  // 1. Upload Employee photos
  const employees = await Employee.find();
  for (const emp of employees) {
    if (!emp.photoUrl || emp.photoUrl.startsWith("http")) continue;
    const cleanRel = emp.photoUrl.split("?")[0].replace(/^\/+/, "");
    const absPath = path.join(frontendPublicDir, cleanRel);
    if (!fs.existsSync(absPath)) {
      console.warn(`[Employee] File not found: ${absPath}`);
      continue;
    }
    const res = await uploadLocalFile(absPath, "jac_team");
    emp.photoUrl = res.secure_url;
    emp.cloudinaryPublicId = res.public_id;
    await emp.save();
    console.log(`[Employee] Uploaded ${emp.fullName} -> ${res.secure_url}`);
  }

  // 2. Upload Portfolio photos
  const items = await Portfolio.find();
  for (const item of items) {
    if (!item.imageUrl || item.imageUrl.startsWith("http")) continue;
    const cleanRel = item.imageUrl.split("?")[0].replace(/^\/+/, "");
    const absPath = path.join(frontendPublicDir, cleanRel);
    if (!fs.existsSync(absPath)) {
      console.warn(`[Portfolio] File not found: ${absPath}`);
      continue;
    }
    const res = await uploadLocalFile(absPath, "jac_portfolio");
    item.imageUrl = res.secure_url;
    item.cloudinaryPublicId = res.public_id;
    if (item.demoUrl?.startsWith("/logos_opt/")) {
      item.demoUrl = res.secure_url;
    }
    await item.save();
    console.log(`[Portfolio] Uploaded ${item.title} -> ${res.secure_url}`);
  }

  console.log("[Cloudinary] All local photos uploaded and synced to MongoDB!");
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("[Cloudinary] Migration error:", err);
  process.exit(1);
});
