import fs from "fs";
import path from "path";
import crypto from "crypto";
import { cloudinary } from "../config/cloudinary.js";

const UPLOADS_DIR = path.resolve(process.cwd(), "uploads");

export interface UploadedImageResult {
  url: string;
  publicId?: string;
}

export async function uploadImageWithFallback(
  file: Express.Multer.File,
  folder: string
): Promise<UploadedImageResult> {
  const hasCloudinary =
    Boolean(process.env.CLOUDINARY_CLOUD_NAME) &&
    Boolean(process.env.CLOUDINARY_API_KEY) &&
    Boolean(process.env.CLOUDINARY_API_SECRET);

  if (hasCloudinary) {
    try {
      const result = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder },
          (error, res) => {
            if (error) reject(error);
            else resolve(res);
          }
        );
        stream.end(file.buffer);
      });
      return { url: result.secure_url, publicId: result.public_id };
    } catch (err) {
      console.warn("[Upload] Cloudinary failed, falling back to local /api/uploads:", (err as any)?.message || err);
    }
  }

  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  const ext = path.extname(file.originalname || "") || ".png";
  const filename = `${folder}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
  const destPath = path.join(UPLOADS_DIR, filename);
  fs.writeFileSync(destPath, file.buffer);

  return { url: `/api/uploads/${filename}` };
}
