// src/pages/Radiology.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FiCamera,        // X-Ray (camera metaphor)
  FiActivity,      // Doppler/ultrasound activity
  FiCpu,           // CT (tech)
  FiAperture,      // MRI
  FiHeart,         // Mammography / women’s imaging
  FiCrosshair,     // Interventional / guided
  FiSmile,         // Pediatric-friendly
  FiClock,         // 24x7
} from "react-icons/fi";

export default function Radiology() {
  const cards = [
    {
      icon: <FiCamera className="h-6 w-6" />,
      title: "Digital X-Ray & Fluoroscopy",
      desc: "High-clarity, low-dose radiography with real-time fluoroscopy.",
    },
    {
      icon: <FiActivity className="h-6 w-6" />,
      title: "Ultrasound & Doppler",
      desc: "Abdominal, obstetric, vascular color Doppler & soft-tissue scans.",
    },
    {
      icon: <FiCpu className="h-6 w-6" />,
      title: "CT Scan (Multislice)",
      desc: "Rapid CT for brain, chest, abdomen & trauma protocols.",
    },
    {
      icon: <FiAperture className="h-6 w-6" />,
      title: "MRI",
      desc: "Neuro, MSK, abdominal & vascular imaging with advanced sequences.",
    },
    {
      icon: <FiHeart className="h-6 w-6" />,
      title: "Mammography",
      desc: "Women’s breast imaging with guided biopsy coordination.",
    },
    {
      icon: <FiCrosshair className="h-6 w-6" />,
      title: "Interventional Radiology",
      desc: "Image-guided biopsies, drainages & minimally invasive procedures.",
    },
    {
      icon: <FiSmile className="h-6 w-6" />,
      title: "Pediatric Imaging",
      desc: "Child-friendly protocols with focus on comfort & safety.",
    },
    {
      icon: <FiClock className="h-6 w-6" />,
      title: "24×7 Emergency",
      desc: "Round-the-clock imaging support for urgent care.",
    },
  ];

  const container = {
    hidden: { opacity: 1 },
    visible: { opacity: 1, transition: { delayChildren: 0.2, staggerChildren: 0.08 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-pink-700 mb-6 text-center">
        Radiology Department
      </h1>

      {/* Intro */}
      <div className="rounded-3xl bg-white shadow-sm ring-1 ring-pink-100/70 p-6 md:p-8">
        <p className="text-slate-700 leading-relaxed text-justify">
          At Pavithra Speciality Hospital, the Radiology Department delivers precise, prompt,
          and patient-friendly diagnostic imaging. Our team uses advanced, low-dose systems
          for accurate diagnosis and effective treatment planning.
        </p>

        {/* Card grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {cards.map((c) => (
            <motion.div
              key={c.title}
              variants={fadeUp}
              whileHover={{
                y: -6,
                scale: 1.015,
                boxShadow: "0 22px 46px -22px rgba(236,72,153,0.35)",
              }}
              whileTap={{ scale: 0.985 }}
              className="group relative rounded-2xl bg-white ring-1 ring-pink-200/70 p-5 transition-all"
            >
              {/* top pink bar */}
              <span className="absolute inset-x-0 top-0 h-1 bg-pink-600 rounded-t-2xl" />
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-600 ring-1 ring-pink-200/70">
                  {c.icon}
                </div>
                <h3 className="text-[15px] font-semibold text-slate-900">{c.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{c.desc}</p>

              {/* bottom sweep on hover */}
              <span className="mt-4 block h-0.5 w-0 bg-pink-600 transition-all duration-300 group-hover:w-full" />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="/appointment"
            className="inline-flex items-center gap-2 px-6 py-3 bg-pink-600 text-white rounded-full font-semibold
                     hover:bg-pink-700 hover:-translate-y-0.5 transition
                     active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-pink-300"
          >
            Book an Appointment
          </a>
        </div>
      </div>
    </div>
  );
}
