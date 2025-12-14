// server/controllers/authController.js
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

const genToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

/* ===========================
   POST /api/auth/register
=========================== */
export const register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }

    // ✅ Check existing by email or phone
    const existing = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existing) {
      let field = "Email";
      if (existing.phone === phone) field = "Phone number";
      return res
        .status(400)
        .json({ message: `${field} already registered`, success: false });
    }

    const user = await User.create({ name, email, phone, password });

    const token = genToken(user);
    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Register error:", err);

    // ✅ Handle duplicate key error (in case index catches it first)
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern || {})[0] || "field";
      return res.status(400).json({
        success: false,
        message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`,
      });
    }

    res.status(500).json({ message: "Server error", success: false });
  }
};

/* ===========================
   POST /api/auth/login
=========================== */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // you can also allow login by phone if needed
    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res
        .status(400)
        .json({ message: "Invalid credentials", success: false });
    }

    const token = genToken(user);
    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

/* ===========================
   GET /api/auth/me
   (Protected - uses auth middleware)
=========================== */
export const getMe = async (req, res) => {
  try {
    // assuming auth middleware sets req.user
    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Not authenticated" });
    }

    res.json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone,
        role: req.user.role,
        createdAt: req.user.createdAt,
      },
    });
  } catch (err) {
    console.error("GetMe error:", err);
    res.status(500).json({ message: "Server error", success: false });
  }
};
