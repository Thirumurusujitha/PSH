import React from "react";
import { motion } from "framer-motion";

export default function TeleConsultation() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-pink-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-extrabold text-pink-700 text-center"
        >
          Online Tele-Consultation
        </motion.h1>

        <p className="text-gray-700 text-center mt-3 max-w-2xl mx-auto">
          Connect with our doctors from home. Get e-prescriptions and follow-ups
          through a secure video consultation.
        </p>

        {/* How it works */}
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {[
            { t: "Choose Slot", d: "Pick your preferred date & time." },
            { t: "Video Call Link", d: "We’ll send you a secure meeting link." },
            { t: "Consult & Rx", d: "Meet the doctor and receive e-prescription." },
          ].map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 * i }}
              className="rounded-2xl bg-white ring-1 ring-pink-100 p-5 shadow-sm"
            >
              <div className="h-9 w-9 rounded-lg bg-pink-100 text-pink-700 grid place-content-center font-bold">
                {i + 1}
              </div>
              <div className="mt-2 font-semibold text-gray-900">{s.t}</div>
              <div className="text-sm text-gray-700">{s.d}</div>
            </motion.div>
          ))}
        </div>

        {/* Booking form */}
        <motion.form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Tele-consultation request submitted!");
          }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 rounded-2xl bg-white ring-1 ring-pink-100 p-6 sm:p-8 shadow-sm"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              className="rounded-lg border border-gray-200 px-3 py-2 outline-none focus:border-pink-400"
              placeholder="Full Name"
              required
            />
            <input
              type="tel"
              className="rounded-lg border border-gray-200 px-3 py-2 outline-none focus:border-pink-400"
              placeholder="Phone Number"
              required
            />
            <input
              type="email"
              className="rounded-lg border border-gray-200 px-3 py-2 outline-none focus:border-pink-400 sm:col-span-2"
              placeholder="Email (optional)"
            />
            <select
              required
              className="rounded-lg border border-gray-200 px-3 py-2 outline-none focus:border-pink-400 sm:col-span-2"
              defaultValue=""
            >
              <option value="" disabled>Select Department</option>
              <option>Gynecology</option>
              <option>Pediatrics</option>
              <option>Fertility</option>
              <option>Orthopedics</option>
              <option>General Medicine</option>
            </select>
            <input
              type="date"
              className="rounded-lg border border-gray-200 px-3 py-2 outline-none focus:border-pink-400"
              required
            />
            <select
              className="rounded-lg border border-gray-200 px-3 py-2 outline-none focus:border-pink-400"
              defaultValue=""
              required
            >
              <option value="" disabled>Select Time Slot</option>
              <option>09:00 – 09:20</option>
              <option>09:30 – 09:50</option>
              <option>10:00 – 10:20</option>
              <option>11:00 – 11:20</option>
            </select>
            <textarea
              rows="4"
              className="rounded-lg border border-gray-200 px-3 py-2 outline-none focus:border-pink-400 sm:col-span-2"
              placeholder="Describe your concern"
            />
            <label className="sm:col-span-2 flex items-start gap-2 text-sm text-gray-700">
              <input type="checkbox" required className="mt-1 accent-pink-600" />
              I agree to receive tele-consultation details via call/WhatsApp and understand this is not an emergency service.
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-pink-600 text-white font-semibold hover:bg-pink-700 transition shadow-md"
            >
              Request Tele-Consultation
            </button>
            <a
              href="https://wa.me/919876543210?text=I%20want%20a%20tele-consultation"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full border border-pink-600 text-pink-700 font-semibold hover:bg-pink-50 transition"
            >
              Chat on WhatsApp
            </a>
          </div>
        </motion.form>

        <p className="text-xs text-gray-600 mt-4 text-center">
          For emergencies, please call <a href="tel:+919876543210" className="text-pink-700 font-semibold">+91 98765 43210</a>.
        </p>
      </div>
    </main>
  );
}
