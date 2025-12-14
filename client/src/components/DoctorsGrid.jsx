// src/components/DoctorsGrid.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/* ---- Motion helpers ---- */
const SPEED = 4.0;
const tr = (d, extra = {}) => ({ duration: d * SPEED, ease: "easeOut", ...extra });

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: tr(0.5) },
};

const zoomIn = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1, transition: tr(0.5) },
};

const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

/* ---- Data ---- */
const DOCTORS = [
  {
    name: "Dr. T. Pavithra",
    role: "Interventional Consultant Radiologist & Founding Director",
    qualification: "MBBS, MD (Radiodiagnosis)",
    img: "https://www.ankurahospitals.com/wp-content/uploads/2025/08/Dr.-T.-Pavithra-Tirupati.jpg",
  },
  {
    name: "Dr. A. Dinesh Reddy",
    role: "Head – Dept. of Emergency Medicine & Medical Director",
    qualification: "MBBS; MRCS(UK), FRCEM(UK), FACEE (EM-India)",
    img: "/photos/doc2.png",
  },
  {
    name: "Dr. J. Rajashekar Reddy",
    role: "Consultant General Physician & Diabetologist",
    qualification: "MBBS, MD (General Medicine)",
    img: "/photos/doc3.png",
  },
  {
    name: "Dr. Anitha Prasad",
    role: "Consultant Pulmonologist & Sleep Medicine Specialist",
    qualification: "MBBS, DNB",
    img: "/photos/doc4.webp",
  },
];

const FALLBACK = "/images/doctors/placeholder.jpg";

function DoctorsGrid() {
  return (
    <motion.section
      id="doctors-grid"
      className="bg-[#f4f3ff]"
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-purple-800">
            Our <span className="text-pink-600">Expert Doctors</span>
          </h2>
          <p className="mt-2 text-gray-600 text-sm md:text-base">
            Experienced consultants dedicated to compassionate, specialised care.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {DOCTORS.map((d, i) => (
            <motion.article
              key={i}
              variants={zoomIn}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={tr(0.45)}
              className="group flex flex-col md:flex-row items-stretch rounded-[32px]
                         bg-white shadow-md border border-pink-100/70
                         overflow-hidden relative"
            >
              {/* Image side */}
              <div
                className="w-full md:w-56 lg:w-60 bg-gray-50 flex items-center justify-center
                           px-6 py-6 md:py-8"
              >
                <div className="w-full max-w-[220px] aspect-[4/5] rounded-[28px] bg-[#f3f4f6]
                                overflow-hidden">
                  <motion.img
                    src={d.img}
                    alt={d.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK;
                    }}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={tr(0.4)}
                  />
                </div>
              </div>

              {/* Content side */}
              <div className="flex-1 px-6 sm:px-7 md:px-8 py-5 sm:py-6 md:py-7 flex flex-col justify-center relative">
                {/* subtle pink bar on right */}
                <div className="absolute inset-y-4 right-4 w-1 rounded-full bg-pink-100 group-hover:bg-pink-300 transition-colors" />

                <h3 className="text-sm sm:text-base md:text-lg font-extrabold text-gray-900 tracking-tight uppercase">
                  {d.name}
                </h3>

                <p className="mt-2 text-sm sm:text-base text-gray-700 leading-relaxed">
                  {d.role}
                </p>

                <div className="mt-3 flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                  <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-pink-500" />
                  <span>{d.qualification}</span>
                </div>

                {/* Book Appointment button */}
                <div className="mt-4">
                  <Link
                    to="/appointment"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full
                               bg-pink-600 text-white text-xs sm:text-sm font-semibold
                               shadow-md hover:bg-pink-700 hover:shadow-lg
                               focus:outline-none focus:ring-2 focus:ring-pink-300
                               transition-all duration-200"
                      onClick={() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth", // use "auto" if you don't want animation
      });
    }}
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default DoctorsGrid;
