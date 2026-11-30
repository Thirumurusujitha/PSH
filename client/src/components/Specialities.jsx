// src/components/Specialities.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

/* Animation presets */
const imgBreath = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.05, 1],
    transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
  },
  hover: {
    scale: [1, 1.06, 1],
    transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
  },
};

const cardPop = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.45 } },
  hover: { scale: 1.02, y: -4, transition: { duration: 0.3 } },
};

// const SPECIALITIES = [
//   { label: "Pediatrics", to: "/pediatrics", img: "/photos/pediatric.jpg" },
//   { label: "Radiology", to: "/radiology", img: "/photos/radiology.webp" },
//   { label: "Pediatric Surgery", to: "/PediatricSurgery", img: "/photos/pediatric-surgery.webp" },
//   { label: "Pediatric Orthopedics", to: "/PediatricOrthopedics", img: "/photos/orthopedics.jpg" },
//   { label: "Plastic Surgery", to: "/PlasticSurgery", img: "/photos/plastic-beauty.jpg" },
//   { label: "General Medicine", to: "/GeneralMedicine", img: "/photos/general-medecine.webp" },
//   { label: "Obstetrics & Gynecology", to: "/ObstetricsGynecology", img: "/photos/obstetrician-gynecologist.webp" },
//   { label: "Obstetrics & Gynecology", to: "/ObstetricsGynecology", img: "/photos/obstetrician-gynecologist.webp" },
// ];


const SPECIALITIES = [
  { label: "Pediatrics", to: "/pediatrics", img: "/photos/pediatric.jpg" },

  {
    label: "Obstetrics and Gynecology",
    to: "/ObstetricsGynecology",
    img: "/photos/obstetrician-gynecologist.webp",
  },

  { label: "Radiology", to: "/radiology", img: "/photos/radiology.webp" },

  {
    label: "General Medicine",
    to: "/GeneralMedicine",
    img: "/photos/general-medecine.webp",
  },

  {
    label: "General Surgery",
    to: "/GeneralSurgery",
    img: "/photos/general_surgery.jpg",
  },

  {
    label: "Pediatric Surgery",
    to: "/PediatricSurgery",
    img: "/photos/pediatric-surgery.webp",
  },

  {
    label: "Plastic Surgery",
    to: "/PlasticSurgery",
    img: "/photos/plastic-beauty.jpg",
  },

  {
    label: "Orthopedics",
    to: "/PediatricOrthopedics",
    img: "/photos/orthopedics.jpg",
  },
];




const FALLBACK_IMG = "/images/specialities/placeholder.svg";

export default function Specialities() {
  return (
    <section
      id="specialities"
      className="bg-pink-50/40 border-y border-pink-100 py-4 sm:py-6"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold mb-8 sm:mb-10">
          <span className="text-purple-800">Our </span>
          <span className="text-pink-600">Specialities</span>
        </h2>

        {/* Responsive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {SPECIALITIES.map(({ label, to, img }, idx) => (
  <motion.div
    key={`${label}-${idx}`}
    variants={cardPop}
    initial="initial"
    animate="animate"
    whileHover="hover"
    className="group bg-white/95 backdrop-blur rounded-2xl sm:rounded-3xl 
           px-4 sm:px-6 py-6 sm:py-8
           min-h-[190px] sm:min-h-[230px] md:min-h-[260px]
           shadow-md hover:shadow-lg transition-all relative overflow-hidden"

  >
    {/* Hover mask */}
    <div
      className="absolute inset-0 rounded-2xl sm:rounded-3xl
                 bg-pink-200
                 group-hover:bg-pink-300
                 group-active:bg-pink-300
                 transition-colors duration-300"
    />

    <Link
      to={to}
      className="relative flex flex-col items-center justify-center 
           h-full text-center space-y-3 sm:space-y-4"
      onClick={() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth", // use "auto" if you don't want animation
        });
      }}
    >
      {/* Image wrapper */}
      <div
        className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-pink-600 rounded-2xl sm:rounded-3xl 
                   shadow-sm overflow-hidden flex items-center justify-center
                   border border-transparent group-hover:border-pink-500 transition-all"
      >
        <motion.img
          src={img}
          variants={imgBreath}
          initial="initial"
          animate="animate"
          whileHover="hover"
          alt={label}
          className="w-full h-full object-cover rounded-2xl sm:rounded-3xl"
          onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
        />
      </div>

      {/* Text – turns white on hover */}
      <span
        className="text-[13px] sm:text-sm md:text-base font-semibold
                   text-gray-900 group-hover:text-white
                   transition-colors"
      >
        {label}
      </span>
    </Link>
  </motion.div>
))}

        </div>
      </div>
    </section>
  );
}
