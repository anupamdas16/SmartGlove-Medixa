// // components/Navbar.jsx
// import { Bell } from "lucide-react";

// export default function Navbar() {
//   return (
//     <div className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-[#020617]">
      
//       {/* Left */}
//       <h1 className="text-lg font-semibold text-white">MediVerse</h1>

//       {/* Right */}
//       <div className="flex items-center gap-4">
//         <button className="bg-blue-500 px-4 py-2 rounded-full text-sm">
//           Book Appointment
//         </button>

//         <Bell className="text-gray-400 cursor-pointer" />

//         <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center">
//           JD
//         </div>
//       </div>
//     </div>
//   );
// }





// components/Navbar.jsx
import { Bell } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex justify-center mt-[1.5vh]">
      
      <div className="w-[90vw] h-[4rem] flex items-center justify-between px-[1.5rem]
      rounded-[1.5rem]
      bg-blue-100 backdrop-blur-2xl 
      border border-white/40
      shadow-[0_10px_30px_rgba(0,0,0,0.08)]">

        {/* 🔹 Left */}
        <h1 className="text-[1.2rem] font-semibold text-blue-600">
          MediVerse
        </h1>

        {/* 🔹 Right */}
        <div className="flex items-center gap-[1rem]">

          {/* 💎 Shiny Button */}
          <button className="relative px-[1.2rem] py-[0.5rem] rounded-[1rem] 
          bg-gradient-to-br from-blue-500 to-blue-600 text-white text-[0.85rem] 
          shadow hover:scale-105 transition overflow-hidden">

            {/* Shine */}
            <div className="absolute inset-0 
            bg-gradient-to-tr from-white/40 via-transparent to-transparent"></div>

            <span className="relative z-10">Book Appointment</span>
          </button>

          {/* 🔔 Notification */}
          <div className="relative p-[0.5rem] rounded-full 
          bg-white/60 backdrop-blur-xl border border-white/40 
          shadow cursor-pointer hover:bg-white/80 transition">
            <Bell size={18} className="text-gray-600" />

            {/* 🔴 Dot */}
            <span className="absolute top-[0.2rem] right-[0.2rem] w-[0.4rem] h-[0.4rem] bg-red-500 rounded-full"></span>
          </div>

          {/* 👤 Avatar */}
          <div className="w-[2.3rem] h-[2.3rem] rounded-full 
          bg-blue-600 text-white flex items-center justify-center 
          text-[0.8rem] font-medium shadow">
            JD
          </div>

        </div>
      </div>
    </div>
  );
}