import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { bookAppointmentApi } from "../api/appointmentApi";

const departments = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Gynecology",
  "Pediatrics",
  "General Medicine",
  "Others",
];

const timeSlots = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
];

const BookAppointment = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    patientName: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    department: "General Medicine",
    preferredDate: "",
    timeSlot: "",
    message: "",
  });
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) {
    navigate("/login");
  }

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setSuccess("");
    setLoading(true);
    try {
      const { data } = await bookAppointmentApi(form);
      if (data.success) {
        setSuccess("Appointment booked successfully. Our team will contact you.");
        setForm((f) => ({ ...f, message: "" }));
      }
    } catch (error) {
      setErr(
        error?.response?.data?.message || "Unable to book appointment"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="card card-wide">
        <h1 className="card-title">Book an Online Appointment</h1>
        <p className="card-subtitle">
          Choose your preferred date, time and department. You will receive a call
          or WhatsApp confirmation from Pavithra Speciality Hospital.
        </p>
        {err && <div className="alert-error">{err}</div>}
        {success && <div className="alert-success">{success}</div>}

        <form onSubmit={onSubmit} className="form grid-2">
          <div className="form-group">
            <label>Patient Name</label>
            <input
              name="patientName"
              value={form.patientName}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Mobile Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email ID (optional)</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
            />
          </div>
          <div className="form-group">
            <label>Department</label>
            <select
              name="department"
              value={form.department}
              onChange={onChange}
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Preferred Date</label>
            <input
              type="date"
              name="preferredDate"
              value={form.preferredDate}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Time Slot</label>
            <select
              name="timeSlot"
              value={form.timeSlot}
              onChange={onChange}
              required
            >
              <option value="">Select time slot</option>
              {timeSlots.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group form-full">
            <label>Short Note / Symptoms (optional)</label>
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              rows={3}
              placeholder="Ex: Fever, cold, headache since 2 days"
            />
          </div>

          <div className="form-actions">
            <button className="btn-primary" disabled={loading}>
              {loading ? "Booking..." : "Book Appointment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;
