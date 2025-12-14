// src/pages/ObstetricsGynecology.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FiHeart,
  FiCalendar,
  FiShield,
  FiActivity,
  FiDroplet,
  FiUser,
} from "react-icons/fi";
import { FaBaby } from "react-icons/fa";

/**
 * Obstetrics & Gynecology — Solid pink theme with Framer Motion animations
 * - Staggered card entrance, hover/tap lift
 * - Mobile-friendly (active / focus-visible states)
 * - Matches your existing department pages
 */
export default function ObstetricsGynecology() {
  const highlights = [
    {
      icon: <FaBaby className="h-6 w-6" />,
      title: "Antenatal & Delivery",
      desc: "Regular checkups, scans, painless labour options, postnatal care.",
    },
    {
      icon: <FiShield className="h-6 w-6" />,
      title: "High-Risk Pregnancy",
      desc: "Hypertension, diabetes, twins, previous C-section, preterm risk.",
    },
    {
      icon: <FiDroplet className="h-6 w-6" />,
      title: "Fertility & PCOS",
      desc: "Infertility evaluation, ovulation induction, PCOS management.",
    },
    {
      icon: <FiActivity className="h-6 w-6" />,
      title: "Gynec Surgeries",
      desc: "Laparoscopy, hysteroscopy, fibroid/ovarian cyst procedures.",
    },
    {
      icon: <FiUser className="h-6 w-6" />,
      title: "Adolescent & Menopause",
      desc: "Cycle issues, anemia, counseling, menopausal symptom care.",
    },
    {
      icon: <FiHeart className="h-6 w-6" />,
      title: "Women’s Wellness",
      desc: "Pap smear, breast exam, vaccination, lifestyle guidance.",
    },
  ];

  const services = [
    "Antenatal care, scans & birth planning",
    "Normal delivery, assisted delivery & C-section",
    "High-risk pregnancy management (GDM/PIH/twins/Rh-isoimmunization)",
    "Infertility workup, ovulation induction & IUI*",
    "PCOS evaluation & weight/metabolic management",
    "Laparoscopic & hysteroscopic surgeries (fibroid, polyp, septum)",
    "Ovarian cyst, endometriosis & adenomyosis treatment",
    "Abnormal uterine bleeding workup & medical/surgical care",
    "Cervical screening (Pap/HPV) & colposcopy",
    "Adolescent, preconception & menopause clinics",
  ];

  // Motion presets
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { delayChildren: 0.25, staggerChildren: 0.12 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-4xl font-extrabold text-pink-600 text-center"
      >
        Obstetrics &amp; Gynecology
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-3 text-slate-700 text-center max-w-3xl mx-auto"
      >
        Complete women’s health across every life stage—focused on safe pregnancy care,
        advanced gynec surgeries, fertility evaluation, and preventive wellness.
      </motion.p>

      {/* Highlight Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {highlights.map((c) => (
          <motion.div
            key={c.title}
            variants={fadeUp}
            whileHover={{ scale: 1.03, y: -4, boxShadow: "0 16px 40px -15px rgba(236,72,153,0.35)" }}
            whileTap={{ scale: 0.98 }}
            className="relative rounded-2xl bg-white ring-1 ring-pink-100/70 p-6 transition-all cursor-pointer overflow-hidden"
          >
            {/* top solid pink bar */}
            <span className="absolute inset-x-0 top-0 h-1 bg-pink-600" />
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-pink-600 ring-1 ring-pink-200/70">
                {c.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{c.title}</h3>
            </div>
            <p className="mt-3 text-slate-700 leading-relaxed">{c.desc}</p>
            {/* underline grows on hover */}
            <motion.span
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.35 }}
              className="absolute bottom-0 left-0 h-0.5 bg-pink-600"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Services List */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-10 rounded-3xl bg-white shadow-sm ring-1 ring-pink-100/70 p-6 md:p-8"
      >
        <h2 className="text-2xl font-semibold text-pink-600 mb-4 text-center">
          Our Services Include
        </h2>

        <ul className="grid sm:grid-cols-2 gap-3">
          {services.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              tabIndex="0"
              className="group relative cursor-pointer rounded-xl bg-pink-50/70 ring-1 ring-pink-200/60 px-4 py-3 text-slate-800
                         transition-all duration-300 ease-out
                         hover:bg-pink-100 hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-10px_rgba(236,72,153,0.3)]
                         active:scale-[0.98] focus-visible:bg-pink-100 focus-visible:shadow-[0_10px_20px_-10px_rgba(236,72,153,0.3)]"
            >
              <span className="absolute left-0 top-0 h-full w-0.5 bg-pink-600 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300" />
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-pink-600 align-middle" />
              <span className="align-middle">{item}</span>
            </motion.li>
          ))}
        </ul>

        {/* Note */}
        <div className="mt-6 rounded-xl bg-pink-50 ring-1 ring-pink-200/60 p-4 text-pink-900 text-sm">
          *IUI and certain procedures are offered based on clinical suitability. Please consult our team for personalized guidance.
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
            Schedule Antenatal Visit
          </a>
          <a
            href="/appointment"
            className="inline-flex items-center justify-center rounded-full px-5 py-2.5 font-semibold
                       text-pink-700 bg-white ring-1 ring-pink-200/70
                       hover:bg-pink-50 hover:-translate-y-0.5 transition-all
                       active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-pink-300/70"
          >
            Pap Smear / Wellness Check
          </a>
        </div>
      </motion.div>

      {/* Quick Appointment Bar */}
      <div className="mt-10 rounded-2xl bg-pink-600 text-white p-5 flex flex-wrap items-center justify-center gap-3">
        <FiCalendar className="h-5 w-5" />
        <span className="font-semibold">Need urgent OBGYN care?</span>
        <a
          href="/appointment"
          className="inline-flex items-center justify-center rounded-full px-4 py-2 font-semibold bg-white text-pink-700
                     hover:-translate-y-0.5 transition-all active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          Book Now
        </a>
      </div>
    </div>
  );
}
