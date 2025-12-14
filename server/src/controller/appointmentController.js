// server/src/controller/appointmentController.js
import { Appointment } from "../models/Appointment.js";
import { User } from "../models/User.js";

/* =====================================================
   POST /api/appointments
   Create appointment (PUBLIC + AUTH USERS)
===================================================== */
export const createAppointment = async (req, res) => {
  try {
    const {
      patientName,
      phone,
      email,
      department,
      preferredDate,
      timeSlot,
      message,
    } = req.body;

    // 🔹 Basic validation
    if (!patientName || !phone || !preferredDate || !timeSlot) {
      return res.status(400).json({
        success: false,
        message:
          "patientName, phone, preferredDate and timeSlot are required",
      });
    }

    // 🔹 Validate date
    const prefDate = new Date(preferredDate);
    if (isNaN(prefDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "preferredDate is invalid",
      });
    }

    // 🔹 Decide which user to attach
    let userId = req.user?._id || null;

    // If public (not logged in), attach to ADMIN
    if (!userId) {
      const adminUser = await User.findOne({ role: "admin" }).select("_id");
      if (!adminUser) {
        return res.status(500).json({
          success: false,
          message:
            "No admin user found. Please create an admin user first.",
        });
      }
      userId = adminUser._id;
    }

    // 🔹 Create appointment
    const appt = await Appointment.create({
      user: userId, // ✅ CRITICAL FIX
      patientName,
      phone,
      email,
      department: department || "General Medicine",
      preferredDate: prefDate,
      timeSlot,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Appointment created successfully",
      appointment: {
        ...appt.toObject(),
        date: appt.preferredDate,
        time: appt.timeSlot,
      },
    });
  } catch (err) {
    console.error("createAppointment error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

/* =====================================================
   GET /api/appointments/my
   Get appointments of logged-in user
===================================================== */
export const getMyAppointments = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const appts = await Appointment.find({ user: req.user._id })
      .sort({ preferredDate: 1, createdAt: -1 })
      .lean();

    const formatted = appts.map((a) => ({
      ...a,
      date: a.preferredDate,
      time: a.timeSlot,
    }));

    return res.json({
      success: true,
      appointments: formatted,
      total: formatted.length,
    });
  } catch (err) {
    console.error("getMyAppointments error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

/* =====================================================
   GET /api/appointments  (ADMIN)
===================================================== */
export const getAllAppointments = async (req, res) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access only",
      });
    }

    const { status, from, to } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    if (from || to) {
      query.preferredDate = {};
      if (from) query.preferredDate.$gte = new Date(from);
      if (to) {
        const end = new Date(to);
        end.setHours(23, 59, 59, 999);
        query.preferredDate.$lte = end;
      }
    }

    const appts = await Appointment.find(query)
      .populate("user", "name email phone role")
      .sort({ createdAt: -1 })
      .lean();

    const formatted = appts.map((a) => ({
      ...a,
      date: a.preferredDate,
      time: a.timeSlot,
    }));

    return res.json({
      success: true,
      appointments: formatted,
      total: formatted.length,
    });
  } catch (err) {
    console.error("getAllAppointments error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

/* =====================================================
   PATCH /api/appointments/:id/status  (ADMIN)
===================================================== */
export const updateAppointmentStatus = async (req, res) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access only",
      });
    }

    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["pending", "confirmed", "completed", "cancelled", "canceled"];
    if (!status || !validStatuses.includes(status.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const normalized =
      status.toLowerCase() === "canceled"
        ? "Cancelled"
        : status[0].toUpperCase() + status.slice(1).toLowerCase();

    const appt = await Appointment.findByIdAndUpdate(
      id,
      { status: normalized },
      { new: true }
    );

    if (!appt) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    return res.json({
      success: true,
      message: "Status updated successfully",
      appointment: {
        ...appt.toObject(),
        date: appt.preferredDate,
        time: appt.timeSlot,
      },
    });
  } catch (err) {
    console.error("updateAppointmentStatus error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
