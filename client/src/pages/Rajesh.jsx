// src/pages/DineshReddy.jsx
import React from "react";
import { motion } from "framer-motion";
import { FiAward, FiHeart, FiShield, FiActivity } from "react-icons/fi";

export default function DineshReddy() {
  const highlights = [
    { icon: <FiActivity className="h-5 w-5" />, text: "Comprehensive adult care" },
    { icon: <FiShield className="h-5 w-5" />, text: "Diabetes & hypertension management" },
    { icon: <FiHeart className="h-5 w-5" />, text: "Preventive health & wellness" },
    { icon: <FiAward className="h-5 w-5" />, text: "Patient-centred counseling" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="group flex flex-col md:flex-row items-center gap-8">
        {/* Photo with rich hover */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <img
            src="/photos/Dinesh _doctor.jpeg"
            alt="Dr. A Dinesh Reddy"
            className="
  w-52 h-52                /* Mobile (larger) */
  sm:w-60 sm:h-60
  md:w-72 md:h-72
  lg:w-80 lg:h-80

  rounded-full
  object-center

  shadow-[0_18px_40px_-18px_rgba(236,72,153,0.45)]
  ring-2 ring-pink-100

  transition-transform duration-300 ease-out
  group-hover:scale-105
  group-hover:rotate-1
  active:scale-95
"

          />
          {/* soft glow on hover */}
          <span className="ointer-events-none absolute inset-0 rounded-full
                           shadow-[0_0_0_0_rgba(236,72,153,0)]
                           group-hover:shadow-[0_0_40px_0_rgba(236,72,153,0.35)]
                           transition-shadow duration-300" />
        </motion.div>

        {/* Content */}
        <div className="w-full">
          {/* Name + animated underline on hover */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="relative"
          >
            <h1
              className="inline-block text-3xl md:text-4xl font-extrabold text-pink-700
                         transition-transform duration-300 hover:-translate-y-0.5"
            >
              Dr. A&nbsp;Dinesh Reddy
            </h1>
            <div
              className="mt-2 h-1 w-20 bg-pink-600 rounded-full
                         transition-all duration-300 group-hover:w-36"
            />
            <h2 className="mt-3 text-lg md:text-xl text-gray-700">
              Consultant Physician &amp; Diabetologist
            </h2>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="text-gray-700 leading-relaxed mt-4"
          >
            Dr. Dinesh brings extensive experience in internal medicine with a focus on
            diabetes, hypertension, thyroid disorders, and preventive health. Known for
            his clear communication and patient-first approach, he tailors evidence-based
            care plans to each individual.
          </motion.p>

          {/* Highlights — hover lift, underline sweep, icon tint on hover */}
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 1 },
              visible: { opacity: 1, transition: { delayChildren: 0.25, staggerChildren: 0.12 } },
            }}
            className="mt-6 grid sm:grid-cols-2 gap-3"
          >
            {highlights.map((h) => (
              <motion.li
                key={h.text}
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -4, boxShadow: "0 16px 36px -18px rgba(236,72,153,0.35)" }}
                whileTap={{ scale: 0.985 }}
                className="group/item relative flex items-center gap-3 rounded-xl bg-white
                           border border-pink-100 px-4 py-3 transition-all"
              >
                <span
                  className="grid place-content-center h-9 w-9 rounded-lg bg-pink-50 text-pink-700
                             ring-1 ring-pink-200 transition-colors group-hover/item:bg-pink-100"
                >
                  {h.icon}
                </span>
                <span className="text-gray-800">{h.text}</span>
                {/* bottom sweep */}
                <span
                  className="absolute bottom-0 left-0 h-0.5 w-0 bg-pink-600
                             transition-all duration-300 group-hover/item:w-full"
                />
              </motion.li>
            ))}
          </motion.ul>

          {/* Expertise bullets with hover accent bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 rounded-2xl bg-pink-50 border border-pink-100 p-5"
          >
            <h3 className="text-pink-700 font-semibold mb-3">Clinical Expertise</h3>
            <ul className="grid sm:grid-cols-2 gap-2">
              {[
                "Diabetes & thyroid disorder management",
                "Hypertension, lipid profile & cardiac risk control",
                "Fever workup: dengue, malaria, typhoid, viral fevers",
                "Respiratory issues: asthma, COPD, bronchitis",
              ].map((t) => (
                <li
                  key={t}
                  className="group/row relative rounded-xl bg-white/80 ring-1 ring-pink-100 px-4 py-2
                             hover:bg-white transition-all"
                >
                  <span className="absolute left-0 top-0 h-full w-1 bg-pink-600
                                   opacity-0 group-hover/row:opacity-100 transition-opacity" />
                  <span className="ml-2 text-gray-800">{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CTA — hover lift & color shift; mobile tap feedback */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="/appointment"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-white
                         bg-pink-600 transition-all hover:bg-pink-700 hover:-translate-y-0.5
                         active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-pink-300"
            >
              Book Appointment with Dr. Dinesh
            </a>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center justify-center rounded-full px-5 py-2.5 font-semibold
                         text-pink-700 bg-white ring-1 ring-pink-200 transition-all
                         hover:bg-pink-50 hover:-translate-y-0.5 active:scale-[0.98]
                         focus:outline-none focus:ring-2 focus:ring-pink-300"
            >
              Call Clinic
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
