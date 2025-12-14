import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

/* -------------------- CORS CONFIG -------------------- */
const allowedOrigins = [
  process.env.DEV_FRONTEND_URL,   // e.g. http://localhost:5174
  process.env.FRONTEND_URL        // e.g. https://www.sripriyarealestate.com
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // Postman / Mobile apps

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

// Handle preflight
app.options("*", cors());

/* -------------------- ROUTES -------------------- */
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);

// Route list logger
function listRoutes(app) {
  console.log("\n📌 Registered API Routes:");
  app._router.stack.forEach((middleware) => {
    if (middleware.route) {
      const methods = Object.keys(middleware.route.methods)
        .join(", ")
        .toUpperCase();
      console.log(`${methods} ${middleware.route.path}`);
    } else if (middleware.name === "router") {
      middleware.handle.stack.forEach((handler) => {
        if (handler.route) {
          const methods = Object.keys(handler.route.methods)
            .join(", ")
            .toUpperCase();
          console.log(`${methods} ${handler.route.path}`);
        }
      });
    }
  });
  console.log("────────────────────────────\n");
}

listRoutes(app);

// Root route
app.get("/", (_req, res) => {
  res.send("Server is running successfully 🚀");
});

// DB Status API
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

/* -------------------- DATABASE + SERVER START -------------------- */
mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
  })
  .then(() => {
    console.log("MongoDB connected successfully!");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Failed to connect MongoDB:", err);
    process.exit(1);
  });
