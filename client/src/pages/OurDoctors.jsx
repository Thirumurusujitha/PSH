import React from "react";
import { Link } from "react-router-dom";

export default function OurDoctors() {
  const doctors = [
    {
      name: "Dr. T Pavithra Reddy",
      specialization: "Obstetrics & Gynecology",
      description:
        "Dr. Pavithra Reddy specializes in high-risk pregnancies, advanced gynecological surgeries, and women's wellness care. She ensures personalized treatment plans for each patient with compassion and precision.",
      img: "/photos/Pavithra.jpeg",
      link: "/doctors/pavithra",
    },
    {
      name: "Dr. A Dinesh Reddy",
      specialization: "Pediatrics & Neonatology",
      description:
        "Dr. Dinesh Reddy brings extensive experience in child health, preventive care, and neonatal medicine. He focuses on holistic development and ensures the best for your little ones.",
      img: "/photos/Dinesh _doctor.jpeg",
      link: "/doctors/dinesh",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-pink-700 mb-10 text-center">
        Meet Our Doctors
      </h1>

      <div className="grid sm:grid-cols-2 gap-8">
        {doctors.map((doc, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md border border-pink-100 hover:shadow-lg transition"
          >
            {/* Smaller, centered image */}
<div className="w-full flex justify-center pt-4">
  <img
    src={doc.img}
    alt={doc.name}
    className="
      w-32 h-40
      sm:w-36 sm:h-44
      md:w-40 md:h-48
      object-cover
      rounded-2xl
    "
  />
</div>


            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                {doc.name}
              </h2>
              <p className="text-pink-600 font-medium mb-2">
                {doc.specialization}
              </p>
              <p className="text-gray-700 mb-4">{doc.description}</p>
              <Link
                to={doc.link}
                className="inline-block bg-pink-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-pink-700"
              >
                View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
