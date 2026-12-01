import mongoose from "mongoose";

let lastDbError: string | null = null;

export function getLastDbError(): string | null {
  return lastDbError;
}

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jac_medialand";

  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 5000,
    });
    lastDbError = null;
    console.log(`[MongoDB] Connected successfully to: ${uri}`);
  } catch (error: any) {
    lastDbError = error?.message || "MongoDB connection failed";
    console.error("[MongoDB] Connection failure:", error);
  }

  mongoose.connection.on("connected", () => {
    lastDbError = null;
  });

  mongoose.connection.on("error", (err: any) => {
    lastDbError = err?.message || "MongoDB runtime error";
    console.error("[MongoDB] Runtime error:", err);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("[MongoDB] Connection lost. Reconnecting...");
  });
}
