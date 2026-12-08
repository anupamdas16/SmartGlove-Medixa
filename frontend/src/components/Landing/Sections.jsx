import React from "react";
import { NavLink } from "react-router";
import {
  User, Stethoscope, Building2, FlaskConical,
  Calendar, FileText, Scan, LayoutDashboard, Shield, Bell, ArrowRightFromLine
} from "lucide-react";
import doctorimg2 from "../../assets/doctorimg2.png";

export default function Sections() {
  return (
    <div className="relative bg-blue-100 px-[5vw] py-[12vh] overflow-hidden">

      {/* 🌈 Background Shades */}
      <div className="absolute top-[-10vh] left-[-10vw] w-[30rem] h-[30rem] bg-white/60 rounded-full blur-[10rem]"></div>
      <div className="absolute bottom-[-10vh] right-[-10vw] w-[30rem] h-[30rem] bg-blue-300/40 rounded-full blur-[10rem]"></div>

      {/* 🔥 SECTION TITLE */}
      <div className="text-center mb-[2rem] relative z-10">
        <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-gray-900 ">
          Who are <span className="text-blue-600">you?</span>
        </h2>
        <p className="text-gray-600 text-[1rem] md:text-[1.2rem]">
          One Platform. Every Healthcare Professional.
        </p>
      </div>

      {/* 🧑‍⚕️ ROLE CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[1rem] md:gap-[2rem] mb-[4rem] md:mb-[8rem] relative z-10">
        {[
          {
            icon: <User size={30} />,
            title: "Patient",
            desc: "Book appointments & medical records. Stay connected via SmartHand.",
          },
          {
            icon: <Stethoscope size={30} />,
            title: "Doctor",
            desc: "Manage appointments, write prescriptions, and track real-time patient insights.",
          },
          {
            icon: <FlaskConical size={30} />,
            title: "Caregiver",
            desc: "Monitor assigned patients, get instant alerts, and respond to assistance requests.",
          },
          {
            icon: <Building2 size={30} />,
            title: "Hospital Admin",
            desc: "Oversee hospital operations, staff, departments, IoT devices, and analytics.",
          },
        ].map((item, i) => (
          <NavLink
            key={i}
            to={`/auth/register/${["patient","doctor","caregiver","hospitalAdmin"][i]}`}
            className="relative block p-[0.2rem] rounded-[1.5rem] overflow-hidden group no-underline
            bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 backdrop-blur-2xl
            shadow-[0_10px_40px_rgba(0,0,0,0.08)]
            hover:shadow-[0_20px_60px_rgba(59,130,246,0.25)]
            transition-all duration-500 hover:-translate-y-2"
          >

            {/* 💎 Inner Glass */}
            <div className="relative items-center rounded-[1.4rem] backdrop-blur-2xl p-[0.5rem]">


              {/* Icon */}
              <div className="flex justify-center">
              <div className="h-[3.5rem] w-[4rem] rounded-xl
              bg-white
              flex items-center justify-center text-blue-600 mb-[1rem] shadow-md">
                {item.icon}
              </div>

             </div>

              <div className="bg-white rounded-xl backdrop-blur-2xl p-[1rem]">


              <h3 className="text-center font-semibold text-gray-900 tracking-tight ">
                {item.title}
              </h3>

              <p className="text-gray-600 text-[1rem] text-center">
                {item.desc}
              </p>

              </div>

            </div>
          </NavLink>
        ))}
      </div>

      {/* ⚡ FEATURES TITLE */}
      <div className="text-center mb-[3rem] relative z-10">
        <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-gray-900 tracking-tight">
          Powerful <span className="text-blue-600">Features</span>
        </h2>
        <p className="text-gray-600 max-w-[40rem] mx-auto text-[1rem] md:text-[1.2rem]">
          Everything Healthcare Needs. One Intelligent Platform.
        </p>
      </div>



    {/* 🚀 FEATURES SECTION */}
    <div className="grid md:grid-cols-2 items-center mt-1">

     {/* 🔹 Left SIDE (IMAGE + SHAPE) */}
    <div className="relative flex justify-center items-center min-h-[18rem] md:min-h-0 bg-blue-600 rounded-xl md:rounded-tl-xl md:rounded-tr-none md:rounded-br-none md:rounded-bl-xl">


    {/* 💎 Glass Overlay Shape */}
    <div className="absolute w-[18rem] h-[18rem] md:w-[30rem] md:h-[30rem]
    bg-white/20 backdrop-blur-2xl
    rounded-[3rem] border border-white/30"></div>

    {/* 🧑‍⚕️ Doctor Image */}
    <img
      src={doctorimg2}
      alt="Doctor"
      className="relative z-10 w-full max-w-[24rem] md:max-w-none md:w-[40rem] object-contain drop-shadow-2xl"
    />

  </div>

  {/* 🔹 Right SIDE (FEATURES) */}
  <div className="grid sm:grid-cols-2 gap-[1rem] md:gap-[1.5rem] p-[1rem] md:p-[2rem] rounded-xl bg-blue-600">

    {[
      {
        icon: <Calendar size={18} />,
        title: "SmartHand IoT Monitoring",
        desc: "Schedule appointments quickly across departments",
      },
      {
        icon: <FileText size={18} />,
        title: "Complete Hospital Management",
        desc: "Access your medical history anytime securely",
      },
      {
        icon: <Scan size={18} />,
        title: "Real-Time Emergency Alerts",
        desc: "Automatic extraction using OCR technology",
      },
      {
        icon: <LayoutDashboard size={18} />,
        title: "Smart Appointment Management",
        desc: "Custom dashboards for every user type",
      },
      {
        icon: <Shield size={18} />,
        title: "Caregiver & Patient Management",
        desc: "End-to-end encrypted health records",
      },
      {
        icon: <Bell size={18} />,
        title: "Digital Health Records & analytics",
        desc: "Never miss appointments or reports",
      },
    ].map((feature, i) => (
      <div
        key={i}
        className="relative p-[0.08rem] rounded-[1.2rem] overflow-hidden group
        bg-white/60 backdrop-blur-xl
        shadow-[0_8px_30px_rgba(0,0,0,0.06)]
        hover:shadow-[0_15px_40px_rgba(59,130,246,0.15)]
        transition-all duration-500 hover:-translate-y-1"
      >

        {/* ✨ Thin Border */}
        <div className="absolute inset-0 rounded-[1.2rem] p-[0.5px]
        bg-gradient-to-r from-blue-400 via-white to-blue-400
        opacity-60 group-hover:opacity-90 animate-border"></div>

        <div className="relative flex gap-[1rem] rounded-[1.1rem] bg-white/70 p-[1.2rem]">

          {/* Shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent pointer-events-none"></div>

          <div className="w-[2.2rem] h-[2.2rem] rounded-[0.6rem]
          bg-blue-500/20 flex items-center justify-center text-blue-600 shrink-0">
            {feature.icon}
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              {feature.title}
            </h3>

            <p className="text-gray-600 text-[0.85rem] mt-[0.3rem] leading-relaxed">
              {feature.desc}
            </p>
          </div>

        </div>
      </div>
    ))}

  </div>

</div>

      {/* ✨ Border Animation */}
      <style>
        {`
          @keyframes borderMove {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }

          .animate-border {
            background-size: 200% 200%;
            animation: borderMove 4s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
