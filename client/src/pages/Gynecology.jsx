import React from "react";

export default function Gynecology() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-pink-700 mb-6 text-center">
        Gynecology Department
      </h1>

      <p className="text-gray-700 leading-relaxed text-justify mb-6">
        At Pavithra Speciality Hospital, our Gynecology Department is dedicated
        to providing comprehensive healthcare for women at every stage of life.
        Our expert gynecologists specialize in the diagnosis, treatment, and
        prevention of various reproductive health conditions, ensuring personalized
        care with compassion and precision.
      </p>

      <h2 className="text-2xl font-semibold text-pink-600 mb-4">
        Our Services Include:
      </h2>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>Menstrual disorder management</li>
        <li>Pregnancy and prenatal care</li>
        <li>Infertility treatment and counseling</li>
        <li>Advanced laparoscopic and hysteroscopic surgeries</li>
        <li>Menopause and hormonal balance care</li>
      </ul>

      <div className="mt-8 text-center">
        <a
          href="/appointment"
          className="inline-block px-6 py-3 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transition"
        >
          Book an Appointment
        </a>
      </div>
    </div>
  );
}
