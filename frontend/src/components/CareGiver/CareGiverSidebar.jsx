import {
  Activity,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Users,
  UserRound,
  Radio,
} from "lucide-react";

const items = [
  ["Dashboard", LayoutDashboard],
  ["My Patients", Users],
  ["Live Monitoring", Activity],
  ["Gesture History", ClipboardList],
  ["Appointments", CalendarDays],
  ["My Profile", UserRound],
];

export default function CareGiverSidebar({ active, onSelect }) {
  return (
    <aside className="m-2 flex shrink-0 flex-col rounded-2xl border border-white/70 bg-white/50 p-3 shadow-[0_10px_40px_rgba(0,0,0,0.08)] backdrop-blur-2xl md:m-3 md:h-[calc(100vh-1.5rem)] md:w-64">
      <div className="flex items-center gap-2 px-3 py-4 text-xl font-bold text-blue-600">
        <Radio size={22} /> MediXa
      </div>
      <p className="hidden px-3 pb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 md:block">
        Caregiver workspace
      </p>
      <nav className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
        {items.map(([name, Icon]) => (
          <button
            key={name}
            type="button"
            onClick={() => onSelect(name)}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition md:w-full ${
              active === name
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-white/80 hover:text-blue-700"
            }`}
          >
            <Icon size={18} />
            <span>{name}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto hidden rounded-xl bg-blue-50 p-4 text-sm text-gray-600 md:block">
        <p className="font-semibold text-blue-800">Care team</p>
        <p className="mt-1 text-xs leading-relaxed">Patient alerts and device status in one place.</p>
      </div>
    </aside>
  );
}
