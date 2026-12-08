import React, { useState } from "react";
import { ChevronDown, Star } from "lucide-react";

export default function Testimonial() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="relative bg-blue-100 px-[5vw] py-[10vh] overflow-hidden">


      {/* 🔥 STATS */}
      <div className="flex justify-center mb-[8rem] relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[1rem] md:gap-[2rem]
        bg-white/60 backdrop-blur-2xl
        border border-white/40
        rounded-[1.5rem] px-[1rem] md:px-[2rem] py-[1rem]
        w-full max-w-full md:max-w-[70vw] text-center shadow-[0_10px_30px_rgba(0,0,0,0.4)]">

          {[
            { value: "10,000+", label: "Appointments Booked" },
            { value: "500+", label: "Verified Doctors" },
            { value: "50+", label: "Partner Hospitals" },
            { value: "99.9%", label: "Uptime Guaranteed" },
          ].map((item, i) => (
            <div key={i}>
              <h3 className="text-[1.4rem] md:text-[2rem] font-bold text-blue-600">
                {item.value}
              </h3>
              <p className="text-gray-600 text-[0.8rem] md:text-[1rem]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>



      {/* 💬 TESTIMONIALS */}
      <div className="text-center mb-[2rem] relative z-10">
        <h2 className="text-[2rem] md:text-[2.3rem] font-bold text-gray-900 tracking-tight">
          What People <span className="text-blue-600">Say</span>
        </h2>
        <p className="text-gray-600 max-w-[40rem] mx-auto">
          Real experiences from patients and healthcare professionals
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-[2rem] mb-[5rem] relative z-10">
        {[
          {
            name: "Priya Sharma",
            role: "Patient",
            text: "Having a simple way to communicate my needs and access my healthcare information makes the experience more convenient.",
            initials: "PS",
          },
          {
            name: "Dr. Rajesh Kumar",
            role: "Doctor",
            text: "Having patient information, appointments, and communication history in one place can make healthcare coordination much easier.",
            initials: "RK",
          },
          {
            name: "Anita Desai",
            role: "Hospital Admin",
            text: "A centralized platform for hospital operations and patient monitoring can help streamline our everyday workflows.",
            initials: "AD",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="relative p-[0.08rem] rounded-[1.5rem] overflow-hidden group
            bg-white/60 backdrop-blur-xl
            shadow-[0_10px_40px_rgba(0,0,0,0.08)]
            hover:shadow-[0_20px_60px_rgba(59,130,246,0.2)]
            transition-all duration-500 hover:-translate-y-2"
          >

            {/* 🌈 Border */}
            <div className="absolute inset-0 rounded-[1.5rem] p-[0.5px]
            bg-gradient-to-r from-blue-400 via-white to-blue-400
            opacity-60 group-hover:opacity-90 animate-border"></div>

            <div className="relative rounded-[1.4rem] bg-white/70 p-[1.5rem]">

              {/* ✨ Shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent pointer-events-none"></div>

              {/* ⭐ Stars */}
              <div className="flex gap-[0.2rem] text-yellow-400 mb-[1rem]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-[0.95rem] md:text-[1rem] mb-8 md:mb-20 leading-relaxed">
                "{item.text}"
              </p>

              {/* User */}
              <div className="flex items-center gap-[0.8rem] mt-[1.5rem]">
                <div className="w-[3rem] h-[3rem] rounded-full
                bg-blue-500 text-white flex items-center justify-center text-[1rem] font-medium">
                  {item.initials}
                </div>

                <div>
                  <h4 className="text-[1rem] font-semibold text-gray-900">
                    {item.name}
                  </h4>
                  <p className="text-gray-500 text-[0.8rem]">
                    {item.role}
                  </p>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* ❓ FAQ */}
      <div className="text-center mb-[2rem] mt-[7rem] relative z-10">
        <h2 className="text-[1.7rem] md:text-[2.1rem] font-bold text-gray-900">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>
        <p className="text-gray-600">
          Find answers to common questions about MediVerse
        </p>
      </div>

      <div className="w-full md:w-[70vw] mx-auto space-y-[1rem] relative z-10">
        {[
          {
            q: "What is SmartHand?",
            a: "SmartHand is an IoT-based wearable communication device that enables patients to send assistance requests and emergency alerts through finger gestures.",
          },
          {
            q: "Can MediXa manage an entire hospital?",
            a: "The platform is designed to support patient management, doctor management, appointments, caregivers, medical records, device management, and hospital operations.",
          },
          {
            q: "Can caregivers monitor patients remotely?",
            a: "Yes. Through cloud connectivity, authorized caregivers can access patient alerts and device information from different locations using an internet-connected device.",
          },
          {
            q: "Is patient information secure?",
            a: "SmartCare is designed with authentication, role-based access, and protected communication. Patient data access is restricted according to assigned permissions.",
          },
          {
            q: "Does it work on mobile devices?",
            a: "Yes. The platform is designed to provide a responsive experience across desktops, tablets, and smartphones.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="relative p-[1rem] rounded-xl overflow-hidden group
            bg-white/60 backdrop-blur-xl"
          >


            <div className="relative rounded-xl">

              {/* Question */}
              <button
                onClick={() => toggle(i)}
                className="w-full flex justify-between items-center gap-3 px-[0.5rem] md:px-[1.5rem] text-left text-[0.9rem] md:text-[1rem] text-gray-800"
              >
                {item.q}
                <ChevronDown
                  size={18}
                  className={`transition ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Answer */}
              {openIndex === i && (
                <div className="px-[1.5rem] pt-[0.5rem] text-gray-500 text-[1rem]">
                  {item.a}
                </div>
              )}

            </div>
          </div>
        ))}
      </div>

      {/* 🌊 Border Animation */}
      <style>
        {`
          @keyframes borderMove {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }

          .animate-border {
            background-size: 200% 200%;
            animation: borderMove 6s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
