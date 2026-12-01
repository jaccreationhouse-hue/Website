import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jac_medialand";

  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[MongoDB] Connected successfully to: ${uri}`);
  } catch (error) {
    console.error("[MongoDB] Connection failure:", error);
    // Don't crash process immediately in development so health check routes can respond
  }

  mongoose.connection.on("error", (err) => {
    console.error("[MongoDB] Runtime error:", err);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("[MongoDB] Connection lost. Reconnecting...");
  });
}
