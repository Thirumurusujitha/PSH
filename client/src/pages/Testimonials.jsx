// src/components/Testimonials.jsx
import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Dr. Priya Reddy",
    role: "Cardiologist",
    feedback:
      "The hospital’s team was incredibly caring and professional. I felt supported every step of the way.",
    image: "/photos/testimonial1.jpg",
  },
  {
    name: "Ravi Kumar",
    role: "Patient",
    feedback:
      "Excellent service and treatment! The facilities are top-notch, and the staff is always attentive.",
    image: "/photos/testimonial2.jpg",
  },
  {
    name: "Suma Lakshmi",
    role: "Visitor",
    feedback:
      "Very clean and well-maintained hospital. I highly recommend it for quality medical care.",
    image: "/photos/testimonial3.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-pink-50 py-16" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-700 mb-10">
          What Our Patients Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
            >
              <FaQuoteLeft className="text-pink-400 text-3xl mx-auto mb-4" />
              <p className="text-gray-600 italic mb-6">"{t.feedback}"</p>
              <img
                src={t.image}
                alt={t.name}
                className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
              />
              <h3 className="font-semibold text-pink-700">{t.name}</h3>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
