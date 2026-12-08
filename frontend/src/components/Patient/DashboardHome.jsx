import {
  HeartPulse,
  Activity,
  Droplet,
  Weight,
  Ruler,
} from "lucide-react";
import doctorimg3 from "../../assets/doctorimg3.png"
import checkup_img from "../../assets/checkup_img.png"

const appointments = [
  {
    initials: "SW",
    name: "Dr. Sarah Wilson",
    specialty: "Cardiologist",
    date: "Apr 18, 2026",
    time: "10:30 AM",
    status: "Confirmed",
  },
  {
    initials: "MB",
    name: "Dr. Michael Brown",
    specialty: "Orthopedic",
    date: "Apr 25, 2026",
    time: "3:00 PM",
    status: "Pending",
  },
];
import { useEffect, useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", heart: 72 },
  { day: "Tue", heart: 78 },
  { day: "Wed", heart: 75 },
  { day: "Thu", heart: 82 },
  { day: "Fri", heart: 76 },
  { day: "Sat", heart: 80 },
  { day: "Sun", heart: 77 },
];

export default function DashboardHome() {


    const [score, setScore] = useState(0);
  const target = 86;

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i >= target) clearInterval(interval);
      else {
        i++;
        setScore(i);
      }
    }, 15);

    return () => clearInterval(interval);
  }, []);

  const radius = 70;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (score / 100) * circumference;









  return (
    <div className="h-[97vh] w-[80vw] overflow-y-scroll overflow-x-hidden px-[2vw] py-[3vh] bg-blue-100 space-y-5">

      {/* HEADER */}
      <div className="mb-5 mt-2">
        <h1 className="text-[2rem] font-semibold text-gray-900">
          Welcome back, John 👋
        </h1>
        <p className="text-gray-500 text-[1rem]">
          Here is your health overview for today
        </p>
      </div>

      {/* PERSONAL INFO */}
      <div className="flex justify-between mb-5 w-[77vw] bg-blue-100 gap-5">

        <div className="col-span-2 space-y-6 w-[60vw]">

          {/* HERO CARD */}
          <div className="bg-white/60 backdrop-blur-md shadow-lg p-6 flex justify-between items-center h-[30vh] border rounded-2xl">

            <div className="max-w-[65%]">
              <h2 className="text-[1.7rem] font-semibold text-gray-900">
                Have you completed your health checkup this month?
              </h2>

              <div className="flex gap-3 mt-4">
                <button className="bg-blue-600 text-white px-5 py-3 rounded-xl text-sm shadow hover:scale-105 transition">
                  Check Now
                </button>
                <button className="border border-gray-300 px-5 py-3 rounded-xl text-sm hover:bg-gray-100 transition">
                  View Report
                </button>
              </div>
            </div>

            <div className="w-[15rem] h-[15rem] rounded-xl  flex mx-auto overflow-hidden">
                    <img
                      src={checkup_img}
                      alt="Doctor"
                      className="object-cover w-full h-full"
                    />
                  </div>
          </div>

          {/* HEALTH STATS */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                label: "Heart Beat",
                value: "80 bpm",
                icon: <HeartPulse size={18} />,
              },
              {
                label: "Blood Pressure",
                value: "120/80",
                icon: <Activity size={18} />,
              },
              {
                label: "Blood Sugar",
                value: "95 mg/dl",
                icon: <Droplet size={18} />,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/70 backdrop-blur-md p-5 rounded-2xl shadow hover:shadow-xl transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-500 text-xs">{item.label}</p>
                  <div className="text-blue-600">{item.icon}</div>
                </div>

                <h2 className="text-lg font-semibold text-gray-900">
                  {item.value}
                </h2>
              </div>
            ))}
          </div>

        </div>



        {/* MY HEALTH CARD */}
        <div className="relative w-[18vw] rounded-3xl bg-gradient-to-br from-blue-300 via-white to-blue-400 shadow-xl">



  {/* 💎 Glass Card */}
  <div className="relative h-full w-full rounded-3xl bg-white/60 backdrop-blur-xl border border-white/40 p-6 flex flex-col justify-between">

    {/* 🔝 HEADER */}
    <div className="text-center h-full">
 

      {/* Avatar */}
      <div className="w-[7rem] h-[7rem] rounded-full bg-blue-500 flex mx-auto overflow-hidden">
                    <img
                      src={doctorimg3}
                      alt="Doctor"
                      className="object-cover w-full h-full"
                    />
                  </div>

      <p className="mt-2 text-[1.2rem] text-gray-900">Rajesh Saha</p>
      <p className="text-xs text-gray-700">Patient ID: #A1023</p>
    </div>

    {/* 📊 VITALS INLINE */}
    <div className="space-y-2 mt-5">

      <div className="flex justify-between items-center bg-white/70 px-4 py-2 rounded-xl shadow-sm border border-black/30">
        <div className="flex items-center gap-2 text-blue-600">
      <Weight size={16} />
        <span className="text-sm">Weight</span>
      </div>
        <span className="font-semibold text-gray-800">55 kg</span>
      </div>

      <div className="flex justify-between items-center bg-white/70 px-4 py-2 rounded-xl shadow-sm border border-black/30">
      <div className="flex items-center gap-2 text-blue-600">
      <Ruler size={16} />
        <span className="text-sm">Height</span>
      </div>
        <span className="font-semibold text-gray-800">168 cm</span>
      </div>

      <div className="flex items-center justify-between bg-white/70 px-4 py-2 rounded-xl shadow-sm border border border-black/30">
        <div className="flex items-center gap-2 text-blue-600">
          <Droplet size={16} />
          <span className="text-sm">Blood Group</span>
        </div>
        <span className="font-semibold text-gray-800">B+</span>
      </div>

    </div>


  </div>
        </div>

      </div>

      {/* MY APPOINTMENTS */}
      <div className="flex justify-between gap-7 w-[77vw] bg-blue-100 mb-5">

        {/* UPCOMING APPOINTMENT */}
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow w-[19vw]">
          

            <h2 className="text-lg font-semibold text-gray-900 mb-7">
              Upcoming Appointment
            </h2>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center">
                DR
              </div>
              <div>
                <p className="text-l font-semibold text-gray-800">
                  Dr. Rajesh Das
                </p>
                <p className="text-lg text-gray-500">Today 2pm</p>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-xl text-sm hover:scale-105 transition mt-10">
              Join Video Call
            </button>
          </div>

          {/* MY APPOINTMENTS */}
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow w-[57vw]">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              My Appointments
            </h2>

            <div className="space-y-4">
              {appointments.map((appt, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center p-4 rounded-2xl bg-white shadow-sm hover:shadow-md transition"
                >
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      {appt.initials}
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-gray-800">
                        {appt.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {appt.specialty}
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-xs text-gray-500">
                    <p>
                      {appt.date} • {appt.time}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      appt.status === "Confirmed"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {appt.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

      </div>

      {/* HEALTH CHART */}
      <div className="bg-white/60 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-lg">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Weekly Heart Activity
      </h2>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis dataKey="day" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="heart"
            strokeWidth={3}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
      </div>

      {/* HEALTH SCORE RING */}
      <div className="bg-white/60 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-lg flex flex-col items-center justify-center">

      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        AI Health Score
      </h2>

      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#e5e7eb"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        <circle
          stroke="#3b82f6"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference + " " + circumference}
          style={{ strokeDashoffset, transition: "0.3s" }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>

      <div className="absolute text-2xl font-bold text-gray-800">
        {score}%
      </div>

      <p className="text-sm text-gray-500 mt-3 text-center">
        Based on your vitals & activity
      </p>
      </div>



    </div>
  );
}

   