// src/components/FacilitiesMotionSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaAmbulance, FaHeartbeat, FaBaby, FaProcedures } from "react-icons/fa";

/* ---- Motion helpers ---- */
const SPEED = 1.0;
const tr = (d, extra = {}) => ({ duration: d * SPEED, ease: "easeOut", ...extra });

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: tr(0.5) },
};

const zoomIn = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1, transition: tr(0.45) },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

/* ---- Facilities ---- */
const FACILITIES = [
  {
    label: "24×7 Emergency",
    desc: "Immediate critical care",
    Icon: FaHeartbeat,
  },
  {
    label: "ICU / NICU",
    desc: "Advanced intensive care",
    Icon: FaBaby,
  },
  {
    label: "Operation Theatres",
    desc: "Modular OT with laminar flow",
    Icon: FaProcedures,
  },
  {
    label: "Ambulance",
    desc: "On-call rapid response",
    Icon: FaAmbulance,
  },
];

export default function FacilitiesMotionSection() {
  return (
    <motion.section
      id="facilities"
      className="bg-white w-full"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Heading */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10"
          variants={fadeUp}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-800">
            Our <span className="text-pink-600">Facilities</span>
          </h2>
          <p className="mt-2 text-gray-600 text-sm sm:text-base">
            Modern infrastructure and round-the-clock services for complete care.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {FACILITIES.map((f, i) => {
            const { Icon } = f;

            return (
              <motion.div
                key={i}
                variants={zoomIn}
                transition={tr(0.4)}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="group relative overflow-hidden rounded-2xl
                           border border-pink-100 bg-pink-200
                           min-h-[220px] sm:min-h-[260px] md:min-h-[300px]
                           p-6 sm:p-8
                           flex flex-col items-center justify-center text-center
                           shadow-sm hover:shadow-pink-400/60 hover:border-pink-400
                           transition-all duration-300"
                tabIndex={0} // enables focus-visible on keyboard & mobile
              >
                {/* Full pink hover / tap overlay */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl
                             bg-pink-600/0
                             group-hover:bg-pink-600
                             group-active:bg-pink-600
                             group-focus-visible:bg-pink-600
                             transition-colors duration-300"
                />

                {/* Icon */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1, transition: tr(0.35) }}
                  className="relative z-10 h-16 w-16 sm:h-20 sm:w-20 rounded-2xl
                             bg-pink-50 flex items-center justify-center
                             group-hover:bg-white/20
                             group-active:bg-white/20
                             group-focus-visible:bg-white/20
                             transition-colors duration-300"
                >
                  <motion.span
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-pink-600
                               group-hover:text-white
                               group-active:text-white
                               group-focus-visible:text-white
                               text-2xl sm:text-3xl
                               transition-colors"
                  >
                    <Icon />
                  </motion.span>
                </motion.div>

                {/* Text */}
                <motion.h3
                  className="relative z-10 mt-4 text-[15px] sm:text-base font-semibold
                             text-gray-900
                             group-hover:text-white
                             group-active:text-white
                             group-focus-visible:text-white
                             transition-colors"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, transition: tr(0.35) }}
                >
                  {f.label}
                </motion.h3>

                <motion.p
                  className="relative z-10 mt-1 text-xs sm:text-sm
                             text-gray-600
                             group-hover:text-pink-100
                             group-active:text-pink-100
                             group-focus-visible:text-pink-100
                             transition-colors"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, transition: tr(0.4) }}
                >
                  {f.desc}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
