export default function MedicalRecords() {
  const records = [
    { title: "Blood Test Report", doctor: "Dr. Sarah Wilson", date: "Apr 10, 2026", type: "Lab Report" },
    { title: "ECG Report", doctor: "Dr. Sarah Wilson", date: "Mar 28, 2026", type: "Cardiology" },
    { title: "X-Ray Chest", doctor: "Dr. Michael Brown", date: "Mar 15, 2026", type: "Radiology" }
  ];

  return (
    <div className="p-6 text-white">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold">Medical Records</h1>
        <button className="bg-blue-600 px-4 py-2 rounded-xl">Upload Report</button>
      </div>

      <div className="mt-6 border border-dashed border-white/10 rounded-2xl p-10 text-center text-gray-400">
        Drag & drop files here, or click to browse
      </div>

      <div className="flex gap-3 mt-6">
        {["Reports", "Prescriptions", "Visit History"].map((tab, i) => (
          <button key={i} className={`px-4 py-2 rounded-xl ${i === 0 ? "bg-blue-600" : "bg-white/5 border border-white/10"}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {records.map((r, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex justify-between">
            <div>
              <h3>{r.title}</h3>
              <p className="text-gray-400 text-sm">{r.doctor} • {r.date}</p>
            </div>
            <span className="text-gray-400 text-sm">{r.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}