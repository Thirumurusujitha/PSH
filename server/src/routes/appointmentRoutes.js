import express from "express";
import {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  updateAppointmentStatus,
} from "../controller/appointmentController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

/* ===================== PATIENT ROUTES ===================== */

// ✅ PUBLIC: Anyone can create an appointment (no auth)
router.post("/", createAppointment);

// ✅ PROTECTED: Logged-in user can see only their own appointments
router.get("/my", auth, getMyAppointments);

/* ===================== ADMIN ROUTES ===================== */

// ✅ PROTECTED: Admin / staff can view all appointments
// (you already check role inside getAllAppointments)
router.get("/", auth, getAllAppointments);

// ✅ PROTECTED: Admin / staff can update appointment status
router.patch("/:id/status", auth, updateAppointmentStatus);

export default router;
