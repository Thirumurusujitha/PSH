// src/pages/Pediatrics.jsx
import React from "react";
import { motion } from "framer-motion";

export default function Pediatrics() {
  const highlights = [
    { title: "Newborn Care", desc: "Well-baby checks, feeding support, jaundice assessment." },
    { title: "Vaccinations", desc: "Evidence-based immunization schedule & counseling." },
    { title: "Development", desc: "Milestone tracking, growth monitoring, guidance." },
    { title: "Infections", desc: "Fever, cough, cold, ear infections, stomach bugs." },
    { title: "Allergy & Asthma", desc: "Diagnosis, triggers, and long-term management." },
    { title: "Nutrition", desc: "Diet plans, picky eating, anemia & vitamin deficiency." },
  ];

  const doctors = [
    { name: "Dr. A Dinesh Reddy", qual: "MBBS, MD (Pediatrics)", exp: "10+ years", focus: "Newborn & infant care, immunization" },
    { name: "Dr. T Pavithra Reddy", qual: "MBBS, DCH", exp: "8+ years", focus: "Allergy, asthma & respiratory care" },
  ];

  // Framer Motion presets
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { delayChildren: 0.25, staggerChildren: 0.12 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-extrabold text-pink-700 mb-3 text-center"
      >
        Pediatrics Department
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-gray-600 text-center max-w-3xl mx-auto mb-10"
      >
        Compassionate, comprehensive care for infants, children, and adolescents—focused on
        growth, development, prevention, and early intervention.
      </motion.p>

      {/* Highlights (animated cards) */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10"
      >
        {highlights.map((c) => (
          <motion.div
            key={c.title}
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.02, boxShadow: "0 20px 45px -22px rgba(236,72,153,0.45)" }}
            whileTap={{ scale: 0.985 }}
            className="group relative rounded-2xl border border-pink-100 bg-white p-5 shadow-sm transition-all cursor-pointer"
          >
            {/* top solid pink bar */}
            <span className="absolute inset-x-0 top-0 h-1 bg-pink-600" />
            <h3 className="font-semibold text-gray-900 mb-1">{c.title}</h3>
            <p className="text-sm text-gray-600">{c.desc}</p>
            {/* bottom underline grows on hover */}
            <span className="mt-4 block h-0.5 w-0 bg-pink-600 group-hover:w-full transition-all"></span>
          </motion.div>
        ))}
      </motion.div>

      {/* When to visit (animated section) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="rounded-2xl bg-pink-50 border border-pink-100 p-6 mb-10"
      >
        <h2 className="text-xl md:text-2xl font-semibold text-pink-700 mb-3">
          When should you visit a pediatrician?
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Fever lasting more than 24–48 hours, poor feeding, lethargy</li>
          <li>Breathing difficulty, persistent cough or wheeze</li>
          <li>Persistent vomiting/diarrhea, dehydration signs</li>
          <li>Rash with fever, recurrent infections</li>
          <li>Concerns about growth, behavior, sleeping, or learning</li>
        </ul>
      </motion.div>

      {/* Doctors (animated list with hover) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="mb-12"
      >
        <h2 className="text-xl md:text-2xl font-semibold text-pink-700 mb-4">
          Our Pediatric Specialists
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {doctors.map((d) => (
            <motion.div
              key={d.name}
              whileHover={{ y: -4, boxShadow: "0 16px 40px -18px rgba(236,72,153,0.35)" }}
              whileTap={{ scale: 0.985 }}
              className="flex items-start gap-4 rounded-xl border border-gray-100 p-4 bg-white transition-all"
            >
              <div className="h-12 w-12 shrink-0 rounded-full bg-pink-100 grid place-content-center text-pink-700 font-bold">
                {d.name.split(" ").slice(0, 2).map((s) => s[0]).join("")}
              </div>
              <div>
                <div className="font-semibold text-gray-900">{d.name}</div>
                <div className="text-sm text-gray-600">
                  {d.qual} • {d.exp}
                </div>
                <div className="text-sm text-gray-700 mt-1">Focus: {d.focus}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="text-center"
      >
        <a
          href="/appointment"
          className="inline-flex items-center gap-2 px-6 py-3 bg-pink-600 text-white rounded-full font-semibold
                     hover:bg-pink-700 hover:-translate-y-0.5 transition
                     active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-pink-300"
        >
          Book a Pediatric Appointment
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.172 12l-4.95-4.95 1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" />
          </svg>
        </a>
        <div className="mt-3 text-sm text-gray-600">
          For urgent concerns, call{" "}
          <a href="tel:+919876543210" className="text-pink-700 hover:text-pink-800 font-semibold">
            +91 98765 43210
          </a>
        </div>
      </motion.div>
    </div>
  );
}
