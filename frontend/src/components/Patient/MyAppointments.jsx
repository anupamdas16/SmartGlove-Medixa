import React from "react";

const appointments = [
  { initials: "SW", name: "Dr. Sarah Wilson", specialty: "Cardiologist", date: "Apr 18, 2026", time: "10:30 AM", type: "Video Call", status: "Confirmed" },
  { initials: "MB", name: "Dr. Michael Brown", specialty: "Orthopedic", date: "Apr 25, 2026", time: "3:00 PM", type: "In-person", status: "Pending" }
];

export default function MyAppointments() {
  return (
    <div className="p-6 text-white bg-red-900">
      <h1 className="text-3xl font-semibold">My Appointments</h1>

      {/* Tabs */}
      <div className="flex gap-3 mt-4">
        <button className="bg-blue-600 px-4 py-2 rounded-xl">Upcoming</button>
        <button className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl">Past</button>
      </div>

      {/* Cards */}
      <div className="mt-6 space-y-6 bg-yellow-300">
        {appointments.map((appt, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-center">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold">
                  {appt.initials}
                </div>
                <div>
                  <h3 className="font-semibold text-3xl">{appt.name}</h3>
                  <p className="text-gray-400 text-sm">{appt.specialty}</p>
                </div>
              </div>

              <div className="text-right text-sm text-gray-400">
                <p>{appt.date} • {appt.time}</p>
                <p>{appt.type}</p>
              </div>

              <span className={`px-3 py-1 text-xs rounded-full ${appt.status === "Confirmed" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                {appt.status}
              </span>
            </div>

            <div className="flex gap-4 mt-4">
              <button className="bg-white/10 px-4 py-2 rounded-lg">Reschedule</button>
              <button className="text-red-400">Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


