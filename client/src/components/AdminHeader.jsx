// src/components/admin/AdminHeader.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLogOut, FiUser } from "react-icons/fi";
// import { useAuth } from "../../context/AuthContext"; // ⬅️ note the path
import { useAuth } from "../context/AuthContext";

export default function AdminHeader({
  logoSrc = "/photos/logo.jpeg",
  hospitalName = "Pavithra Speciality Hospital",
  title = "Admin Control Center",
  subtitle = "Manage patient appointments, monitor activity, and oversee your hospital operations — all in one view.",
}) {
  const { user, logout } = useAuth();          // ⬅️ same as AdminDashboard
  const navigate = useNavigate();             // ⬅️ for redirect after logout

  const adminName = user?.name || user?.fullName || "Admin User";
  const adminRole = (user?.role || "admin").toString().toUpperCase();
  const initial = (adminName || "A").charAt(0).toUpperCase();

  // ✅ Logout handler moved here from AdminDashboard
  const handleLogout = () => {
    try {
      if (logout) {
        logout(); // your AuthContext should clear token/storage
      } else {
        // fallback, in case logout isn't wired yet
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    } catch (e) {
      console.error("Logout error:", e);
    }
    navigate("/login"); // ⬅️ redirect to login page
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm border-b border-pink-100">
      <div
  className="w-full px-3 sm:px-4 lg:px-6 py-4 sm:py-5 flex items-center justify-between gap-3"
  >
        {/* LEFT: Logo + Hospital name + Admin title */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {/* Logo + Hospital Name (same style as main Header) */}
          <Link to="#" className="flex items-center shrink-0">
            <img
              src={logoSrc}
              alt="Pavithra Speciality Hospital Logo"
              className="h-14 w-auto md:h-16 object-contain"
            />
            <div className="flex flex-col justify-center leading-tight -ml-3 md:ml-0">
              <span className="text-lg md:text-xl lg:text-2xl font-bold text-purple-800">
                Pavithra
              </span>
              <span className="text-sm md:text-base lg:text-lg font-bold text-pink-700 whitespace-nowrap">
                Speciality Hospital
              </span>
            </div>
          </Link>
        </div>

        {/* RIGHT: Profile + Logout */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Profile button */}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50/60 px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-medium text-pink-800 hover:bg-pink-100 hover:border-pink-300 transition"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pink-600 text-white text-xs font-semibold shadow-sm">
              {initial}
            </span>
            <span className="hidden sm:flex flex-col items-start leading-tight">
              <span className="text-[11px] font-semibold truncate max-w-[110px]">
                {adminName}
              </span>
              <span className="text-[9px] uppercase tracking-[0.16em] text-pink-600">
                {adminRole}
              </span>
            </span>
            <FiUser className="h-3.5 w-3.5 hidden sm:block text-pink-700" />
          </button>

          {/* Logout button – now uses handleLogout from above */}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full bg-pink-600 px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-[11px] font-semibold text-white shadow-md shadow-pink-500/40 hover:bg-pink-700 hover:shadow-lg transition"
          >
            <FiLogOut className="h-3.5 w-3.5" />
            <span className="hidden xs:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
