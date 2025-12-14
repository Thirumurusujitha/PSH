// src/components/WhyChooseUs.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaUserMd, FaMicroscope, FaClock, FaHeart } from "react-icons/fa";

/* Motion helpers */
const SPEED = 4.0;
const tr = (d, extra = {}) => ({ duration: d * SPEED, ease: "easeOut", ...extra });

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: tr(0.5) },
};
const fadeIn = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0, transition: tr(0.5) },
};
const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

const ITEMS = [
  {
    title: "Expert Care",
    desc: "Our team of highly skilled doctors and specialists provide top-tier medical services.",
    Icon: FaUserMd,
  },
  {
    title: "Advanced Technology",
    desc: "We utilize the latest medical technologies to ensure accurate diagnosis and effective treatment.",
    Icon: FaMicroscope,
  },
  {
    title: "Comprehensive Services 24/7",
    desc: "Offering a wide range of healthcare services under one roof for your convenience.",
    Icon: FaClock,
  },
  {
    title: "Patient-Centered",
    desc: "We prioritize personalized care, ensuring each patient receives compassionate and tailored treatment.",
    Icon: FaHeart,
  },
];

export default function WhyChooseUs() {
  return (
    <motion.section
      id="why-choose-us"
      className="bg-pink-50/70"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] gap-10 lg:gap-16 items-center">
          {/* LEFT: layered image block */}
          <motion.div
            variants={fadeUp}
            className="relative w-full max-w-xl mx-auto"
          >
            {/* top pink pill */}
            <motion.div
              className="hidden sm:block absolute -left-10 -top-10 h-72 w-40 rounded-[40px] bg-pink-200"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: tr(0.6) }}
            />
            {/* bottom pink pill */}
            <motion.div
              className="hidden sm:block absolute -right-8 -bottom-14 h-64 w-44 rounded-[40px] bg-pink-400"
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0, transition: tr(0.65) }}
            />

            {/* main image card */}
            <motion.div
              whileHover={{ scale: 1.03, y: -6 }}
              transition={tr(0.4)}
              className="relative z-10 rounded-[36px] overflow-hidden bg-white shadow-[0_30px_80px_rgba(236,72,153,0.35)]"
            >
              <div className="h-[260px] sm:h-[320px] md:h-[360px] w-full">
                <img
                  src="/photos/nurse_2.avif" // 👈 replace with your image
                  alt="Doctors walking in hospital corridor"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: heading + cards */}
          <motion.div variants={fadeIn} className="space-y-6 lg:space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-purple-800">
                Why <span className="text-pink-600">Choose Us?</span>
              </h2>
              <p className="mt-3 text-gray-600 text-sm sm:text-base max-w-xl">
                Pavithra Speciality Hospital pays immediate attention to your
                concerns and provides prompt, compassionate solutions with
                advanced medical care.
              </p>
            </div>

            {/* feature cards */}
            <div className="space-y-4">
              {ITEMS.map(({ title, desc, Icon }, idx) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={tr(0.35)}
                  className="group flex items-center gap-4 rounded-[32px] bg-white
                             shadow-[0_18px_40px_rgba(15,23,42,0.08)] px-4 sm:px-6 py-4 sm:py-5"
                >
                  {/* icon pill */}
                  <div className="flex-shrink-0">
                    <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-pink-50
                                    flex items-center justify-center border border-pink-100
                                    group-hover:bg-pink-100 group-hover:border-pink-200
                                    transition-colors">
                      <Icon className="text-pink-600 text-xl" />
                    </div>
                  </div>

                  {/* text */}
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-gray-600">
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
