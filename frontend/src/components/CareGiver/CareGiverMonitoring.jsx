import { Activity, Clock3, Fingerprint, HeartPulse, Radio, Thermometer, Watch, Wind } from "lucide-react";
import { PageHeader, Panel, Status, patients } from "./CareGiverUI";

const readings = [
  { label: "Heart rate", value: "76", unit: "bpm", icon: HeartPulse, note: "Within normal range", tone: "green" },
  { label: "Oxygen level", value: "98", unit: "%", icon: Wind, note: "Within normal range", tone: "green" },
  { label: "Temperature", value: "36.8", unit: "°C", icon: Thermometer, note: "Within normal range", tone: "green" },
  { label: "Movement", value: "Active", unit: "", icon: Activity, note: "Last movement 4 min ago", tone: "blue" },
];

// Demo shape for the single message currently received from the device/backend.
const currentGesture = {
  finger: "Index finger",
  message: "I need water",
  date: "Dec 4, 2026",
  time: "10:42 AM",
};

const recentGestures = [
  { finger: "Index finger", message: "I need water", date: "Dec 4, 2026", time: "10:42 AM" },
  { finger: "Thumb", message: "I need food", date: "Dec 4, 2026", time: "10:32 AM" },
  { finger: "Middle finger", message: "I need help", date: "Dec 4, 2026", time: "9:46 AM" },
  { finger: "Ring finger", message: "I need emergency assistance", date: "Dec 4, 2026", time: "9:12 AM" },
];

export default function CareGiverMonitoring({ patientId, onPatientChange }) {
  const patient = patients.find((item) => item.id === patientId);
  return <>
    <PageHeader title="Live Monitoring" subtitle="Live device connectivity and available sensor readings" />
    <Panel className="mb-5">
      <div className="flex flex-wrap items-center justify-between gap-4"><div><label htmlFor="monitor-patient" className="mb-2 block text-sm font-medium text-gray-600">Select patient</label><select id="monitor-patient" value={patientId} onChange={(event) => onPatientChange(event.target.value)} className="min-w-64 rounded-xl border border-blue-100 bg-white/80 px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-400">{patients.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.id}</option>)}</select></div><div className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3"><span className="relative flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" /></span><div><p className="text-sm font-semibold text-emerald-800">Device connected</p><p className="text-xs text-emerald-700">SmartHand · {patient.device} · Updated just now</p></div></div></div>
    </Panel>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{readings.map(({ label, value, unit, icon: Icon, note }) => <div key={label} className="rounded-2xl border border-white/70 bg-white/65 p-5 shadow-sm"><div className="flex items-center justify-between text-gray-500"><p className="text-sm">{label}</p><Icon size={19} className="text-blue-600" /></div><p className="mt-4 text-3xl font-bold text-gray-900">{value}<span className="ml-1 text-base font-medium text-gray-500">{unit}</span></p><p className="mt-2 text-xs text-gray-500">{note}</p></div>)}</div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
      <Panel title="Current patient message" action={<Status tone="green">Live message</Status>}>
        <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-center">
          <div className="flex min-h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-white p-4">
            <svg viewBox="0 0 220 250" role="img" aria-label={`Hand diagram showing ${currentGesture.finger} gesture`} className="h-56 w-52 max-w-full">
              <path d="M80 224c-12-8-20-20-25-38L35 133c-4-10 1-20 10-22 8-2 14 2 18 11l17 32V54c0-11 7-18 16-18s16 7 16 18v65-77c0-11 7-18 16-18s16 7 16 18v78-63c0-11 7-18 16-18s16 7 16 18v76-42c0-10 7-16 15-16 9 0 16 7 16 17v76c0 31-16 54-43 65l-10 4H98c-7 0-13-2-18-6Z" fill="#dbeafe" stroke="#64748b" strokeWidth="4" strokeLinejoin="round" />
              <path d="M96 153V54c0-11 7-18 16-18s16 7 16 18v99" fill="none" stroke="#2563eb" strokeWidth="9" strokeLinecap="round" />
              <path d="M111 58v31m0 14v26" stroke="#bfdbfe" strokeWidth="3" strokeLinecap="round" />
              <path d="M57 143l23 22m29 17h22m13-2h20m11-3h17" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
              <circle cx="112" cy="27" r="9" fill="#2563eb" />
              <path d="M107 27h10m-5-5v10" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-white/75 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-blue-700"><Fingerprint size={18} />{currentGesture.finger} detected</div>
            <p className="mt-4 text-sm text-gray-500">Patient message</p>
            <p className="mt-1 text-2xl font-bold leading-tight text-gray-900">“{currentGesture.message}”</p>
            <div className="mt-5 flex items-center gap-2 border-t border-blue-100 pt-4 text-sm text-gray-500">
              <Clock3 size={16} className="shrink-0 text-blue-600" />
              <span>{currentGesture.date} · {currentGesture.time}</span>
            </div>
          </div>
        </div>
      </Panel>
      <Panel title="Recent gestures" action={<span className="text-xs font-medium text-gray-500">Last 5</span>}>
        <div className="space-y-2.5">
          {recentGestures.map((gesture, index) => (
            <div key={`${gesture.date}-${gesture.time}`} className="flex items-center gap-3 rounded-xl bg-white/75 p-3">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${index === 0 ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"}`}><Activity size={16} /></div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-gray-800">{gesture.message}</p>
                <p className="mt-0.5 text-xs text-gray-500">{gesture.finger}</p>
              </div>
              <div className="shrink-0 text-right text-[10px] leading-relaxed text-gray-400 sm:text-[11px]">
                <p>{gesture.date}</p>
                <p className="inline-flex items-center justify-end gap-1"><Clock3 size={11} />{gesture.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  </>;
}
