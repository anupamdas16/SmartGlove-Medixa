// // components/Sidebar.jsx
// import { useState } from "react";
// import {
//   LayoutDashboard,
//   Search,
//   Calendar,
//   FileText,
//   Brain,
//   Bell,
//   User,
//   ChevronLeft,
// } from "lucide-react";

// export default function Sidebar({ active, setActive }) {
//   const [collapsed, setCollapsed] = useState(false);

//   const menu = [
//     { name: "Dashboard", icon: LayoutDashboard },
//     { name: "Find Doctors", icon: Search },
//     { name: "My Appointments", icon: Calendar },
//     { name: "Medical Records", icon: FileText },
//     { name: "AI Insights", icon: Brain },
//     { name: "Notifications", icon: Bell },
//     { name: "Profile", icon: User },
//   ];

//   return (
//     <div
//       className={`h-screen bg-[#020617] border-r border-white/10 flex flex-col justify-between transition-all duration-300 ${
//         collapsed ? "w-20" : "w-64"
//       }`}
//     >
//       {/* Top */}
//       <div>
//         <div className="p-4 text-white font-semibold">💙 MediVerse</div>

//         {menu.map((item, i) => {
//           const Icon = item.icon;
//           return (
//             <div
//               key={i}
//               onClick={() => setActive(item.name)}
//               className={`flex items-center gap-3 px-4 py-3 cursor-pointer text-sm ${
//                 active === item.name
//                   ? "bg-blue-500/20 text-blue-400"
//                   : "text-gray-400 hover:text-white"
//               }`}
//             >
//               <Icon size={18} />
//               {!collapsed && item.name}
//             </div>
//           );
//         })}
//       </div>

//       {/* Collapse Button */}
//       <div className="p-4">
//         <button
//           onClick={() => setCollapsed(!collapsed)}
//           className="w-full flex justify-center text-gray-400"
//         >
//           <ChevronLeft
//             className={`transition ${collapsed ? "rotate-180" : ""}`}
//           />
//         </button>
//       </div>
//     </div>
//   );
// }









// components/Sidebar.jsx
import { useState } from "react";
import {
  LayoutDashboard,
  Search,
  Calendar,
  FileText,
  Brain,
  Bell,
  User,
  ChevronLeft,
} from "lucide-react";

export default function Sidebar({ active, setActive }) {
  const [collapsed, setCollapsed] = useState(false);

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Find Doctors", icon: Search },
    { name: "My Appointments", icon: Calendar },
    { name: "Medical Records", icon: FileText },
    { name: "AI Insights", icon: Brain },
    { name: "Notifications", icon: Bell },
    { name: "Profile", icon: User },
  ];

  return (
    <div
      className="h-[97vh] m-[0.5rem]
      flex flex-col justify-between
       
      rounded-xl
      bg-white/10 backdrop-blur-2xl 
      border-2 border-white 
      shadow-[0_10px_40px_rgba(0,0,0,0.1)]
      transition-all duration-300"
    >

      {/* 🔹 TOP */}
      <div>
        {/* Logo */}
        <div className="px-[1rem] py-[1.2rem] text-blue-600 font-semibold text-[2rem]">
          MediXa
        </div>

        {/* Menu */}
        <div className="mt-[0.5rem] space-y-[0.3rem]">
          {menu.map((item, i) => {
            const Icon = item.icon;
            const isActive = active === item.name;

            return (
              <div
                key={i}
                onClick={() => setActive(item.name)}
                className={`relative mx-[0.5rem] flex items-center gap-[0.8rem] px-[2rem] py-[0.7rem] rounded-[0.8rem] cursor-pointer transition-all duration-300 group

                ${
                  isActive
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray hover:bg-white"
                }`}
              >

                {/* ✨ Active Glow */}
                {isActive && (
                  <div className="absolute inset-0 rounded-[0.8rem] 
                  bg-gradient-to-r from-blue-400/30 via-transparent to-blue-400/30 blur-[10px]"></div>
                )}

                {/* Icon */}
                <Icon
                  size={20}
                  className={`relative z-10 ${
                    isActive ? "text-white" : "text-gray-600"
                  }`}
                />

                {/* Text */}

                  <span className="relative z-10 text-[1em]">
                    {item.name}
                  </span>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}