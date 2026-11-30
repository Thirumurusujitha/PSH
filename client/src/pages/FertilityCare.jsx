import React from "react";

export default function FertilityCare() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <h1 className="text-3xl md:text-4xl font-bold text-pink-700 mb-3 text-center">
        Fertility Care Department
      </h1>
      <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
        Empowering families with compassionate, evidence-based fertility care.
        Our specialists at <span className="text-pink-700 font-semibold">Pavithra Speciality Hospital</span> 
        provide comprehensive evaluations and advanced treatments to support your journey to parenthood.
      </p>

      {/* Core Services */}
      <h2 className="text-2xl md:text-3xl font-semibold text-pink-600 mb-6 text-center">
        Our Fertility Care Services
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {[
          { title: "Fertility Assessment", desc: "Comprehensive male and female fertility evaluations and diagnostics." },
          { title: "Ovulation Induction", desc: "Hormonal treatments and monitoring to support natural conception." },
          { title: "IUI (Intrauterine Insemination)", desc: "Safe and effective assisted conception technique." },
          { title: "IVF (In Vitro Fertilization)", desc: "Advanced IVF procedures with high success rates and personal care." },
          { title: "ICSI & Embryo Transfer", desc: "Cutting-edge assisted reproduction methods for complex cases." },
          { title: "Egg & Sperm Freezing", desc: "Cryopreservation services for future family planning." },
        ].map((s, i) => (
          <div
            key={i}
            className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm hover:shadow-md transition"
          >
            <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <div className="rounded-2xl bg-pink-50 border border-pink-100 p-6 md:p-8 mb-12">
        <h2 className="text-xl md:text-2xl font-semibold text-pink-700 mb-3">
          Why Choose Pavithra Fertility Care?
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
          <li>Personalized treatment plans with a patient-first approach</li>
          <li>Advanced reproductive technologies and lab facilities</li>
          <li>Experienced fertility specialists with proven success rates</li>
          <li>Holistic support — emotional, nutritional, and medical</li>
          <li>Confidential and ethical fertility care for all couples</li>
        </ul>
      </div>

      {/* Specialists */}
      <div className="mb-12">
        <h2 className="text-xl md:text-2xl font-semibold text-pink-700 mb-4">
          Meet Our Fertility Specialists
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Dr. Kavya Reddy",
              qual: "MBBS, MD (OBG), Fellowship in Reproductive Medicine",
              exp: "12+ years",
              focus: "IVF, ICSI, and recurrent pregnancy loss",
            },
            {
              name: "Dr. Arjun Nair",
              qual: "MBBS, DGO, FRM",
              exp: "9+ years",
              focus: "Male infertility and hormonal treatments",
            },
            {
              name: "Dr. Meera Shah",
              qual: "MBBS, MS (OBG), FRM",
              exp: "10+ years",
              focus: "Egg freezing, embryo care, and advanced IVF",
            },
          ].map((d, i) => (
            <div key={i} className="flex items-start gap-4 rounded-xl border border-gray-100 p-5 bg-white">
              <div className="h-12 w-12 shrink-0 rounded-full bg-pink-100 grid place-content-center text-pink-700 font-bold">
                {d.name.split(" ").slice(0,2).map(s => s[0]).join("")}
              </div>
              <div>
                <div className="font-semibold text-gray-900">{d.name}</div>
                <div className="text-sm text-gray-600">{d.qual} • {d.exp}</div>
                <div className="text-sm text-gray-700 mt-1">
                  Expertise: {d.focus}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call To Action */}
      <div className="text-center">
        <a
          href="/appointment"
          className="inline-flex items-center gap-2 px-6 py-3 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transition"
        >
          Schedule a Fertility Consultation
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M13.172 12l-4.95-4.95 1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" />
          </svg>
        </a>
        <div className="mt-3 text-sm text-gray-600">
          Need urgent guidance? Call&nbsp;
          <a href="tel:+919876543210" className="text-pink-700 hover:text-pink-800 font-semibold">
            +91 98765 43210
          </a>
        </div>
      </div>
    </div>
  );
}
