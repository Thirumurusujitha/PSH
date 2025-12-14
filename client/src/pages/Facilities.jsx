// src/components/Facilities.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaNotesMedical,
  FaBed,
  FaHeartbeat,
  FaAmbulance,
  FaMicroscope,
  FaPills,
  FaSyringe,
  FaBaby,
} from "react-icons/fa";

/* ---------------- Pink Theme Tokens ---------------- */
const BG_FROM = "#fff1f2";     // rose-50
const BG_TO   = "#fde8f3";     // pink-50
const ACCENT  = "#db2777";     // pink-600
const ACCENT_SOFT = "#f9a8d4"; // pink-300
const GLOW    = "#f472b6";     // pink-400
const TEXT    = "#1f2937";     // gray-800
const MUTED   = "#4b5563";     // gray-600
const CARD_BG = "rgba(255,255,255,0.95)";

/* ------------------------ Data ------------------------ */
const FACILITIES = [
  { icon: FaNotesMedical, title: "OPD Services",
    desc: "Consultations across specialties with efficient queue & digital records." },
  { icon: FaBed, title: "Inpatient Services",
    desc: "Comfortable, monitored inpatient care with nursing & 24×7 support." },
  { icon: FaHeartbeat, title: "ICU Care",
    desc: "Advanced critical care with continuous intensivist monitoring.",
    bullets: ["MICU", "NICU", "PICU"] },
  { icon: FaAmbulance, title: "Emergency",
    desc: "24×7 emergency response with rapid triage & resuscitation bay." },
  { icon: FaMicroscope, title: "Lab & Imaging",
    desc: "Comprehensive diagnostics—pathology, radiology & advanced imaging." },
  { icon: FaPills, title: "Pharmacy",
    desc: "In-house pharmacy with verified medicines & patient counseling." },
  { icon: FaSyringe, title: "Modular OT",
    desc: "Laminar airflow OTs, sterile zones & modern anesthesia systems." },
  { icon: FaBaby, title: "Labour Room",
    desc: "Well-equipped labour suites with fetal monitoring & neonatal support." },
];

/* ---------- Motion presets (stagger + fade-up) ---------- */
const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delayChildren: 0.2, staggerChildren: 0.08 },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

/* -------------- Card (handles responsive flip) -------------- */
function FlipCard({ icon: Icon, title, desc, bullets }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((v) => !v);
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{
        y: -6,
        scale: 1.015,
        boxShadow: "0 22px 46px -22px rgba(236,72,153,0.35)",
      }}
      whileTap={{ scale: 0.985 }}
      className="group relative h-full"
      style={{ perspective: "1200px" }}
    >
      {/* outer frame with subtle pink gradient */}
      <div
        className="rounded-3xl p-[1px]"
        style={{
          background:
            "linear-gradient(135deg, rgba(219,39,119,0.35), rgba(249,168,212,0.25))",
        }}
      >
        {/* FLIP WRAPPER */}
        <div
          className={[
            "relative h-full min-h-[230px] sm:min-h-[250px] md:min-h-[260px] xl:min-h-[280px]",
            "rounded-3xl transition-transform duration-700 motion-reduce:duration-0",
            "md:group-hover:[transform:rotateY(180deg)]",
          ].join(" ")}
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : undefined,
          }}
        >
          {/* FRONT */}
          <button
            type="button"
            aria-label={`${title} details`}
            aria-pressed={flipped}
            onClick={toggle}
            onKeyDown={onKey}
            className="absolute inset-0 w-full text-left rounded-3xl p-6 outline-none
                       focus-visible:ring-2 focus-visible:ring-pink-400"
            style={{
              background: CARD_BG,
              border: `1.5px solid ${ACCENT_SOFT}`, // ✅ pink border here
              backdropFilter: "blur(8px)",
              backfaceVisibility: "hidden",
              transform: "rotateY(0deg)",
              boxShadow: "0 8px 30px rgba(219,39,119,0.12)",
            }}
          >
            <div
              className="mb-4 inline-flex items-center justify-center rounded-2xl p-4 shadow-inner transition-transform duration-500 ease-out group-hover:rotate-180"
              style={{
                background:
                  "linear-gradient(135deg, rgba(219,39,119,0.12), rgba(255,255,255,0.6))",
                border: `1px solid ${ACCENT_SOFT}`,
              }}
              aria-hidden="true"
            >
              <Icon className="text-4xl" style={{ color: ACCENT }} />
            </div>
            <h3 className="text-lg font-semibold" style={{ color: TEXT }}>
              {title}
            </h3>
            <p className="mt-1 text-xs" style={{ color: MUTED }}>
              Tap or hover to view details
            </p>
          </button>

          {/* BACK */}
          <div
            className="absolute inset-0 rounded-3xl p-6 shadow-[0_8px_30px_rgba(219,39,119,0.15)]"
            style={{
              background: CARD_BG,
              border: `1.5px solid ${ACCENT_SOFT}`, // ✅ pink border on back too
              backdropFilter: "blur(8px)",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            onClick={toggle}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
              }
            }}
          >
            <h3 className="text-lg font-semibold" style={{ color: TEXT }}>
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: MUTED }}>
              {desc}
            </p>
            {Array.isArray(bullets) && bullets.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm" style={{ color: TEXT }}>
                {bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: ACCENT }}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            <div
              className="mt-5 h-px w-1/2"
              style={{
                background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT_SOFT}, transparent)`,
              }}
            />
            <p className="mt-3 text-xs" style={{ color: MUTED }}>
              Tap again (or hover out) to flip back
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* --------------------------- Section --------------------------- */
export default function Facilities() {
  return (
    <motion.section
      id="facilities"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative py-12 sm:py-14 md:py-16 overflow-x-hidden" // ✅ prevents horizontal scroll
    >
      {/* soft pink gradient background */}
      <div
        className="absolute inset-0 -z-10"
        style={{ background: `linear-gradient(180deg, ${BG_FROM}, ${BG_TO})` }}
      />

      {/* ambient pink glow animation */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"> 
        {/* ✅ hides overflowing glow */}
        <motion.div
          className="absolute -top-24 -right-16 h-72 w-72 rounded-full blur-3xl"
          style={{ background: `${ACCENT_SOFT}70` }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-28 -left-16 h-80 w-80 rounded-full blur-3xl"
          style={{ background: `${GLOW}55` }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-6">
        <div className="mb-8 sm:mb-10 md:mb-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight"
            style={{ color: ACCENT }}
          >
            Our Facilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-3 text-sm sm:text-base"
            style={{ color: MUTED }}
          >
            World-class care, modern infrastructure, and compassionate support.
          </motion.p>
        </div>

        {/* Responsive grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {FACILITIES.map((f) => (
            <FlipCard key={f.title} {...f} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
