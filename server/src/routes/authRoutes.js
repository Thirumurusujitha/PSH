// server/routes/authRoutes.js
import express from "express";
import { register, login, getMe } from "../controller/authController.js";
import { auth } from "../middleware/auth.js"; // ⬅️ your JWT middleware

const router = express.Router();

// POST /api/auth/register
router.post("/register", register);

// POST /api/auth/login
router.post("/login", login);

// GET /api/auth/me  (protected)
router.get("/me", auth, getMe);

export default router;
