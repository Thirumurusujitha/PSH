// src/components/ExcellenceSection.jsx
import React from "react";
import { motion } from "framer-motion";

const SPEED = 4.0;
const tr = (d, extra = {}) => ({ duration: d * SPEED, ease: "easeOut", ...extra });

const fadeLeft = {
  initial: { opacity: 0, x: -24 },
  animate: { opacity: 1, x: 0, transition: tr(0.6) },
};

const fadeRight = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0, transition: tr(0.6) },
};

export default function ExcellenceSection() {
  return (
    <motion.section
      id="excellence"
      // 🔁 Medium pink gradient instead of very dark
      className="bg-gradient-to-r from-pink-700 via-pink-600 to-rose-500 text-white"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* LEFT: text content */}
          <motion.div variants={fadeLeft}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Excellence In Healthcare,
              <br className="hidden sm:block" /> Compassion In Service
            </h2>

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-pink-50/90">
              Welcome to Pavithra Speciality Hospital, where excellence in healthcare
              meets compassion in service. We are dedicated to providing top-tier
              medical care across a wide range of specialities. Our state-of-the-art
              facilities and advanced medical technologies ensure that our patients
              receive the highest quality treatment.
              <br />
              <br />
              Our experienced doctors and healthcare professionals are committed to
              delivering personalised and effective care, tailored to each patient’s
              unique needs. From women’s health and fertility to paediatrics and
              emergency care, we offer comprehensive services designed to improve your
              health and well-being.
            </p>

            <button
              className="mt-8 inline-flex items-center justify-center rounded-full
                         border border-pink-100 bg-white/10 px-7 py-2.5
                         text-sm sm:text-base font-semibold text-pink-50
                         hover:bg-white hover:text-pink-700
                         shadow-[0_0_0_1px_rgba(248,250,252,0.1)]
                         transition-all"
            >
              More About Us
            </button>
          </motion.div>

          {/* RIGHT: image */}
          <motion.div variants={fadeRight} className="relative">
            <motion.div
              whileHover={{ scale: 1.03, y: -6 }}
              transition={tr(0.5)}
              className="rounded-[32px] overflow-hidden shadow-[0_30px_80px_rgba(15,23,42,0.4)]"
            >
             <img
  src="/photos/hospital_photo.webp"
  alt="Pavithra Speciality Hospital building"
  className="w-full aspect-[9/16] max-h-[520px] object-cover"
/>

            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
