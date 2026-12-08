import { CalendarDays, Clock3, MapPin, UserRound } from "lucide-react";
import { PageHeader, Panel, Status } from "./CareGiverUI";

const appointments = [
  { patient: "Ananya Das", clinician: "Dr. S. Mehta · Neurology", date: "Today, Dec 4", time: "11:30 AM", type: "Recovery review", status: "Confirmed" },
  { patient: "Rohan Sen", clinician: "Dr. A. Banerjee · Cardiology", date: "Today, Dec 4", time: "1:15 PM", type: "Vitals consultation", status: "Confirmed" },
  { patient: "Meera Roy", clinician: "Dr. P. Roy · Physiotherapy", date: "Tomorrow, Dec 5", time: "9:00 AM", type: "Mobility assessment", status: "Reminder sent" },
  { patient: "Arjun Paul", clinician: "Dr. R. Ghosh · Endocrinology", date: "Dec 8, Monday", time: "3:30 PM", type: "Routine follow-up", status: "Scheduled" },
];

export default function CareGiverAppointments() {
  return <>
    <PageHeader title="Appointments" subtitle="Upcoming consultations, care schedules, and reminders" action={<button className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow hover:bg-blue-700">Open calendar</button>} />
    <div className="mb-5 grid gap-4 sm:grid-cols-3">{[["Today", "2 consultations"], ["This week", "4 appointments"], ["Reminders", "3 sent"]].map(([label, value]) => <div key={label} className="rounded-2xl border border-white/70 bg-white/60 p-4 shadow-sm"><p className="text-sm text-gray-500">{label}</p><p className="mt-1 text-lg font-semibold text-gray-900">{value}</p></div>)}</div>
    <Panel title="Upcoming schedule">
      <div className="space-y-3">{appointments.map((appointment) => <article key={`${appointment.patient}-${appointment.date}`} className="grid gap-4 rounded-xl bg-white/70 p-4 md:grid-cols-[1fr_auto] md:items-center"><div className="flex items-start gap-3"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><CalendarDays size={20} /></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-gray-900">{appointment.patient}</h3><Status tone={appointment.status === "Confirmed" ? "green" : "blue"}>{appointment.status}</Status></div><p className="mt-1 text-sm text-gray-600">{appointment.type}</p><div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500"><span className="inline-flex items-center gap-1"><UserRound size={13} />{appointment.clinician}</span><span className="inline-flex items-center gap-1"><MapPin size={13} />Care clinic</span></div></div></div><div className="flex items-center gap-2 text-sm font-medium text-gray-700 md:justify-end"><Clock3 size={16} className="text-blue-600" />{appointment.date} · {appointment.time}</div></article>)}</div>
    </Panel>
    <Panel title="Care reminders" className="mt-5">
      <div className="grid gap-3 md:grid-cols-3">{[["Before each consultation", "Confirm patient transport and prepare the latest device summary."], ["Daily at 8:00 PM", "Review outstanding patient requests and complete care notes."], ["Every Monday", "Check SmartHand battery and connectivity for assigned patients."]].map(([title, text]) => <div key={title} className="rounded-xl bg-blue-50/80 p-4"><p className="font-medium text-gray-800">{title}</p><p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p></div>)}</div>
    </Panel>
  </>;
}
