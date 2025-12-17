// src/pages/AboutUs.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  HeartPulse,
  Users,
  Star,
  Lightbulb,
  ShieldCheck,
  Hospital,
} from "lucide-react";

/* ---------- Motion helpers ---------- */
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};
const tr = (d, extra = {}) => ({ duration: d * 1.5, ease: "easeOut", ...extra });

const stagger = {
  initial: { opacity: 1 },
  animate: { opacity: 1, transition: { delayChildren: 0.15, staggerChildren: 0.07 } },
};
const item = {
  initial: { opacity: 0, y: 14, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function AboutUs() {
  const coreValues = [
    {
      icon: <HeartPulse className="text-pink-600 w-7 h-7" />,
      title: "Compassion",
      desc: "Treating every patient with empathy, dignity, and genuine care.",
    },
    {
      icon: <ShieldCheck className="text-pink-600 w-7 h-7" />,
      title: "Integrity",
      desc: "Upholding transparency, honesty, and strong ethical standards.",
    },
    {
      icon: <Star className="text-pink-600 w-7 h-7" />,
      title: "Excellence",
      desc: "Delivering the highest standards of quality in healthcare services.",
    },
    {
      icon: <Lightbulb className="text-pink-600 w-7 h-7" />,
      title: "Innovation",
      desc: "Embracing technology and modern methods to enhance outcomes.",
    },
    {
      icon: <Users className="text-pink-600 w-7 h-7" />,
      title: "Teamwork",
      desc: "Collaborating across disciplines for comprehensive, holistic care.",
    },
    {
      icon: <Hospital className="text-pink-600 w-7 h-7" />,
      title: "Commitment",
      desc: "Dedicated to improvement, patient satisfaction & community health.",
    },
  ];

  const specialties = [
    "Pediatrics – Complete child healthcare from preventive to advanced treatment.",
    "Obstetrics & Gynecology – Safe deliveries, surgeries, and reproductive health.",
    "Radiology – State-of-the-art imaging and diagnostics.",
    "General Medicine – Advanced laboratory testing and evidence-based clinical care.",
    "General Surgery – Emergency and elective surgeries with patient safety as priority.",
    "Pediatric Surgery – Specialized surgical care for infants and children.",
    "Plastic Surgery – Reconstructive and cosmetic procedures.",
    "Orthopedics – Bone and joint care, trauma management, and rehabilitation.",
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-pink-50 text-gray-800 overflow-x-hidden">
      <section className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10 py-20">
        {/* Header with shimmer underline on hover */}
        <motion.div
          className="text-center mb-16"
          initial="initial"
          animate="animate"
          variants={fadeUp}
          transition={tr(0.8)}
        >
          <h1 className="relative inline-block text-4xl md:text-5xl font-extrabold text-pink-700 mb-4 group">
            About Pavithra Speciality Hospital
            <span className="absolute -bottom-2 left-1/2 h-[3px] w-0 bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 rounded-full transition-all duration-500 group-hover:w-full group-hover:left-0"></span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Where compassion meets innovation — delivering trusted healthcare
            for every stage of life.
          </p>
        </motion.div>

        {/* Vision & Mission — hover lift + subtle glow */}
        <motion.div
          className="grid md:grid-cols-2 gap-10 mb-20"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          {[
            {
              title: "Our Vision",
              body:
                "To be a center of excellence in healthcare — providing comprehensive, compassionate, and affordable medical services while continuously striving for innovation and quality improvement.",
            },
            {
              title: "Our Mission",
              body:
                "We deliver reliable, patient-centered healthcare by combining expertise, advanced medical practices, and ethical standards — ensuring every individual receives accessible, high-quality care.",
            },
          ].map((b) => (
            <motion.div
              key={b.title}
              variants={item}
              whileHover={{
                y: -6,
                boxShadow: "0 22px 46px -22px rgba(236,72,153,0.35)",
              }}
              className="relative overflow-hidden bg-white shadow-md rounded-2xl p-8 border-t-4 border-pink-600"
            >
              {/* shine */}
              <span className="pointer-events-none absolute -top-8 -left-12 h-24 w-40 rotate-12 bg-white/30 blur-md opacity-0 group-hover:opacity-100" />
              <h2 className="text-2xl font-semibold text-pink-700 mb-3">{b.title}</h2>
              <p className="text-gray-700 leading-relaxed">{b.body}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Values — 3D tilt, float icon on hover */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={tr(1)}
          className="mb-20"
        >
          <h2 className="text-3xl font-semibold text-pink-700 text-center mb-10">
            Our Core Values
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 perspective-[1000px]">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ rotateY: 10, rotateX: -5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
                className="group bg-white shadow-lg rounded-2xl p-6 text-center border border-gray-100 transform-gpu transition-transform duration-500 hover:shadow-2xl hover:border-pink-300"
              >
                <div className="flex justify-center mb-3">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="inline-flex items-center justify-center rounded-xl p-3 bg-pink-50 ring-1 ring-pink-100"
                  >
                    {value.icon}
                  </motion.div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>

                {/* bottom accent */}
                <span className="mt-4 block h-px w-1/2 mx-auto bg-gradient-to-r from-pink-500 via-rose-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Specialities — animated list rows with left accent bar */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={tr(1.2)}
          className="mb-20"
        >
          <h2 className="text-3xl font-semibold text-pink-700 mb-6 text-center">
            Key Specialities
          </h2>
          <motion.div
            variants={stagger}
            className="bg-white p-8 rounded-2xl shadow-md border-l-4 border-pink-600"
          >
            {specialties.map((text, idx) => (
              <motion.div
                key={idx}
                variants={item}
                whileHover={{
                  x: 6,
                  backgroundColor: "rgba(255, 228, 235, 0.45)",
                }}
                className="relative flex items-start gap-3 py-3 px-3 rounded-xl transition-colors border-b border-gray-100 last:border-none"
              >
                <span className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-gradient-to-b from-pink-500 to-fuchsia-500 opacity-0 transition-opacity group-hover:opacity-100" />
                <Hospital className="text-pink-600 w-5 h-5 mt-1 shrink-0" />
                <p className="text-gray-700">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Quality & Community — hover lift + gradient bg */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="grid md:grid-cols-2 gap-10"
        >
          {[
            {
              title: "Quality & Patient Safety",
              body:
                "We uphold rigorous safety standards, infection control, and ethical practices. Continuous staff training and quality audits ensure reliable and compassionate healthcare delivery.",
            },
            {
              title: "Community Health",
              body:
                "Our outreach programs, medical camps, and wellness initiatives reflect our commitment to preventive care, awareness, and holistic community wellbeing.",
            },
          ].map((b) => (
            <motion.div
              key={b.title}
              variants={item}
              whileHover={{
                y: -6,
                boxShadow: "0 22px 46px -22px rgba(236,72,153,0.35)",
              }}
              className="relative overflow-hidden rounded-2xl shadow-md"
            >
              <div className="bg-gradient-to-br from-pink-100 to-white p-8">
                <h2 className="text-2xl font-semibold text-pink-700 mb-3">{b.title}</h2>
                <p className="text-gray-700">{b.body}</p>
              </div>
              {/* subtle radial glow */}
              <motion.span
                aria-hidden
                className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full blur-3xl"
                style={{ background: "rgba(244,114,182,0.35)" }}
                animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.9, 0.6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </main>
  );
}
