// src/pages/GeneralSurgery.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FiScissors,
  FiActivity,
  FiShield,
  FiClipboard,
  FiAlertTriangle,
  FiHeart,
} from "react-icons/fi";

/**
 * General Surgery — Solid pink theme + Framer Motion animations
 * - Same layout, motion, hover effects as GeneralMedicine
 * - Only content & icons updated
 */
export default function GeneralSurgery() {
  const highlights = [
    {
      icon: <FiScissors className="h-6 w-6" />,
      title: "General Surgical Procedures",
      desc: "Safe and effective surgical management of common abdominal and soft tissue conditions.",
    },
    {
      icon: <FiActivity className="h-6 w-6" />,
      title: "Minimally Invasive Surgery",
      desc: "Laparoscopic procedures with smaller incisions, less pain, and faster recovery.",
    },
    {
      icon: <FiAlertTriangle className="h-6 w-6" />,
      title: "Emergency Surgery",
      desc: "Prompt surgical care for acute abdominal pain, trauma, and surgical emergencies.",
    },
    {
      icon: <FiHeart className="h-6 w-6" />,
      title: "Pre & Post-Operative Care",
      desc: "Comprehensive evaluation, anesthesia coordination, and recovery monitoring.",
    },
    {
      icon: <FiClipboard className="h-6 w-6" />,
      title: "Accurate Diagnosis",
      desc: "Clinical examination supported by imaging and laboratory investigations.",
    },
    {
      icon: <FiShield className="h-6 w-6" />,
      title: "Patient Safety First",
      desc: "Strict infection control, sterile protocols, and evidence-based surgical practices.",
    },
  ];

  const services = [
    "Appendectomy (open & laparoscopic)",
    "Hernia repair (inguinal, umbilical, incisional)",
    "Gallbladder surgery (laparoscopic cholecystectomy)",
    "Piles, fissure & fistula treatment",
    "Breast lump & thyroid surgery",
    "Diabetic foot & wound management",
    "Abscess drainage & minor procedures",
    "Trauma & emergency surgical care",
    "Pre-surgical fitness & post-surgery follow-up",
  ];

  // Motion presets (same as GeneralMedicine)
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.25, staggerChildren: 0.12 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-4xl font-extrabold text-pink-600 text-center"
      >
        General Surgery
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-3 text-slate-700 text-center max-w-3xl mx-auto"
      >
        Comprehensive surgical care with a focus on precision, safety, and faster
        recovery—delivered by experienced general surgeons.
      </motion.p>

      {/* Highlight Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {highlights.map((c) => (
          <motion.div
            key={c.title}
            variants={fadeUp}
            whileHover={{
              scale: 1.03,
              y: -4,
              boxShadow:
                "0 16px 40px -15px rgba(236,72,153,0.35)",
            }}
            whileTap={{ scale: 0.98 }}
            className="relative rounded-2xl bg-white ring-1 ring-pink-100/70 p-6 transition-all cursor-pointer overflow-hidden"
          >
            {/* top pink bar */}
            <span className="absolute inset-x-0 top-0 h-1 bg-pink-600" />

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-pink-600 ring-1 ring-pink-200/70">
                {c.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {c.title}
              </h3>
            </div>

            <p className="mt-3 text-slate-700 leading-relaxed">
              {c.desc}
            </p>

            {/* underline animation */}
            <motion.span
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.35 }}
              className="absolute bottom-0 left-0 h-0.5 bg-pink-600"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Services List */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-10 rounded-3xl bg-white shadow-sm ring-1 ring-pink-100/70 p-6 md:p-8"
      >
        <h2 className="text-2xl font-semibold text-pink-600 mb-4 text-center">
          Our Surgical Services Include
        </h2>

        <ul className="grid sm:grid-cols-2 gap-3">
          {services.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              tabIndex="0"
              className="group relative cursor-pointer rounded-xl bg-pink-50/70 ring-1 ring-pink-200/60 px-4 py-3 text-slate-800
                         transition-all duration-300 ease-out
                         hover:bg-pink-100 hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-10px_rgba(236,72,153,0.3)]
                         active:scale-[0.98] focus-visible:bg-pink-100 focus-visible:shadow-[0_10px_20px_-10px_rgba(236,72,153,0.3)]"
            >
              <span className="absolute left-0 top-0 h-full w-0.5 bg-pink-600 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300" />
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-pink-600 align-middle" />
              <span className="align-middle">{item}</span>
            </motion.li>
          ))}
        </ul>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/appointment"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-white
                       bg-pink-600 hover:bg-pink-700 transition-all
                       hover:-translate-y-0.5 active:scale-[0.98]
                       focus:outline-none focus:ring-2 focus:ring-pink-300"
          >
            Book a Surgery Consultation
          </a>
          <a
            href="/appointment"
            className="inline-flex items-center justify-center rounded-full px-5 py-2.5 font-semibold
                       text-pink-700 bg-pink-50 ring-1 ring-pink-200/70
                       hover:bg-pink-100 hover:-translate-y-0.5 transition-all
                       active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-pink-300/70"
          >
            Talk to a Surgeon
          </a>
        </div>
      </motion.div>
    </div>
  );
}
