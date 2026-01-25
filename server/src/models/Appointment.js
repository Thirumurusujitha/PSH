import mongoose from "mongoose";

const { Schema, model } = mongoose;

const appointmentSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User"},
    patientName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    department: {
      type: String,
      enum: [
        "Pediatrics",
        "Obstetrics and Gynecology",
        "Radiology",
        "General Medicine",
        "General Surgery",
        "Pediatric Surgery",
        "Plastic Surgery",
        "Orthopedics",
        "Others",
      ],
      default: "General Medicine",
    },
    preferredDate: { type: Date, required: true },
    timeSlot: { type: String, required: true }, // "10:00 AM - 11:00 AM"
    message: { type: String, trim: true },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export const Appointment = model("Appointment", appointmentSchema);
