import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

/* ------------------------- Reusable Dropdown ------------------------- */
function Dropdown({ label, items = [], align = "left" }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (
        open &&
        !btnRef.current?.contains(e.target) &&
        !menuRef.current?.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={btnRef}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-3 py-2 md:py-3 lg:py-4 text-sm md:text-base font-medium text-gray-700 hover:text-pink-600 transition-colors"
      >
        {label}
        <svg
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
          />
        </svg>
      </button>

      <div
        ref={menuRef}
        className={`absolute ${align === "right" ? "right-0" : "left-0"} z-40 mt-2 w-48 bg-white rounded-xl shadow-lg ring-1 ring-pink-100 transition-all duration-150 ease-out ${
          open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <ul className="py-2">
          {items.map((it, i) => (
            <li key={i}>
              <a
                href={it.href}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-700"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* -------------------- Small Social Icons (brand colors) -------------------- */
function SocialRow({ className = "", iconSize = 16 }) {
  const base =
    "p-1.5 rounded-full ring-1 transition hover:bg-opacity-10 inline-flex items-center justify-center";
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a
        href="https://facebook.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className={`${base} ring-[#1877F2] hover:bg-[#1877F2]/10`}
      >
        <FaFacebookF size={iconSize} className="text-[#1877F2]" />
      </a>
      <a
        href="https://instagram.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className={`${base} ring-[#E4405F] hover:bg-[#E4405F]/10`}
      >
        <FaInstagram size={iconSize} className="text-[#E4405F]" />
      </a>
      <a
        href="https://linkedin.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className={`${base} ring-[#0A66C2] hover:bg-[#0A66C2]/10`}
      >
        <FaLinkedinIn size={iconSize} className="text-[#0A66C2]" />
      </a>
      <a
        href="https://youtube.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube"
        className={`${base} ring-[#FF0000] hover:bg-[#FF0000]/10`}
      >
        <FaYoutube size={iconSize} className="text-[#FF0000]" />
      </a>
    </div>
  );
}

/* -------------------------- Mobile Drawer -------------------------- */
function MobileDrawer({ open, onClose, phone, specialities, doctors }) {
  const [acc, setAcc] = useState({ spec: false, docs: false });

  return (
    <div
      className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
        open ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`relative h-full w-80 max-w-[85vw] bg-white ring-1 ring-pink-100 transform transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-pink-100">
          <span className="text-lg font-bold text-pink-700">Menu</span>
          <button
            onClick={onClose}
            className="rounded-md p-2 text-pink-700 hover:bg-pink-50 focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Menu */}
        <nav className="px-5 py-15 space-y-4">
          <a href="/" onClick={onClose} className="block text-pink-700 font-semibold hover:text-pink-600">
            Home
          </a>

          {/* Specialities Accordion */}
          <div>
            <button
              onClick={() => setAcc((s) => ({ ...s, spec: !s.spec }))}
              className="flex w-full items-center justify-between py-2 font-semibold text-pink-700 hover:text-pink-600"
            >
              <span>Specialities</span>
              <svg className={`h-4 w-4 transition-transform ${acc.spec ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                />
              </svg>
            </button>
            <div className={`overflow-hidden transition-all ${acc.spec ? "max-h-96" : "max-h-0"}`}>
              <ul className="pl-4 text-sm">
                {specialities.map((s, i) => (
                  <li key={i}>
                    <a href={s.href} onClick={onClose} className="block py-1 text-gray-700 hover:text-pink-700">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Doctors Accordion */}
          <div>
            <button
              onClick={() => setAcc((s) => ({ ...s, docs: !s.docs }))}
              className="flex w-full items-center justify-between py-2 font-semibold text-pink-700 hover:text-pink-600"
            >
              <span>Our Doctors</span>
              <svg className={`h-4 w-4 transition-transform ${acc.docs ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                />
              </svg>
            </button>
            <div className={`overflow-hidden transition-all ${acc.docs ? "max-h-96" : "max-h-0"}`}>
              <ul className="pl-4 text-sm">
                {doctors.map((d, i) => (
                  <li key={i}>
                    <a href={d.href} onClick={onClose} className="block py-1 text-gray-700 hover:text-pink-700">
                      {d.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <a href="/facilities" onClick={onClose} className="block text-pink-700 font-semibold hover:text-pink-600">
            Facilities
          </a>
          <a href="/about" onClick={onClose} className="block text-pink-700 font-semibold hover:text-pink-600">
            About Us
          </a>

          <a
            href="#contact"
            onClick={onClose}
            className="block text-pink-700 font-semibold border border-pink-600 rounded-md text-center py-2 hover:bg-pink-50"
          >
            Contact Us
          </a>

          {/* Phone + Socials + 24x7 inside mobile drawer */}
          <div className="flex flex-col items-center gap-3 mt-4">
            <a
              href={`tel:${phone}`}
              onClick={onClose}
              className="block w-full text-pink-700 font-semibold border border-pink-600 rounded-md text-center py-2 hover:bg-pink-50"
            >
              📞 {phone}
            </a>
            {/* Socials (mobile) — a little spacing below */}
            <SocialRow className="justify-center mt-3" iconSize={16} />

            <div className="flex items-center gap-2 text-pink-700 font-semibold">
              <img src="/photos/pink-24x7.png" alt="24x7 Service" className="h-12 w-13" />
              <span>24×7 Support</span>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

/* ---------------------------- Main Header ---------------------------- */
export default function Header({
  logoSrc = "/photos/logo.jpeg",
  phone = "+91 8309539152",
  specialities = [
    { label: "Pediatrics", href: "/pediatrics" },
    { label: "Obstetrics & Gynecology", href: "/ObstetricsGynecology" },
    { label: "Radiology", href: "/radiology" },
    { label: "General Medicine", href: "/GeneralMedicine" },
    { label: "General Surgery", href: "/GeneralSurgery" },
    { label: "Pediatric Surgery", href: "/PediatricSurgery" },
    { label: "Plastic Surgery", href: "/PlasticSurgery" },
    { label: "Orthopedics", href: "/PediatricOrthopedics" },
    
    
    
  ],
  doctors = [
    { label: "Dr. A Dinesh Reddy", href: "/doctors/dinesh" },
    { label: "Dr. T Pavithra Reddy", href: "/doctors/pavithra" },
  ],
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="w-full flex items-center justify-between px-0 md:px-4 py-3 md:py-4">
          {/* Logo + Hospital Name */}
          <div className="flex items-center -ml-4">
            <img src={logoSrc} alt="Pavithra Speciality Hospital Logo" className="h-17 w-auto md:h-24 object-contain" />
          <div className="flex flex-col justify-center leading-tight -ml-3 sm:-ml-2 md:ml-0 pr-4 md:pr-8">
{/* Hospital Name Block */}
<div className="flex flex-col leading-tight items-start">
  {/* Title */}
<motion.span
  initial={{ opacity: 0, y: 14, scale: 0.95 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{
    duration: 0.85,     // ⬅ slower
    ease: "easeOut",
  }}
  className="text-[24px] sm:text-[26px] md:text-[32px] lg:text-[38px] font-extrabold text-purple-800 tracking-tight"
>
  Pavithra
</motion.span>


  {/* Subtitle */}
<motion.span
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.75,
    delay: 0.18,
    ease: "easeOut",
  }}
  className="text-lg sm:text-xl md:text-2xl lg:text-3xl
             font-extrabold text-pink-600
             whitespace-nowrap tracking-[0.03em]"
>
  Speciality Hospital
</motion.span>


</div>


</div>

          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            <a href="/" className="text-gray-700 font-semibold hover:text-pink-600">Home</a>
            <Dropdown label="Specialities" items={specialities} />
            <Dropdown label="Our Doctors" items={doctors} />
            <a href="/facilities" className="text-gray-700 font-semibold hover:text-pink-600">Facilities</a>
            <a href="/about" className="text-gray-700 font-semibold hover:text-pink-600">About Us</a>
          </nav>

          {/* Contact + 24x7 + Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* 24x7 Icon (Desktop) */}
            <div className="hidden md:flex items-center gap-2 text-pink-700 font-semibold mr-3">
              <img src="/photos/pink-24x7.png" alt="24x7 Service" className="h-12 w-13" />
            </div>

            {/* Right controls (phone + contact + socials) */}
            <div className="hidden md:flex flex-col items-end">
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-1 px-3 py-2 border border-pink-600 rounded-md text-pink-700 font-semibold hover:bg-pink-50 transition"
                >
                  📞 {phone}
                </a>
                <a
                  href="#contact"
                  className="inline-flex px-4 py-2 bg-pink-600 text-white font-semibold rounded-md hover:bg-pink-700 transition"
                >
                  Contact Us
                </a>
              </div>
              {/* Social icons small row UNDER the buttons with extra space */}
              <SocialRow className="mt-4" iconSize={16} />
            </div>

            {/* Mobile Header (hamburger) */}
            <div className="flex items-center justify-between pl-2 pr-4 py-4 lg:hidden">
              <img src="/photos/pink-24x7.png" alt="24x7 Service" className="h-12 w-13" />
              <button
                onClick={() => setDrawerOpen(!drawerOpen)}
                className="p-2 text-pink-700 rounded-md hover:bg-pink-50 transition"
              >
                {drawerOpen ? (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        phone={phone}
        specialities={specialities}
        doctors={doctors}
      />
    </>
  );
}
