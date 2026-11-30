import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
    });
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    // Do not crash server in production
  }

  // Optional: graceful shutdown on SIGTERM
  process.on("SIGTERM", async () => {
    console.log("SIGTERM received. Closing MongoDB connection...");
    await mongoose.connection.close();
    process.exit(0);
  });
};
