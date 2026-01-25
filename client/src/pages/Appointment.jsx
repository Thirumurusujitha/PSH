// src/pages/Appointment.jsx
import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { bookAppointmentApi } from "../api/appointmentApi";
import { useNavigate } from "react-router-dom";



const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  department: "",
  preferredDate: "",
  timeSlot: "",
  message: "",
};

export default function Appointment() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();


  // for date min (today)
  const todayStr = useMemo(
    () => new Date().toISOString().slice(0, 10),
    []
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (!form.fullName || !form.phone || !form.preferredDate || !form.timeSlot) {
      setErrorMsg(
        "Please fill all required fields: Name, Phone, Preferred Date and Time Slot."
      );
      return;
    }

    try {
      setLoading(true);

      const payload = {
        patientName: form.fullName,
        phone: form.phone,
        email: form.email || undefined,
        department: form.department || "General Medicine",
        preferredDate: form.preferredDate,
        timeSlot: form.timeSlot,
        message: form.message || "",
      };

      await bookAppointmentApi(payload);
      setForm(initialForm);
      // Redirect to success page
      navigate("/appointment-success");

      // setSuccessMsg(
      //   "Your appointment request has been submitted. Our team will contact you shortly."
      // );
      // setForm(initialForm);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err?.response?.data?.message ||
          "Failed to book appointment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-[80vh] bg-pink-50">
      {/* background accents (pink only) */}
      <div className="pointer-events-none absolute -top-32 left-0 h-64 w-64 rounded-full bg-pink-200/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-pink-300/50 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-pink-700 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
            BOOK AN APPOINTMENT
          </p>
          <h1 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-extrabold text-pink-900">
            Seamless <span className="text-pink-600">online consultation</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-700 max-w-2xl mx-auto">
            Tell us your preferred date, time and department. Our team will get
            back to you with a confirmation and further instructions.
          </p>
        </div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="rounded-3xl bg-white shadow-lg shadow-pink-100/70 ring-1 ring-pink-100 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.4fr]">
            {/* LEFT: Info panel (pink gradient only) */}
            <div className="relative bg-gradient-to-br from-pink-600 via-pink-500 to-pink-400
 text-pink-50 px-5 py-6 sm:px-6 sm:py-7 md:px-7 md:py-8">
              {/* subtle overlay pattern */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_0_0,_white,transparent_60%),_radial-gradient(circle_at_100%_100%,_white,transparent_60%)]" />
              <div className="relative space-y-6">
                {/* Hospital info */}
                <div>
                  <p className="text-[11px] tracking-[0.28em] uppercase font-semibold text-pink-100/90">
                    Pavithra Speciality Hospital
                  </p>
                  <h2 className="mt-2 text-xl sm:text-2xl font-extrabold">
                    Your health, our priority.
                  </h2>
                  <p className="mt-2 text-[12px] sm:text-xs text-pink-50/90 leading-relaxed">
                    Multi-speciality care with experienced consultants, modern
                    diagnostics and a dedicated support team to guide you at
                    every step.
                  </p>
                </div>

                {/* Steps */}
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-pink-100/90">
                    HOW IT WORKS
                  </p>
                  <ol className="space-y-2 text-[12px] sm:text-xs">
                    <li className="flex items-start gap-2">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[11px] font-semibold">
                        1
                      </span>
                      <span>Fill in your basic details and select a department.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[11px] font-semibold">
                        2
                      </span>
                      <span>Choose your preferred date and time slot.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[11px] font-semibold">
                        3
                      </span>
                      <span>
                        Our team contacts you to confirm and share visit details.
                      </span>
                    </li>
                  </ol>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-2.5 text-[11px] sm:text-xs">
                  <div className="rounded-2xl bg-white/10 px-3 py-2.5 border border-white/15">
                    <p className="font-semibold">OP Timings</p>
                    <p className="mt-0.5 text-pink-50/90">
                      Mon – Sat, 9:00 AM to 9:00 PM
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 px-3 py-2.5 border border-white/15">
                    <p className="font-semibold">Emergency</p>
                    <p className="mt-0.5 text-pink-50/90">
                      24×7 Casualty &amp; ICU support
                    </p>
                  </div>
                </div>

                {/* Helpline */}
                <div className="mt-2 border-t border-pink-300/40 pt-3 text-[11px] sm:text-xs flex items-center justify-between gap-3">
                  <div>
                    <p className="text-pink-100/90 font-semibold uppercase tracking-[0.16em]">
                      HELPLINE
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">
                      +91 8309539152
                    </p>
                  </div>
                  <div className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-medium flex items-center gap-1.5">
                    <span className="text-base">💬</span>
                    <span>WhatsApp &amp; Call Support</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Form */}
            <div className="px-5 py-6 sm:px-7 sm:py-8 md:px-8 md:py-9 bg-white">
              <form
                className="space-y-5"
                onSubmit={handleSubmit}
              >
                {/* status messages */}
                {errorMsg && (
                  <div className="mb-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] sm:text-xs text-rose-700">
                    {errorMsg}
                  </div>
                )}
                {successMsg && (
                  <div className="mb-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] sm:text-xs text-emerald-700">
                    {successMsg}
                  </div>
                )}

                {/* Top row fields */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="flex items-center justify-between text-xs font-semibold text-gray-700 uppercase tracking-[0.1em]">
                      <span>
                        Full Name<span className="text-pink-500">*</span>
                      </span>
                      <span className="text-[10px] font-normal text-gray-400 normal-case">
                        As per ID proof
                      </span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Enter your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      className="border border-gray-200 rounded-xl px-3.5 py-2.5 w-full text-sm outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 uppercase tracking-[0.1em]">
                      Phone Number<span className="text-pink-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Enter your phone number"
                      value={form.phone}
                      onChange={handleChange}
                      className="border border-gray-200 rounded-xl px-3.5 py-2.5 w-full text-sm outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition"
                    />
                    <p className="text-[10px] text-gray-400">
                      We will use this number to confirm your appointment.
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-[0.1em]">
                    Email 
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-xl px-3.5 py-2.5 w-full text-sm outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition"
                  />
                </div>

                {/* Date & Time */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Preferred Date */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 uppercase tracking-[0.1em]">
                      Preferred Date<span className="text-pink-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      required
                      min={todayStr}
                      value={form.preferredDate}
                      onChange={handleChange}
                      className="border border-gray-200 rounded-xl px-3.5 py-2.5 w-full text-sm outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition"
                    />
                  </div>

                  {/* Time Slot */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 uppercase tracking-[0.1em]">
                      Time Slot<span className="text-pink-500">*</span>
                    </label>
                    <select
                      name="timeSlot"
                      required
                      value={form.timeSlot}
                      onChange={handleChange}
                      className="border border-gray-200 rounded-xl px-3.5 py-2.5 w-full text-sm outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition bg-white"
                    >
                      <option value="">Select Time Slot</option>
                      <option>9:00 AM - 10:00 AM</option>
                      <option>10:00 AM - 11:00 AM</option>
                      <option>11:00 AM - 12:00 PM</option>
                      <option>12:00 PM - 1:00 PM</option>
                      <option>1:00 PM - 2:00 PM</option>
                      <option>2:00 PM - 3:00 PM</option>
                      <option>3:00 PM - 4:00 PM</option>
                      <option>4:00 PM - 5:00 PM</option>
                      <option>5:00 PM - 6:00 PM</option>
                      <option>6:00 PM - 7:00 PM</option>
                      <option>7:00 PM - 8:00 PM</option>
                      <option>8:00 PM - 9:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Department */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-[0.1em]">
                    Speciality<span className="text-pink-500">*</span>
                  </label>
                  <select
                    name="department"
                    required
                    value={form.department}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-xl px-3.5 py-2.5 w-full text-sm outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition bg-white"
                  >
                    <option value="">Select Speciality</option>
                    <option>Pediatrics</option>
                    <option>Obstetrics and Gynecology</option>
                    <option>Radiology</option>
                    <option>General Medicine</option>
                    <option>General Surgery</option>
                    <option>Pediatric Surgery</option>
                    <option>Plastic Surgery</option>
                    <option>Orthopedics</option>
                    <option>Others</option>
                  </select>
                </div>

                {/* Concern */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-[0.1em]">
                    Describe your concern
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    placeholder="Example: Fever since 3 days, mild cough, already taking medicines..."
                    value={form.message}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-xl px-3.5 py-2.5 w-full text-sm outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-300 transition resize-none"
                  />
                </div>

                {/* Note + CTA */}
                <div className="space-y-3 pt-1">
                  <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed">
                    By submitting this form, you agree to be contacted by our
                    team regarding your appointment. Your information is kept
                    strictly confidential and will not be shared with third
                    parties.
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <motion.button
                      type="submit"
                      whileHover={{
                        y: loading ? 0 : -2,
                        scale: loading ? 1 : 1.02,
                      }}
                      whileTap={{ scale: loading ? 1 : 0.98 }}
                      disabled={loading}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-pink-600 text-white text-sm font-semibold shadow-md shadow-pink-400/40 hover:bg-pink-700 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-pink-500"
                    >
                      {loading ? "Submitting..." : "Submit Appointment"}
                    </motion.button>

                    <div className="text-[11px] sm:text-xs text-gray-500 text-center sm:text-right">
                      Need urgent help? Call{" "}
                      <span className="font-semibold text-pink-700">
                        +91 8309539152
                      </span>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
