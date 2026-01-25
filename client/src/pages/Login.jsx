// src/pages/AdminLogin.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { FiEye, FiEyeOff } from "react-icons/fi";


const AdminLogin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const { data } = await loginApi(form);
      if (data.success) {
        // ✅ save to context
        login(data.user, data.token);
        // 👇 change this route if your admin dashboard path is different
        navigate("/dashboard");
      }
    } catch (error) {
      setErr(error?.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 px-4 py-8">
      {/* Glow background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-20 -left-16 h-64 w-64 rounded-full bg-pink-300/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-rose-400/40 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="mb-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-pink-700 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
            Admin Portal
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.45 }}
            className="mt-3 text-2xl md:text-3xl font-extrabold text-pink-800"
          >
            Admin Login
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.45 }}
            className="mt-1 text-sm text-pink-900/70"
          >
            Sign in to manage patient appointments.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.45 }}
          className="rounded-2xl bg-white/90 shadow-xl ring-1 ring-pink-100 backdrop-blur-sm p-6 sm:p-7"
        >
          {/* error */}
          {err && (
            <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {err}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-pink-900/80">
                Email ID
              </label>
              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="admin@example.com"
                  required
                  className="w-full rounded-xl border border-pink-100 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100 group-hover:border-pink-200"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-pink-900/80">
                Password
              </label>
              <div className="relative group">
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    value={form.password}
    onChange={onChange}
    required
    className="w-full rounded-xl border border-pink-100 bg-white
               px-3 py-2.5 pr-10 text-sm text-gray-800
               outline-none transition
               focus:border-pink-400 focus:ring-2 focus:ring-pink-100
               group-hover:border-pink-200"
  />

  {/* Eye toggle */}
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2
               text-gray-400 hover:text-pink-600 transition"
    aria-label={showPassword ? "Hide password" : "Show password"}
  >
    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
  </button>
</div>

              <p className="mt-1 text-[11px] text-gray-500">
                Use the admin credentials shared by the super admin.
              </p>
            </div>

            {/* Login button */}
            <motion.button
              type="submit"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-pink-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-300/60 hover:bg-pink-700 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-pink-500"
            >
              {loading ? "Logging in..." : "Login to Admin"}
            </motion.button>

            {/* Registration link */}
            <p className="mt-4 text-center text-xs text-gray-600">
              New admin?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")} // 🔁 change if your route is different
                className="font-semibold text-pink-600 hover:text-pink-700 hover:underline"
              >
                Register here
              </button>
            </p>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
