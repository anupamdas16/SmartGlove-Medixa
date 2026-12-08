import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PageHeader, Panel } from "./CareGiverUI";

const details = [["Full name", "Sarah Carter"], ["Role", "Senior Caregiver"], ["Email address", "sarah.carter@medixa.health"], ["Phone number", "+91 98765 12345"], ["Care unit", "Ward 2 · Recovery"], ["Location", "Kolkata, West Bengal"]];

export default function CareGiverProfile() {
  return <>
    <PageHeader title="My Profile" subtitle="Your caregiver information and contact details" />
    <div className="grid items-start gap-5 xl:grid-cols-[0.75fr_1.25fr]">
      <Panel className="text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 text-3xl font-bold text-white shadow-lg">SC</div>
        <h2 className="mt-4 text-xl font-semibold text-gray-900">Sarah Carter</h2>
        <p className="mt-1 text-sm text-gray-500">Senior Caregiver</p>
        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700"><span className="h-2 w-2 rounded-full bg-emerald-500" />On duty</span>
        <div className="mt-6 grid grid-cols-2 gap-3 text-left"><div className="rounded-xl bg-blue-50 p-3"><p className="text-xs text-gray-500">Assigned patients</p><p className="mt-1 text-lg font-bold text-gray-900">24</p></div><div className="rounded-xl bg-blue-50 p-3"><p className="text-xs text-gray-500">Care team</p><p className="mt-1 text-lg font-bold text-gray-900">Ward 2</p></div></div>
      </Panel>
      <div className="space-y-5">
        <Panel title="Personal information" action={<button className="text-sm font-medium text-blue-600">Edit details</button>}>
          <div className="grid gap-4 sm:grid-cols-2">{details.map(([label, value], index) => <div key={label} className="rounded-xl bg-white/70 p-4"><p className="text-xs font-medium text-gray-500">{label}</p><p className="mt-2 break-words font-medium text-gray-800">{value}</p></div>)}</div>
        </Panel>
        <Panel title="Contact & account">
          <div className="space-y-3">{[[Mail, "Work email", "sarah.carter@medixa.health"], [Phone, "Direct contact", "+91 98765 12345"], [MapPin, "Care location", "MediXa Health Centre, Kolkata"], [ShieldCheck, "Account status", "Verified caregiver"]].map(([Icon, label, value]) => <div key={label} className="flex items-center gap-3 rounded-xl bg-white/70 p-3"><div className="rounded-lg bg-blue-100 p-2 text-blue-600"><Icon size={17} /></div><div><p className="text-xs text-gray-500">{label}</p><p className="text-sm font-medium text-gray-800">{value}</p></div></div>)}</div>
        </Panel>
      </div>
    </div>
  </>;
}
