// src/pages/AppointmentSuccess.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AppointmentSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/appointment"); // redirect after 5 seconds
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-pink-50 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md text-center">
        <h1 className="text-2xl font-extrabold text-pink-700 mb-4">
          Appointment Submitted!
        </h1>
        <p className="text-gray-700">
          Your appointment request has been submitted. Our team will contact you shortly.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          You will be redirected to the appointment form shortly.
        </p>
      </div>
    </div>
  );
}
