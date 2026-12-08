import {
  Calendar,
  Users,
  IndianRupee,
  Video,
  Clock,
} from "lucide-react";

export default function DoctorDashboard() {
  return (
    <div className="p-6 w-full space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Doctor Dashboard
        </h1>
        <p className="text-gray-500">
          Overview of your practice
        </p>
      </div>

      {/* TOP STATS */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { title: "Patients", value: "1,240", icon: <Users /> },
          { title: "Appointments", value: "32", icon: <Calendar /> },
          { title: "Video Calls", value: "12", icon: <Video /> },
          { title: "Income", value: "₹45K", icon: <IndianRupee /> },
        ].map((item, i) => (
          <div key={i} className="bg-white/70 p-5 rounded-2xl shadow">
            <div className="flex justify-between text-gray-500">
              {item.title}
              {item.icon}
            </div>
            <h2 className="text-xl font-semibold mt-2">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="col-span-2 space-y-6">

          {/* TODAY APPOINTMENTS */}
          <div className="bg-white/70 p-6 rounded-3xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Today’s Appointments
            </h2>

            {[
              { name: "Rahul", time: "10:30 AM", type: "Video" },
              { name: "Priya", time: "12:00 PM", type: "Offline" },
            ].map((a, i) => (
              <div key={i} className="flex justify-between py-3 border-b">
                <span>{a.name}</span>
                <span>{a.time}</span>
                <span>{a.type}</span>
              </div>
            ))}
          </div>

          {/* PATIENT QUEUE */}
          <div className="bg-white/70 p-6 rounded-3xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Patient Queue
            </h2>

            <p className="text-gray-500">
              5 patients waiting for consultation
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          {/* QUICK ACTIONS */}
          <div className="bg-white/70 p-6 rounded-3xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Quick Actions
            </h2>

            <div className="flex flex-col gap-3">
              <button className="bg-blue-500 text-white py-2 rounded-xl">
                Start Video Call
              </button>
              <button className="bg-white border py-2 rounded-xl">
                Add Prescription
              </button>
            </div>
          </div>

          {/* SCHEDULE */}
          <div className="bg-white/70 p-6 rounded-3xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Schedule
            </h2>

            <div className="flex gap-2">
              {[15, 16, 17, 18, 19].map((d) => (
                <div key={d} className="px-3 py-2 bg-blue-100 rounded-lg">
                  {d}
                </div>
              ))}
            </div>
          </div>

          {/* PERFORMANCE */}
          <div className="bg-white/70 p-6 rounded-3xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Performance
            </h2>

            <p className="text-gray-500">
              Rating: ⭐ 4.8 / 5
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}