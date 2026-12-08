import { Bell, Search } from "lucide-react";

export const patients = [
  { id: "PT-2041", name: "Ananya Das", age: 68, status: "Needs attention", device: "SH-1048", condition: "Post-operative recovery", lastSeen: "2 min ago", blood: "O+", phone: "+91 98765 43210" },
  { id: "PT-2042", name: "Rohan Sen", age: 54, status: "Stable", device: "SH-1053", condition: "Cardiac observation", lastSeen: "Online", blood: "B+", phone: "+91 98765 43211" },
  { id: "PT-2043", name: "Meera Roy", age: 72, status: "Stable", device: "SH-1082", condition: "Mobility support", lastSeen: "5 min ago", blood: "A+", phone: "+91 98765 43212" },
  { id: "PT-2044", name: "Arjun Paul", age: 61, status: "Stable", device: "SH-1091", condition: "Diabetes care", lastSeen: "Online", blood: "AB+", phone: "+91 98765 43213" },
];

export function PageHeader({ title, subtitle, action }) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        {action}
        <button aria-label="Notifications" className="relative rounded-full border border-white/70 bg-white/70 p-2.5 text-gray-600 shadow-sm">
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">SC</div>
      </div>
    </header>
  );
}

export function Panel({ title, action, children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-white/70 bg-white/60 p-5 shadow-sm backdrop-blur-xl ${className}`}>
      {(title || action) && <div className="mb-4 flex items-center justify-between gap-3"><h2 className="font-semibold text-gray-900">{title}</h2>{action}</div>}
      {children}
    </section>
  );
}

export function Status({ children, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700",
    red: "bg-red-100 text-red-700",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

export function SearchBox({ value, onChange, placeholder = "Search patients..." }) {
  return <label className="flex min-w-[12rem] items-center gap-2 rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-gray-400 shadow-sm"><Search size={17} /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400" /></label>;
}

export function ContentFrame({ children }) {
  return <main className="min-w-0 flex-1 overflow-y-auto px-4 py-5 md:px-8 md:py-7">{children}</main>;
}
