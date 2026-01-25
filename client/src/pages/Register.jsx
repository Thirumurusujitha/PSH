// src/pages/AdminRegister.jsx
import React, { useState } from "react";
import { registerApi } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiEye, FiEyeOff } from "react-icons/fi";

const AdminRegister = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);


  const navigate = useNavigate();
  const { login } = useAuth(); // not used now, but you can remove if unused

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setSuccess("");
    setLoading(true);

    try {
      // send role: "admin" (backend can ignore or use it)
      const { data } = await registerApi({ ...form, role: "admin" });

      if (data?.success) {
        setSuccess("Admin registered successfully. Redirecting to login...");
        // ✅ go to login page after successful registration
        setTimeout(() => {
          navigate("/login");
        }, 1000); // small delay for user to see message (optional)
      } else {
        setErr(data?.message || "Registration failed");
      }
    } catch (error) {
      setErr(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 px-4 py-10">
      {/* soft background glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-16 -left-10 h-56 w-56 rounded-full bg-pink-300/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-rose-400/40 blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-pink-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
            Admin Registration
          </div>
          <h1 className="mt-3 text-2xl md:text-3xl font-extrabold text-pink-800">
            Create Admin Account
          </h1>
          <p className="mt-1 text-sm text-pink-900/70">
            Register to manage appointments.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white/95 shadow-xl ring-1 ring-pink-100 backdrop-blur-sm p-6 sm:p-7">
          {err && (
            <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {err}
            </div>
          )}

          {success && !err && (
            <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
              {success}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-pink-900/80">
                Full Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Enter admin name"
                required
                className="w-full rounded-xl border border-pink-100 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100 hover:border-pink-200"
              />
            </div>

            {/* Email ID */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-pink-900/80">
                Admin Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                placeholder="admin@example.com"
                required
                className="w-full rounded-xl border border-pink-100 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100 hover:border-pink-200"
              />
            </div>

            {/* Mobile Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-pink-900/80">
                Mobile Number
              </label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={onChange}
                placeholder="Admin mobile number"
                required
                className="w-full rounded-xl border border-pink-100 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100 hover:border-pink-200"
              />
            </div>

            {/* Password */}
<div className="space-y-1.5">
  <label className="text-xs font-semibold text-pink-900/80">
    Password (min 6 characters)
  </label>

  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      placeholder="set your password"
      value={form.password}
      onChange={onChange}
      minLength={6}
      required
      className="w-full rounded-xl border border-pink-100 bg-white px-3 py-2.5 pr-10 text-sm text-gray-800 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100 hover:border-pink-200"
    />

    {/* Eye Icon */}
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-pink-600"
    >
      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
    </button>
  </div>
</div>


            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-pink-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-300/60 hover:bg-pink-700 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-pink-500 transition-transform hover:-translate-y-0.5"
            >
              {loading ? "Creating admin account..." : "Register as Admin"}
            </button>

            {/* Login link */}
            <p className="mt-4 text-center text-xs text-gray-600">
              Already have an admin account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="font-semibold text-pink-600 hover:text-pink-700 hover:underline"
              >
                Login
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminRegister;
