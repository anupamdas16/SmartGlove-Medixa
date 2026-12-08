import { useState } from "react";
import {
  LayoutDashboard,
  Calendar,
  Users,
  FileText,
  IndianRupee,
  Brain,
  Bell,
  User,
  ChevronLeft,
  Video,
} from "lucide-react";

export default function DoctorSidebar({ active, setActive }) {
  const [collapsed, setCollapsed] = useState(false);

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Appointments", icon: Calendar },
    { name: "Patients", icon: Users },
    { name: "Video Consult", icon: Video },
    { name: "Prescriptions", icon: FileText },
    { name: "Earnings", icon: IndianRupee },
    { name: "AI Insights", icon: Brain },
    { name: "Notifications", icon: Bell },
    { name: "Profile", icon: User },
  ];

  return (
    <div className="h-[97vh] m-[0.5rem] flex flex-col justify-between rounded-xl bg-white/10 backdrop-blur-2xl border border-white shadow transition-all duration-300">

      {/* TOP */}
      <div>
        {/* Logo */}
        <div className="px-[1rem] py-[1.2rem] text-blue-600 font-semibold text-[2rem]">
          MediXa
        </div>

        {/* Menu */}
        <div className="space-y-[0.3rem]">
          {menu.map((item, i) => {
            const Icon = item.icon;
            const isActive = active === item.name;

            return (
              <div
                key={i}
                onClick={() => setActive(item.name)}
                className={`relative mx-[0.5rem] flex items-center gap-[0.8rem] px-[1.5rem] py-[0.7rem] rounded-[0.8rem] cursor-pointer transition

                ${
                  isActive
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-600 hover:bg-white/60"
                }`}
              >
                {/* Glow */}
                {isActive && (
                  <div className="absolute inset-0 rounded-[0.8rem] bg-gradient-to-r from-blue-400/30 to-transparent blur-md"></div>
                )}

                <Icon size={18} className="relative z-10" />

                <span className="relative z-10 text-sm">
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