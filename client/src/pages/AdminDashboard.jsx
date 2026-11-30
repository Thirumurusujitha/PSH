// src/pages/AdminDashboard.jsx
import React, { useEffect, useState, useMemo } from "react";
import {
  getAppointmentsApi,
  updateAppointmentStatusApi,
} from "../api/appointmentApi";

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [activeFilter, setActiveFilter] = useState("all"); // "all" | "today" | "pending" | "completed" | "cancelled"

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setErr("");
        const { data } = await getAppointmentsApi();
        setAppointments(data.appointments || []);
      } catch (e) {
        console.error(e);
        setErr(e?.response?.data?.message || "Failed to load appointments");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  // 🔹 Helper: format any date value to YYYY-MM-DD in India time
  const toISTYMD = (dateValue) => {
    if (!dateValue) return "";
    const d = new Date(dateValue);
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(d); // en-CA gives "YYYY-MM-DD"
  };

  // ✅ Today in IST (YYYY-MM-DD)
  const todayStr = useMemo(() => {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  }, []);

  const stats = useMemo(() => {
    const total = appointments.length;

    // ✅ use preferredDate or date, compare as IST YYYY-MM-DD
    const today = appointments.filter((a) => {
      const raw = a.preferredDate || a.date;
      if (!raw) return false;
      return toISTYMD(raw) === todayStr;
    }).length;

    const pending = appointments.filter((a) => {
      const s = (a.status || "").toLowerCase();
      return s === "pending" || s === "requested";
    }).length;

    const completed = appointments.filter((a) => {
      const s = (a.status || "").toLowerCase();
      return s === "completed";
    }).length;

    const cancelled = appointments.filter((a) => {
      const s = (a.status || "").toLowerCase();
      return s === "cancelled" || s === "canceled";
    }).length;

    return { total, today, pending, completed, cancelled };
  }, [appointments, todayStr]);

  // ✅ Change appointment status (Pending ↔ Revert / Complete / Cancel)
  const handleStatusChange = async (id, newStatus) => {
    try {
      const { data } = await updateAppointmentStatusApi(id, newStatus);

      if (data?.success) {
        setAppointments((prev) =>
          prev.map((a) =>
            a._id === id
              ? {
                  ...a,
                  status: newStatus,
                }
              : a
          )
        );
      } else {
        alert(data?.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Status update error:", error);
      alert(
        error?.response?.data?.message ||
          "Failed to update appointment status"
      );
    }
  };

  // 🔍 Filtered list based on activeFilter
  const filteredAppointments = useMemo(() => {
    if (activeFilter === "all") return appointments;

    if (activeFilter === "today") {
      return appointments.filter((a) => {
        const raw = a.preferredDate || a.date;
        if (!raw) return false;
        return toISTYMD(raw) === todayStr;
      });
    }

    if (activeFilter === "pending") {
      return appointments.filter((a) => {
        const s = (a.status || "").toLowerCase();
        return s === "pending" || s === "requested";
      });
    }

    if (activeFilter === "completed") {
      return appointments.filter(
        (a) => (a.status || "").toLowerCase() === "completed"
      );
    }

    if (activeFilter === "cancelled") {
      return appointments.filter((a) => {
        const s = (a.status || "").toLowerCase();
        return s === "cancelled" || s === "canceled";
      });
    }

    return appointments;
  }, [appointments, activeFilter, todayStr]);

  const filterLabelMap = {
    all: "All Appointments",
    today: "Today’s Appointments",
    pending: "Pending Appointments",
    completed: "Completed Appointments",
    cancelled: "Cancelled Appointments",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 px-2 sm:px-4 lg:px-6 py-4 sm:py-6">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 -left-10 h-64 w-64 rounded-full bg-pink-300/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-rose-400/40 blur-3xl" />
      </div>

      {/* ✅ Full-width main content */}
      <main className="w-full">
        {/* Page heading */}
        <header className="mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold text-pink-800">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-pink-900/70">
            Monitor appointments, status, and daily activity at a glance.
          </p>
        </header>

        {/* Appointment Overview cards */}
        <div className="mb-6">
          <div className="rounded-2xl bg-white/95 shadow-lg ring-1 ring-pink-100 p-4 sm:p-5 lg:p-6">
            <h3 className="text-sm font-semibold text-pink-900 mb-3">
              Appointment Overview
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {/* Total (All) */}
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={
                  "text-left group rounded-xl border p-3 shadow-sm hover:shadow-md transition " +
                  (activeFilter === "all"
                    ? "bg-emerald-50 border-emerald-400 ring-1 ring-emerald-200"
                    : "bg-emerald-50/40 border-emerald-100")
                }
              >
                <div className="text-[11px] font-medium text-emerald-700">
                  Total
                </div>
                <div className="mt-1 text-2xl font-bold text-emerald-700">
                  {stats.total}
                </div>
                <div className="mt-1 text-[11px] text-emerald-900/60">
                  All time appointments
                </div>
              </button>

              {/* Today */}
              <button
                type="button"
                onClick={() => setActiveFilter("today")}
                className={
                  "text-left group rounded-xl border p-3 shadow-sm hover:shadow-md transition " +
                  (activeFilter === "today"
                    ? "bg-pink-100 border-pink-300 ring-1 ring-pink-200"
                    : "bg-pink-50/80 border-pink-100")
                }
              >
                <div className="text-[11px] font-medium text-pink-600">
                  Today
                </div>
                <div className="mt-1 text-2xl font-bold text-pink-700">
                  {stats.today}
                </div>
                <div className="mt-1 text-[11px] text-pink-900/60">
                  Scheduled for today
                </div>
              </button>

              {/* Pending */}
              <button
                type="button"
                onClick={() => setActiveFilter("pending")}
                className={
                  "text-left group rounded-xl border p-3 shadow-sm hover:shadow-md transition " +
                  (activeFilter === "pending"
                    ? "bg-amber-100 border-amber-400 ring-1 ring-amber-200"
                    : "bg-amber-50/80 border-amber-100")
                }
              >
                <div className="text-[11px] font-medium text-amber-800">
                  Pending
                </div>
                <div className="mt-1 text-2xl font-bold text-amber-900">
                  {stats.pending}
                </div>
                <div className="mt-1 text-[11px] text-amber-900/70">
                  Awaiting completion
                </div>
              </button>

              {/* Completed */}
              <button
                type="button"
                onClick={() => setActiveFilter("completed")}
                className={
                  "text-left group rounded-xl border p-3 shadow-sm hover:shadow-md transition " +
                  (activeFilter === "completed"
                    ? "bg-blue-100 border-blue-400 ring-1 ring-blue-200"
                    : "bg-blue-50/80 border-blue-100")
                }
              >
                <div className="text-[11px] font-medium text-blue-800">
                  Completed
                </div>
                <div className="mt-1 text-2xl font-bold text-blue-900">
                  {stats.completed}
                </div>
                <div className="mt-1 text-[11px] text-blue-900/70">
                  Successfully finished visits
                </div>
              </button>

              {/* Cancelled */}
              <button
                type="button"
                onClick={() => setActiveFilter("cancelled")}
                className={
                  "text-left group rounded-xl border p-3 shadow-sm hover:shadow-md transition " +
                  (activeFilter === "cancelled"
                    ? "bg-rose-100 border-rose-400 ring-1 ring-rose-200"
                    : "bg-rose-50/80 border-rose-100")
                }
              >
                <div className="text-[11px] font-medium text-rose-800">
                  Cancelled
                </div>
                <div className="mt-1 text-2xl font-bold text-rose-900">
                  {stats.cancelled}
                </div>
                <div className="mt-1 text-[11px] text-rose-900/70">
                  Cancelled by admin
                </div>
              </button>
            </div>

            <p className="mt-3 text-[11px] text-pink-900/70">
              Click on any overview card to filter the appointment list below.
            </p>
          </div>
        </div>

        {/* Appointment section */}
        <section className="rounded-2xl bg-white/95 shadow-lg ring-1 ring-pink-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-pink-100 px-4 sm:px-6 py-3">
            <div>
              <h2 className="text-sm sm:text-base font-semibold text-pink-900">
                Appointment Details
              </h2>
              <p className="text-xs text-pink-900/70">
                {filterLabelMap[activeFilter]}.
              </p>
            </div>
          </div>

          {err && (
            <div className="mx-4 sm:mx-6 mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {err}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-[800px] w-full text-left text-sm">
              <thead className="bg-pink-50/90 text-pink-900 border-b border-pink-100">
                <tr className="text-xs">
                  <th className="px-4 py-2.5 font-semibold">S No</th>
                  <th className="px-4 py-2.5 font-semibold">Patient Name</th>
                  <th className="px-4 py-2.5 font-semibold">Phone</th>
                  <th className="px-4 py-2.5 font-semibold">Department</th>
                  <th className="px-4 py-2.5 font-semibold">Date &amp; Time</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-sm text-gray-500"
                    >
                      Loading appointments...
                    </td>
                  </tr>
                )}

                {!loading && filteredAppointments.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-sm text-gray-500"
                    >
                      No appointments found for this filter.
                    </td>
                  </tr>
                )}

                {!loading &&
                  filteredAppointments.map((a, idx) => {
                    const status = (a.status || "pending").toLowerCase();
                    let statusCls =
                      "bg-amber-50 text-amber-700 border-amber-200";
                    let statusLabel = a.status || "Pending";

                    if (status === "confirmed" || status === "approved") {
                      statusCls =
                        "bg-emerald-50 text-emerald-700 border-emerald-200";
                      statusLabel = "Confirmed";
                    } else if (status === "completed") {
                      statusCls = "bg-blue-50 text-blue-700 border-blue-200";
                      statusLabel = "Completed";
                    } else if (
                      status === "cancelled" ||
                      status === "canceled"
                    ) {
                      statusCls = "bg-rose-50 text-rose-700 border-rose-200";
                      statusLabel = "Cancelled";
                    }

                    const rawDate = a.preferredDate || a.date;

                    // Display date in India style (DD Mon YYYY) using IST
                    const dateStr = rawDate
                      ? new Date(rawDate).toLocaleDateString("en-IN", {
                          timeZone: "Asia/Kolkata",
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "—";

                    const timeStr =
                      a.timeSlot || a.time || a.slot || "";

                    return (
                      <tr
                        key={a._id || idx}
                        className="border-b border-pink-50/80 hover:bg-pink-50/40 transition-colors"
                      >
                        <td className="px-4 py-2.5 text-xs text-gray-600">
                          {idx + 1}
                        </td>
                        <td className="px-4 py-2.5 text-sm text-pink-950">
                          <div className="font-medium">
                            {a.patientName || "—"}
                          </div>
                          {a.patientId && (
                            <div className="text-[11px] text-gray-500">
                              ID: {a.patientId}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-sm text-gray-700">
                          {a.phone || a.mobile || "—"}
                        </td>
                        <td className="px-4 py-2.5 text-sm text-gray-700">
                          {a.department || "—"}
                        </td>
                        <td className="px-4 py-2.5 text-sm text-gray-700">
                          {dateStr}
                          {timeStr && (
                            <span className="block text-[11px] text-gray-500">
                              {timeStr}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-sm">
                          <div className="flex flex-col gap-1">
                            {/* current status pill */}
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusCls}`}
                            >
                              <span className="mr-1 h-1.5 w-1.5 rounded-full bg-current" />
                              {statusLabel}
                            </span>

                            {/* actions */}
                            {(status === "pending" ||
                              status === "requested") ? (
                              // Pending → Complete / Cancel
                              <div className="flex flex-wrap gap-1 mt-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleStatusChange(a._id, "completed")
                                  }
                                  className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                                >
                                  Complete
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleStatusChange(a._id, "cancelled")
                                  }
                                  className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              // Non-pending → Revert to pending
                              <div className="flex flex-wrap gap-1 mt-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleStatusChange(a._id, "pending")
                                  }
                                  className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                                >
                                  Revert to Pending
                                </button>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
