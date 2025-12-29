import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";

dotenv.config();

const app = express();

/* ===================== MIDDLEWARE ===================== */
app.use(express.json());
app.use(cookieParser());

/* ===================== CORS CONFIG ===================== */
const allowedOrigins = [
  process.env.DEV_FRONTEND_URL,   // http://localhost:5174
  process.env.FRONTEND_URL        // https://www.yourdomain.com
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server, Postman, mobile apps
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Preflight support
app.options("*", cors());

/* ===================== ROUTES ===================== */
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);

/* ===================== HEALTH CHECK ===================== */
// Elastic Beanstalk uses this
app.get("/", (_req, res) => {
  res.status(200).send("Server is running successfully 🚀");
});

// DB Status (optional, for debugging)
app.get("/db-status", (_req, res) => {
  const state = mongoose.connection.readyState;
  const statusMap = {
    0: "Disconnected",
    1: "Connected",
    2: "Connecting",
    3: "Disconnecting",
  };
  res.json({ database: statusMap[state], state });
});

/* ===================== SERVER START ===================== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

/* ===================== DATABASE CONNECTION ===================== */
mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
  })
  .then(() => {
    console.log("✅ MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    // ❗ DO NOT crash the app on EB
  });

/* ===================== GRACEFUL SHUTDOWN ===================== */
process.on("SIGTERM", async () => {
  console.log("🛑 SIGTERM received. Closing MongoDB connection...");
  await mongoose.connection.close();
  process.exit(0);
});
