import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import { connectDB } from "./config/db.js"; // ← import

dotenv.config();

const app = express();

/* ===================== MIDDLEWARE ===================== */
app.use(express.json());
app.use(cookieParser());

/* ===================== CORS CONFIG ===================== */
const allowedOrigins = [
  process.env.DEV_FRONTEND_URL,  // your Vite dev server
  process.env.FRONTEND_URL,
  process.env.FRONTEND_URL_WWW
].filter(Boolean);

app.use(
  cors({
    origin: function(origin, callback) {
      console.log("Incoming request origin:", origin);

      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.warn(`Blocked by CORS: ${origin}`);
      callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);

app.options("*", cors());

/* ===================== ROUTES ===================== */
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);

/* ===================== HEALTH CHECK ===================== */
app.get("/", (_req, res) => {
  res.status(200).send("Server is running successfully 🚀");
});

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

app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  await connectDB(); // ← call the DB connection here
});
