import React from "react";
import { UserCheck, CalendarPlus, BarChart3 } from "lucide-react";

export default function Works() {
  return (
    <div className="relative bg-blue-100 px-[5vw] py-[5vh] overflow-hidden">



      {/* HOW IT WORKS */}
      <div className="text-center mb-[3rem] relative z-10">
        <h2 className="text-[2rem] md:text-[2.3rem] font-bold text-gray-900 tracking-tight">
          How It <span className="text-blue-600">Works</span>
        </h2>
        <p className="text-gray-600">
          Connected Healthcare in Three Simple Steps.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-10 md:gap-4 max-w-[70rem] mx-auto mb-[2rem]">

        {/* Line */}
        <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-[3px] bg-gradient-to-r from-blue-300 via-blue-500 to-blue-300 opacity-40"></div>

        {[
          {
            icon: <UserCheck size={30} />,
            title: "Connect Your Hospital",
            desc: "Register your healthcare organization, onboard doctors and caregivers, and add patients to the platform.",
            step: "1",
          },
          {
            icon: <CalendarPlus size={30} />,
            title: "Integrate SmartHand",
            desc: "Assign SmartHand devices to patients and connect them to the cloud-based monitoring platform.",
            step: "2",
          },
          {
            icon: <BarChart3 size={30} />,
            title: "Monitor, Manage & Respond",
            desc: "Manage appointments, access patient records, receive emergency alerts, and monitor patient activity from anywhere.",
            step: "3",
          },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center text-center relative z-10">

            {/* 💎 Glass Icon Circle */}
            <div className="relative group">
              <div className="w-[7rem] h-[5rem] rounded-full 
              bg-white/60 backdrop-blur-2xl 
              border border-white/40
              shadow-[0_10px_30px_rgba(0,0,0,0.4)]
              flex items-center justify-center text-blue-600
              group-hover:scale-110 transition duration-300">

                {item.icon}
              </div>

              {/* ✨ Shine */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/50 via-transparent to-transparent pointer-events-none"></div>

              {/* 🔵 Step Number */}
              <div className="absolute -top-[0.4rem] -right-[0.4rem] w-[2rem] h-[1.7rem] 
              rounded-full bg-blue-600 text-white text-[0.7rem] 
              flex items-center justify-center shadow">
                {item.step}
              </div>
            </div>

            {/* Text */}
            <h3 className="mt-[1rem] md:mt-[1.5rem] text-[1.25rem] md:text-[1.5rem] font-semibold text-gray-900">
              {item.title}
            </h3>

            <p className="text-gray-600 text-[0.9rem] max-w-[16rem] leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>


      {/* 🌊 Animation */}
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
