import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

/* ---------------- Animation Presets ---------------- */
const SPEED = 4.0; // 2x slower motion
const tr = (duration = 0.8, delay = 0) => ({
  duration: duration * SPEED,
  delay: delay * SPEED,
  ease: "easeOut",
});
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};
const stagger = {
  animate: { transition: { staggerChildren: 0.2 * SPEED, delayChildren: 0.1 * SPEED } },
};

export default function Footer() {
  return (
    <motion.footer
      className="bg-pink-100 border-t border-pink-100 text-gray-700"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-50px" }}
      variants={stagger}
    >
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
        variants={fadeUp}
        transition={tr(1.2)}
      >
        {/* Top Section */}
        <motion.div
          className="grid gap-10 md:grid-cols-3 lg:grid-cols-4"
          variants={stagger}
        >
          {/* Brand Info */}
          <motion.div variants={fadeUp} transition={tr(1)}>
            <div className="flex items-center gap-3 mb-4">
              <motion.img
                src="/photos/logo.jpeg"
                alt="Pavithra Speciality Hospital Logo"
                className="h-12 w-12 rounded-full object-cover"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={tr(1.5)}
              />
             <h3 className="leading-tight">
  <span className="block text-xl font-extrabold text-purple-800">
    Pavithra
  </span>
  <span className="block text-lg font-bold text-pink-700">
    Speciality Hospital
  </span>
</h3>

            </div>
            <p className="text-sm leading-relaxed text-gray-600 mb-4">
              Providing exceptional healthcare with compassion, expertise, and modern
              technology. Your health, our priority — every day, every moment.
            </p>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 text-pink-700 font-semibold hover:text-pink-800"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.53 15.53 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.1.36 2.28.55 3.5.55a1 1 0 011 1V21a1 1 0 01-1 1C10.07 22 2 13.93 2 3a1 1 0 011-1h3.5a1 1 0 011 1c0 1.22.19 2.4.55 3.5a1 1 0 01-.24 1.01l-2.2 2.2z" />
              </svg>
              +91 8309539152
            </a>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp} transition={tr(1.3)}>
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/doctors", label: "Our Doctors" },
                { to: "/facilities", label: "Facilities" },
                { to: "/contact", label: "Contact Us" },
                { to: "/login", label: "Admin" },
              ].map((l, i) => (
                <motion.li key={i} variants={fadeUp} transition={tr(0.6, i * 0.1)}>
                  <Link to={l.to} className="hover:text-pink-700">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Specialities */}
          <motion.div variants={fadeUp} transition={tr(1.4)}>
            <h4 className="text-lg font-semibold text-gray-900 mb-3">
              Our Specialities
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/pediatrics", label: "Pediatrics" },
                { to: "/gynecology", label: "Obstretics and Gynecology" },
                { to: "/radiology", label: "Radiology" },
                { to: "/GeneralMedicine", label: "General Medicine" },
                { to: "/GeneralSurgery", label: "General Surgery" },
                { to: "/PediatricSurgery", label: "Pediatric Surgery" },
                { to: "/PlasticSurgery", label: "Plastic Surgery" },
                { to: "/PediatricOrthopedics", label: "Orthopedics" },

              ].map((s, i) => (
                <motion.li key={i} variants={fadeUp} transition={tr(0.6, i * 0.1)}>
                  <Link to={s.to} className="hover:text-pink-700">
                    {s.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact / Social */}
          <motion.div variants={fadeUp} transition={tr(1.6)}>
            <h4 className="text-lg font-semibold text-gray-900 mb-3">
              Contact & Connect
            </h4>
            <p className="text-sm mb-2">
              <span className="font-medium">Address:</span>
              <br />
              19-8-209/r,Hathiramji Colony,Bairagipatteda,Tirupati,Andhra Pradesh 517501
            </p>
            <p className="text-sm mb-4">
              <span className="font-medium">Email:</span>
              <br />
              <a
                href="mailto:pavithramedic"
                className="text-pink-700 hover:text-pink-800"
              >
                pavithramedicaresolutions@gmail.com
              </a>
            </p>
            <motion.div
              className="flex items-center gap-3"
              variants={stagger}
              transition={tr(0.8)}
            >
              {[
                { Icon: FaFacebookF, href: "https://facebook.com/yourpage", color: "#1877F2", label: "Facebook" },
                { Icon: FaInstagram, href: "https://instagram.com/yourhandle", color: "#E4405F", label: "Instagram" },
                { Icon: FaTwitter, href: "https://twitter.com/yourhandle", color: "#1DA1F2", label: "Twitter" },
                { Icon: FaYoutube, href: "https://youtube.com/@yourchannel", color: "#FF0000", label: "YouTube" },
              ].map(({ Icon, href, color, label }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-2 ring-1 ring-gray-200 bg-white hover:scale-110 hover:ring-pink-300 transition-transform"
                  style={{ color }}
                  variants={fadeUp}
                  transition={tr(0.5, i * 0.15)}
                  whileHover={{ rotate: 8, scale: 1.15 }}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div className="my-8 border-t border-pink-100" variants={fadeUp} transition={tr(1)} />

        {/* Bottom Section */}
        <motion.div
          className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600 gap-2"
          variants={fadeUp}
          transition={tr(1.5)}
        >
          <p>© {new Date().getFullYear()} Pavithra Speciality Hospital</p>
          <p>
  © Designed & Developed by{" "}
  <a
    href="https://www.linkedin.com/in/thoti-rajesh-ba4269298"
    target="_blank"
    rel="noopener noreferrer"
    className="
      relative
      text-pink-700
      font-semibold
      hover:text-pink-800
      focus:text-pink-800
      active:text-pink-800

      after:content-['']
      after:absolute
      after:left-0
      after:-bottom-1
      after:h-[2px]
      after:w-0
      after:bg-pink-700
      after:transition-all
      after:duration-300
      after:ease-in-out

      hover:after:w-full
      focus:after:w-full
      active:after:w-full
    "
  >
    Rajesh Thoti
  </a>
</p>

        </motion.div>
      </motion.div>
    </motion.footer>
  );
}
