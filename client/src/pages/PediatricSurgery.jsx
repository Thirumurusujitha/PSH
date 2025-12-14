import React from "react";
import { motion } from "framer-motion";
import {
  FiActivity,
  FiHeart,
  FiUmbrella,
  FiTool,
  FiShield,
  FiFeather,
} from "react-icons/fi";

export default function PediatricSurgery() {
  const cards = [
    {
      icon: <FiFeather className="h-6 w-6" />,
      title: "Neonatal Surgery",
      desc: "Expert care for congenital anomalies in newborns with NICU support.",
    },
    {
      icon: <FiActivity className="h-6 w-6" />,
      title: "Minimally Invasive (MIS)",
      desc: "Laparoscopic / thoracoscopic procedures for faster recovery & less pain.",
    },
    {
      icon: <FiUmbrella className="h-6 w-6" />,
      title: "Pediatric Urology",
      desc: "Hypospadias repair, PUJ obstruction, reflux & other urologic conditions.",
    },
    {
      icon: <FiTool className="h-6 w-6" />,
      title: "GI & Thoracic Surgery",
      desc: "Intussusception, pyloric stenosis, congenital lung lesions & chest issues.",
    },
    {
      icon: <FiShield className="h-6 w-6" />,
      title: "Trauma & Emergency",
      desc: "24×7 coverage for pediatric trauma with child-safe anesthesia protocols.",
    },
    {
      icon: <FiHeart className="h-6 w-6" />,
      title: "Day-care Procedures",
      desc: "Hernia/hydrocele repair, cysts & lumps—short-stay, child-friendly setup.",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.3, staggerChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-4xl font-extrabold text-pink-600 text-center"
      >
        Pediatric Surgery
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-3 text-slate-700 text-center max-w-3xl mx-auto"
      >
        Specialized surgical care for newborns, infants, and children — delivered
        with compassion, advanced techniques, and a comforting environment.
      </motion.p>

      {/* Animated Card Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {cards.map((c) => (
          <motion.div
            key={c.title}
            variants={item}
            whileHover={{
              scale: 1.03,
              y: -4,
              boxShadow: "0 16px 40px -15px rgba(236,72,153,0.4)",
            }}
            whileTap={{ scale: 0.98 }}
            className="relative rounded-2xl bg-white ring-1 ring-pink-100/70 p-6 
                       transition-all cursor-pointer overflow-hidden"
          >
            {/* top solid pink bar */}
            <span className="absolute inset-x-0 top-0 h-1 bg-pink-600" />

            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl
                           bg-pink-50 text-pink-600 ring-1 ring-pink-200/70"
              >
                {c.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {c.title}
              </h3>
            </div>

            <p className="mt-3 text-slate-700 leading-relaxed">{c.desc}</p>

            {/* subtle underline animation */}
            <motion.span
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-0 left-0 h-0.5 bg-pink-600"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="/appointment"
          className="inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-white
                     bg-pink-600 hover:bg-pink-700 transition-all
                     hover:-translate-y-0.5 active:scale-[0.98]
                     focus:outline-none focus:ring-2 focus:ring-pink-300"
        >
          Book an Appointment
        </a>
        <a
          href="/appointment"
          className="inline-flex items-center justify-center rounded-full px-5 py-2.5 font-semibold
                     text-pink-700 bg-pink-50 ring-1 ring-pink-200/70
                     hover:bg-pink-100 hover:-translate-y-0.5 transition-all
                     active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-pink-300/70"
        >
          Call Back Request
        </a>
      </motion.div>
    </div>
  );
}
