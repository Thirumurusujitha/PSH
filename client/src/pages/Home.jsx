// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HomeCTAs from "../components/HomeCTAs";
import Specialities from "../components/Specialities";
import DoctorsGrid from "/src/components/DoctorsGrid.jsx";
import FacilitiesMotionSection from "../components/FacilitiesMotionSection";
import WhyChooseUs from "../components/WhyChooseUs";
import ExcellenceSection from "../components/ExcellenceSection";

/* ------------ Slow-motion controls ------------ */
const SPEED = 4.0;
const tr = (d, extra = {}) => ({
  duration: d * SPEED,
  ease: "easeOut",
  ...extra,
});

/* ------------ Reusable animation presets ------------ */
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: tr(0.6),
  },
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: tr(0.6),
  },
};

const zoomIn = {
  initial: { opacity: 0, scale: 0.96 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: tr(0.55),
  },
};

const stagger = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-pink-50/80 via-white to-white">
        {/* Animated blobs */}
        <motion.div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-pink-100 blur-3xl opacity-70"
          initial={{ opacity: 0, scale: 0.9, x: 30, y: -30 }}
          animate={{ opacity: 0.7, scale: 1, x: 0, y: 0 }}
          transition={tr(1.2)}
          style={{ animation: "spin 80s linear infinite" }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-pink-50 blur-3xl opacity-70"
          initial={{ opacity: 0, scale: 0.9, x: -30, y: 30 }}
          animate={{ opacity: 0.7, scale: 1, x: 0, y: 0 }}
          transition={tr(1.2)}
          style={{ animation: "spin 110s linear infinite reverse" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
          <motion.div
            className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
          >
            {/* LEFT SIDE TEXT */}
            <motion.div variants={fadeUp} className="order-2 lg:order-1">
              <motion.div
                className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-pink-100 px-3 py-1 text-xs sm:text-sm font-medium text-pink-700 shadow-sm mb-4"
                variants={fadeIn}
              >
                <span className="h-2 w-2 rounded-full bg-pink-600" />
                Trusted Women & Child Care in Tirupati
              </motion.div>

              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-purple-800 leading-tight tracking-tight"
                variants={fadeIn}
              >
                Compassionate Care at{" "}
                <span className="text-pink-600">Pavithra Speciality Hospital</span>
              </motion.h1>

              <motion.p
                className="mt-4 text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl"
                variants={fadeUp}
              >
                Advanced medical care across Gynecology, Pediatrics, and Fertility —
                delivered with precision, empathy, and modern technology for every
                family.
              </motion.p>

              {/* Primary CTAs */}
              <motion.div
                className="mt-6 flex flex-wrap items-center gap-3"
                variants={fadeIn}
              >
                <Link
                  to="/about-pavithra"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-pink-600 text-white font-semibold text-sm sm:text-base shadow-md hover:bg-pink-700 transition-colors"
                >
                  Learn More About Us →
                </Link>
              </motion.div>

              {/* Features Pills */}
              <motion.div
                className="mt-6 flex flex-wrap gap-3 text-xs sm:text-sm"
                variants={stagger}
              >
                {[
                  "24×7 Emergency Support",
                  "Experienced Specialists",
                  "Modern Facilities",
                ].map((txt) => (
                  <motion.div
                    key={txt}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-50 text-pink-700 border border-pink-100"
                    variants={zoomIn}
                  >
                    <span className="inline-block h-2 w-2 rounded-full bg-pink-600" />
                    {txt}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT SIDE IMAGE */}
            <motion.div
              className="relative order-1 lg:order-2"
              variants={fadeIn}
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-3 rounded-3xl bg-pink-100/60 blur-2xl opacity-70"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={tr(1)}
                />
                <motion.img
                  src="/photos/Gynecologist.jpg"
                  alt="Hospital care"
                  className="relative w-full h-72 sm:h-80 md:h-[420px] object-cover rounded-3xl shadow-2xl border border-pink-100"
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={tr(0.6)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.995 }}
                />
              </div>
              <motion.div
                className="absolute -bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 border border-pink-100 max-w-xs"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={tr(0.5)}
              >
                <p className="text-xs sm:text-sm text-gray-700 font-medium">
                  ISO-certified care • Patient-first approach • Safe & hygienic
                  environment
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============================== CTAs =============================== */}
      <section className="py-10 sm:py-12 bg-white">
        <HomeCTAs
          containerClass="max-w-6xl mx-auto px-4 sm:px-6"
          gridClass="grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8"
          imgHeightClass="h-44 sm:h-48 md:h-56"
          cardMinH="min-h-[260px] sm:min-h-[280px]"
        />
      </section>

      {/* =========================== SPECIALITIES ========================= */}
      <section className="py-6 sm:py-10 bg-pink-50/40 border-y border-pink-100/60">
        <Specialities />
      </section>

      {/* =========================== DOCTORS CTA ========================== */}
      <section className="py-10 sm:py-12 bg-white">
        <DoctorsGrid />
      </section>

      {/* =========================== FACILITIES =========================== */}
      <section className="py-10 sm:py-12 bg-pink-50/40">
        <FacilitiesMotionSection />
      </section>

      {/* =========================== WHY CHOOSE US ======================== */}
      <section>
        <WhyChooseUs />
      </section>

      {/* ============================ ABOUT / CTA ========================= */}
      <section>
        <ExcellenceSection />
      </section>

      {/* ============================ CONTACT STRIP ======================= */}
      <motion.section
        id="contact"
        className="bg-pink-50/60"
        variants={fadeUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-60px" }}
      >
        {/* Add your contact banner / footer content here */}
      </motion.section>
    </main>
  );
}
