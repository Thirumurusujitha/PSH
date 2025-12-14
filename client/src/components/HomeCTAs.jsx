// src/components/HomeCTAs.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCalendar, FiCpu, FiLayers, FiUsers } from "react-icons/fi";

const CARDS = [
  {
    to: "/appointment",
    title: "Book an Online Appointment",
    desc: "Choose your doctor, pick a time slot, and get instant confirmation.",
    icon: <FiCalendar className="h-5 w-5" />,
  },
  {
    to: "/facilities",
    title: "View Hospital Facilities",
    desc: "ICU, Emergency, NICU, Operation Theatres, Pharmacy & more under one roof.",
    icon: <FiLayers className="h-5 w-5" />,
  },
  {
    to: "/teleconsultation",
    title: "Tele-Consultation",
    desc: "Speak to your doctor over secure video from the comfort of your home.",
    icon: <FiCpu className="h-5 w-5" />,
  },
  {
    to: "/doctors",
    title: "Meet Our Specialists",
    desc: "Experienced consultants in Obstetrics, Pediatrics, Radiology and more.",
    icon: <FiUsers className="h-5 w-5" />,
  },
];

function CardLink({ to, className, children }) {
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (to?.startsWith("/")) {
      // Internal route – prevent default <a> navigation
      e.preventDefault();
      // SPA navigation
      navigate(to);
      // Scroll to top after route change
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth", // change to "auto" if you don't want animation
      });
    }
  };

  return to?.startsWith("/") ? (
    <Link to={to} className={className} onClick={handleClick}>
      {children}
    </Link>
  ) : (
    <a href={to} className={className}>
      {children}
    </a>
  );
}

export default function HomeCTAs({
  containerClass = "max-w-7xl mx-auto px-4 sm:px-6",
  gridClass = "grid-cols-1 md:grid-cols-4 gap-5 sm:gap-6",
  imgHeightClass = "h-40 md:h-48", // kept for compatibility, not used
  cardMinH = "min-h-[190px]",
}) {
  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.15, staggerChildren: 0.08 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <section className="relative py-10 sm:py-12 md:py-14">
      {/* soft hospital background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-pink-50 via-white to-sky-50" />

      <div className={containerClass}>
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-purple-800">
          <span className="text-pink-600">Quick</span> Actions
        </h2>
        <p className="mt-2 text-center text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
          Access important services in just one click – appointments, facilities,
          tele-consultation and more.
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className={`mt-7 grid ${gridClass}`}
        >
          {CARDS.map((c) => (
            <motion.div
              key={c.title}
              variants={item}
              whileHover={{
                y: -5,
                scale: 1.01,
                boxShadow: "0 18px 40px -20px rgba(15,23,42,0.35)",
              }}
              whileTap={{ scale: 0.985 }}
              className={`group relative overflow-hidden rounded-2xl bg-white/95 
                          ring-1 ring-pink-100 border-2 border-pink-400 
                          ${cardMinH}`}
            >
              {/* subtle top gradient bar */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-pink-400 via-rose-400 to-sky-400 opacity-70" />

              <CardLink to={c.to} className="block h-full">
                {/* Header row: icon + label pill */}
                <div className="flex h-full flex-col px-5 py-5 sm:px-6 sm:py-6">
                  <div className="flex items-center justify-between gap-3">
                    {/* icon in soft circle */}
                    <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-pink-50 text-pink-600 border border-pink-100">
                      {c.icon}
                      <span className="pointer-events-none absolute inset-0 rounded-full bg-pink-500/5 group-hover:bg-pink-500/10 transition-colors" />
                    </div>

                    {/* small pill label */}
                    <span className="inline-flex items-center rounded-full bg-pink-50 px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-pink-700 border border-pink-100">
                      Patient Service
                    </span>
                  </div>

                  {/* Title + description */}
                  <div className="mt-4 flex-1">
                    <h3 className="text-sm sm:text-base md:text-[17px] font-semibold text-gray-900 group-hover:text-pink-700 transition-colors">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="mt-4 h-px bg-gradient-to-r from-pink-100 via-pink-50 to-transparent" />

                  {/* Footer CTA row */}
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="text-[10px] sm:text-[11px] text-gray-500">
                      Tap to open the detailed page for this service.
                    </p>

                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50/60
                                 px-3 py-1 text-[11px] sm:text-xs font-semibold text-pink-700
                                 group-hover:bg-pink-600 group-hover:text-white group-hover:border-pink-600
                                 transition-colors"
                    >
                      Go to page
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/70 text-[10px] group-hover:bg-white/15">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </CardLink>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
