import { AlertTriangle, CalendarClock, Radio, Users, Clock3 } from "lucide-react";
import { PageHeader, Panel, Status, patients } from "./CareGiverUI";

const alerts = [
  { patient: "Ananya Das", message: "Assistance requested · Gesture: Help", time: "10:42 AM", tone: "red" },
  { patient: "Rohan Sen", message: "Heart rate returned to normal", time: "10:18 AM", tone: "green" },
  { patient: "Meera Roy", message: "Device reconnected", time: "9:56 AM", tone: "blue" },
];

export default function CareGiverDashboard() {
  const metrics = [
    ["Assigned patients", "24", Users, "4 need follow-up", "blue"],
    ["Active emergencies", "02", AlertTriangle, "1 requires review", "red"],
    ["Online devices", "21 / 24", Radio, "3 devices offline", "green"],
    ["Upcoming tasks", "06", CalendarClock, "Next task at 11:30 AM", "amber"],
  ];
  return <>
    <PageHeader title="Caregiver Dashboard" subtitle="Your patient care overview for today" />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(([label, value, Icon, note, tone]) => <div key={label} className="rounded-2xl border border-white/70 bg-white/65 p-5 shadow-sm backdrop-blur-xl">
        <div className="flex items-center justify-between"><span className="text-sm text-gray-500">{label}</span><span className={`rounded-xl p-2 ${tone === "red" ? "bg-red-100 text-red-600" : tone === "green" ? "bg-emerald-100 text-emerald-600" : tone === "amber" ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600"}`}><Icon size={19} /></span></div>
        <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p><p className="mt-1 text-xs text-gray-500">{note}</p>
      </div>)}
    </div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
      <Panel title="Recent alerts" action={<button className="text-sm font-medium text-blue-600">View history</button>}>
        <div className="space-y-3">{alerts.map((alert) => <div key={alert.patient} className="flex items-center justify-between gap-3 rounded-xl bg-white/70 p-3">
          <div className="flex min-w-0 items-start gap-3"><span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${alert.tone === "red" ? "bg-red-500" : alert.tone === "green" ? "bg-emerald-500" : "bg-blue-500"}`} /><div className="min-w-0"><p className="font-medium text-gray-800">{alert.patient}</p><p className="truncate text-sm text-gray-500">{alert.message}</p></div></div><span className="shrink-0 text-xs text-gray-400">{alert.time}</span>
        </div>)}</div>
      </Panel>
      <Panel title="Upcoming tasks">
        <div className="space-y-4">{[["11:30 AM", "Check in with Ananya Das", "High priority"], ["12:15 PM", "Review Rohan Sen's readings", "Monitoring"], ["2:00 PM", "Prepare for Dr. Mehta's rounds", "Appointment"]].map(([time, task, type]) => <div key={task} className="flex gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><Clock3 size={18} /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap justify-between gap-2"><p className="font-medium text-gray-800">{task}</p><span className="text-xs text-gray-500">{time}</span></div><p className="mt-1 text-xs text-gray-500">{type}</p></div></div>)}</div>
      </Panel>
    </div>
    <Panel title="Patients needing attention" className="mt-5" action={<span className="text-sm text-gray-500">{patients.filter((patient) => patient.status !== "Stable").length} flagged</span>}>
      <div className="grid gap-3 md:grid-cols-2">{patients.slice(0, 2).map((patient) => <div key={patient.id} className="flex items-center justify-between gap-3 rounded-xl bg-white/70 p-4"><div><p className="font-semibold text-gray-800">{patient.name}</p><p className="mt-1 text-sm text-gray-500">{patient.condition} · Device {patient.device}</p></div><Status tone={patient.status === "Stable" ? "green" : "amber"}>{patient.status}</Status></div>)}</div>
    </Panel>
  </>;
}
