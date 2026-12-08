import { useMemo, useState } from "react";
import { ClipboardList, Hand, MessageSquareText } from "lucide-react";
import { PageHeader, Panel, SearchBox, Status, patients } from "./CareGiverUI";

const gestures = [
  { patient: "Ananya Das", id: "PT-2041", gesture: "Help", message: "I need assistance", time: "Today · 10:42 AM", urgency: "Emergency" },
  { patient: "Rohan Sen", id: "PT-2042", gesture: "Water", message: "Please bring me water", time: "Today · 10:14 AM", urgency: "Routine" },
  { patient: "Meera Roy", id: "PT-2043", gesture: "Call caregiver", message: "Please come to my room", time: "Today · 9:38 AM", urgency: "Routine" },
  { patient: "Ananya Das", id: "PT-2041", gesture: "Pain", message: "I am feeling discomfort", time: "Yesterday · 8:16 PM", urgency: "Priority" },
  { patient: "Arjun Paul", id: "PT-2044", gesture: "Help", message: "I need assistance", time: "Yesterday · 6:50 PM", urgency: "Emergency" },
  { patient: "Rohan Sen", id: "PT-2042", gesture: "Bathroom", message: "I need to use the bathroom", time: "Yesterday · 5:25 PM", urgency: "Routine" },
];

export default function CareGiverGestureHistory() {
  const [query, setQuery] = useState("");
  const [patientFilter, setPatientFilter] = useState("All patients");
  const visible = useMemo(() => gestures.filter((item) => (patientFilter === "All patients" || item.patient === patientFilter) && `${item.patient} ${item.gesture} ${item.message}`.toLowerCase().includes(query.toLowerCase())), [patientFilter, query]);
  return <>
    <PageHeader title="Gesture History" subtitle="Review patient gestures, messages, and timestamps" />
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/60 p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-3"><select value={patientFilter} onChange={(event) => setPatientFilter(event.target.value)} className="rounded-xl border border-blue-100 bg-white/80 px-3 py-2 text-sm text-gray-700 outline-none"><option>All patients</option>{patients.map((patient) => <option key={patient.id}>{patient.name}</option>)}</select><SearchBox value={query} onChange={setQuery} placeholder="Search gestures or messages..." /></div>
      <span className="text-sm text-gray-500">{visible.length} gesture records</span>
    </div>
    <Panel title="All gestures">
      <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[700px] text-left text-sm"><thead><tr className="border-b border-blue-100 text-xs uppercase tracking-wide text-gray-500"><th className="pb-3 font-medium">Patient</th><th className="pb-3 font-medium">Gesture</th><th className="pb-3 font-medium">Message</th><th className="pb-3 font-medium">Timestamp</th><th className="pb-3 font-medium">Priority</th></tr></thead><tbody>{visible.map((item) => <tr key={`${item.id}-${item.time}`} className="border-b border-blue-50 last:border-0"><td className="py-4"><p className="font-medium text-gray-800">{item.patient}</p><p className="text-xs text-gray-500">{item.id}</p></td><td className="py-4"><span className="inline-flex items-center gap-2 font-medium text-blue-700"><Hand size={16} />{item.gesture}</span></td><td className="py-4 text-gray-600">{item.message}</td><td className="py-4 text-gray-500">{item.time}</td><td className="py-4"><Status tone={item.urgency === "Emergency" ? "red" : item.urgency === "Priority" ? "amber" : "green"}>{item.urgency}</Status></td></tr>)}</tbody></table></div>
      <div className="space-y-3 md:hidden">{visible.map((item) => <article key={`${item.id}-${item.time}`} className="rounded-xl bg-white/70 p-4"><div className="flex items-start justify-between gap-3"><div><p className="font-semibold text-gray-800">{item.patient}</p><p className="text-xs text-gray-500">{item.id} · {item.time}</p></div><Status tone={item.urgency === "Emergency" ? "red" : item.urgency === "Priority" ? "amber" : "green"}>{item.urgency}</Status></div><div className="mt-3 flex items-center gap-2 font-medium text-blue-700"><Hand size={16} />{item.gesture}</div><p className="mt-1 flex items-center gap-2 text-sm text-gray-600"><MessageSquareText size={15} />{item.message}</p></article>)}</div>
      {visible.length === 0 && <div className="py-10 text-center text-sm text-gray-500"><ClipboardList className="mx-auto mb-2 text-gray-400" />No gesture records found.</div>}
    </Panel>
  </>;
}
