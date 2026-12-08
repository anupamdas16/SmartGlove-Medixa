import { useMemo, useState } from "react";
import { Eye, HeartPulse, Radio, X } from "lucide-react";
import { PageHeader, Panel, SearchBox, Status, patients } from "./CareGiverUI";

function PatientProfileModal({ patient, onClose }) {
  if (!patient) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="patient-profile-title"
        className="w-full max-w-xl rounded-3xl border border-white/70 bg-blue-100/95 p-5 shadow-2xl backdrop-blur-2xl sm:p-7"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-600">Patient profile</p>
            <h2 id="patient-profile-title" className="mt-1 text-2xl font-bold text-gray-900">{patient.name}</h2>
            <p className="mt-1 text-sm text-gray-500">{patient.id} · {patient.age} years</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close patient profile" className="rounded-full bg-white/80 p-2 text-gray-600 shadow-sm transition hover:bg-white">
            <X size={20} />
          </button>
        </div>

        <div className="rounded-2xl border border-white/70 bg-white/65 p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-4 border-b border-blue-100 pb-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white">
              {patient.name.split(" ").map((word) => word[0]).join("")}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{patient.name}</p>
              <p className="text-sm text-gray-500">Assigned patient</p>
            </div>
            <Status tone={patient.status === "Stable" ? "green" : "amber"}>{patient.status}</Status>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Care plan", patient.condition],
              ["Blood group", patient.blood],
              ["Contact", patient.phone],
              ["Last device activity", patient.lastSeen],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white/75 p-3">
                <p className="text-xs text-gray-500">{label}</p>
                <p className="mt-1 break-words text-sm font-medium text-gray-800">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/75 p-3 text-sm text-gray-700">
            <HeartPulse size={17} className="text-blue-600" />
            <span>Health history is available in the patient record.</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CareGiverPatients({ onMonitorPatient }) {
  const [query, setQuery] = useState("");
  const [profilePatient, setProfilePatient] = useState(null);
  const filtered = useMemo(
    () => patients.filter((patient) => `${patient.name} ${patient.id} ${patient.condition}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return <>
    <PageHeader title="My Patients" subtitle="Review your assigned patients and open their care tools" />
    <Panel title="Patient list" action={<SearchBox value={query} onChange={setQuery} />}>
      <div className="space-y-3">
        {filtered.map((patient) => (
          <article key={patient.id} className="rounded-xl border border-transparent bg-white/65 p-4 transition hover:border-blue-200 hover:bg-white/85">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                  {patient.name.split(" ").map((word) => word[0]).join("")}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800">{patient.name}</p>
                  <p className="text-xs text-gray-500">{patient.id} · Age {patient.age}</p>
                </div>
              </div>
              <Status tone={patient.status === "Stable" ? "green" : "amber"}>{patient.status}</Status>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-gray-600">{patient.condition}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-gray-500"><Radio size={14} className="text-blue-600" />SmartHand {patient.device}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setProfilePatient(patient)} className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white/80 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-50">
                  <Eye size={16} /> Profile
                </button>
                <button type="button" onClick={() => onMonitorPatient(patient.id)} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700">
                  <HeartPulse size={16} /> Live Monitoring
                </button>
              </div>
            </div>
          </article>
        ))}
        {filtered.length === 0 && <p className="py-8 text-center text-sm text-gray-500">No patients match that search.</p>}
      </div>
    </Panel>
    <PatientProfileModal patient={profilePatient} onClose={() => setProfilePatient(null)} />
  </>;
}
