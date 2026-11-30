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
      e.preventDefault();
      navigate(to);
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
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
  gridClass = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6",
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
    <section className="relative py-4 sm:py-8">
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
                y: -8,
                scale: 1.03,
                boxShadow: "0 24px 60px -12px rgba(15,23,42,0.4)",
              }}
              whileTap={{
                scale: 0.97,
                boxShadow: "0 12px 30px -10px rgba(15,23,42,0.3)",
              }}
              className={`group relative overflow-hidden rounded-2xl border-4 border-pink-500 bg-white ${cardMinH} transition-all duration-300`}
            >
              {/* Soft overlay (hover + tap) */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-pink-50 opacity-0 pointer-events-none"
                whileHover={{ opacity: 0.15 }}
                whileTap={{ opacity: 0.15 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />

              {/* Gradient swipe (hover + tap) */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none
                bg-gradient-to-r from-pink-100 via-pink-50 to-pink-400
                scale-x-0 origin-left
                group-hover:scale-x-100
                group-active:scale-x-100
                transition-transform duration-700 ease-out"
              />

              <CardLink to={c.to} className="block h-full relative z-10">
                <div className="flex h-full flex-col justify-center items-center text-center px-5 py-5 sm:px-6 sm:py-6">
                  {/* Icon */}
                  <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-pink-50 text-pink-600 border border-pink-100 mb-3">
                    {c.icon}
                    <span className="pointer-events-none absolute inset-0 rounded-full bg-pink-100/10 group-hover:bg-pink-200/20 group-active:bg-pink-200/20 transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg md:text-xl font-extrabold text-pink-700 group-hover:text-pink-900 group-active:text-pink-900 transition-colors mb-2">
                    {c.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-700 group-active:text-gray-700 transition-colors mb-4">
                    {c.desc}
                  </p>

                  {/* Footer CTA */}
                  <span className="inline-flex items-center whitespace-nowrap gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-pink-700 group-hover:bg-pink-600 group-hover:text-white group-hover:border-pink-600 group-active:bg-pink-600 group-active:text-white group-active:border-pink-600 transition-colors duration-300">
                    Go to page
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/70 text-[10px] group-hover:bg-white/20 group-active:bg-white/20">
                      →
                    </span>
                  </span>
                </div>
              </CardLink>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
