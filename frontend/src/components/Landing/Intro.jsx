import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import doctorimg from "../../assets/doctorimg.png";
import {ArrowRight} from "lucide-react";
import axios from "axios";

export default function Intro() {
  const [currentUser, setCurrentUser] = useState(null);
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
  useEffect(() => {
    axios.get(`${API}/api/auth/me`, { withCredentials: true })
      .then(({ data }) => setCurrentUser(data.user || null))
      .catch(() => setCurrentUser(null));
  }, []);
  const dashboardPath = currentUser ? ({ patient: "/patient-page", caregiver: "/caregiver-page", doctor: "/doctor-page", hospitalAdmin: "/hospital-admin-page" }[currentUser.role] || "/") : "/auth/login/patient";
  const fallbackAvatar = currentUser?.role === "doctor" ? "/demo-avatars/doctor.jpg" : currentUser?.role === "caregiver" ? "/demo-avatars/caregiver.jpg" : currentUser?.role === "hospitalAdmin" ? "/demo-avatars/admin.jpg" : "/demo-avatars/patient.jpg";
  return (
    <div className="min-h-screen relative overflow-hidden bg-blue-100">

      {/* Navbar */}
   <nav className="flex justify-between items-center w-[90vw] mx-auto px-[0.7rem] md:px-[1rem] py-[0.7rem] mt-[1.2rem] rounded-[1.5rem] bg-white/60 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white/40 relative z-10">
        <h1 className="text-[1.2rem] md:text-[1.5rem] font-semibold text-blue-600 ml-1 md:ml-2">MediXa</h1>

        <ul className="hidden md:flex gap-[2.5rem] text-gray-600 text-[1rem]">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">Features</li>
          <li className="hover:text-blue-600 cursor-pointer">Doctors</li>
          <li className="hover:text-blue-600 cursor-pointer">Appointments</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>

        <div className="flex gap-[0.4rem] md:gap-[1rem] mr-1 md:mr-2">
          {currentUser ? <NavLink to={dashboardPath} className="flex items-center gap-2 rounded-2xl bg-white/70 px-3 py-2 text-gray-700 shadow"><img src={currentUser.profile?.profilePicture ? `${API}${currentUser.profile.profilePicture}` : fallbackAvatar} alt="Profile" className="h-8 w-8 rounded-full object-cover"/><span className="max-w-[9rem] truncate text-sm font-medium">{currentUser.name}</span><span className="text-sm text-blue-600">Dashboard</span></NavLink> : <><NavLink to="/auth/login/patient" className="px-[0.7rem] md:px-[1.2rem] py-[0.5rem] rounded-2xl bg-white/60 backdrop-blur-lg text-gray-700 text-[0.85rem] md:text-[1rem] shadow">Login</NavLink><NavLink to="/auth/register/patient" className="px-[0.7rem] md:px-[1.2rem] py-[0.5rem] rounded-xl bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 text-white text-[0.85rem] md:text-[1rem] hover:bg-blue-700 shadow">Sign Up</NavLink></>}
        </div>
      </nav>

      {/* Hero */}
      <div className="grid md:grid-cols-2 items-center gap-8 md:gap-0 px-[5vw] min-h-[90vh] py-10 md:py-0">
        
        {/* LEFT */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-[0.5rem] px-[1rem] py-[0.3rem] mb-[1.5rem] rounded-full bg-white/60 backdrop-blur-lg text-[0.7rem] text-gray-600 shadow">
            <span className="w-[0.5rem] h-[0.5rem] bg-green-500 rounded-full"></span>
            Trusted by 500+ Healthcare Providers
          </div>

          <h1 className="text-[2rem] sm:text-[3.2rem] md:text-[4rem] leading-[1.1] font-bold tracking-tight text-gray-900">
            Smart Monitoring, Every Step of the 
            <span className="text-blue-600"> Way.</span>
          </h1>

          <p className="mt-[1.5rem] text-gray-600 max-w-[30rem] text-[1rem] md:text-[1.1rem]">
            Smarter healthcare management system powered by our SmartHand device, seamlessly connecting patients, doctors, and hospitals.
          </p>

          <div className="flex flex-wrap items-center gap-[0.7rem] md:gap-[1rem] mt-[2rem]">
            <NavLink to="/patient-page">
              <button className="px-[1rem] md:px-[2rem] py-[0.8rem] md:py-[1rem] flex items-center gap-[0.5rem] md:gap-[1rem] rounded-md bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 hover:bg-blue-700 text-white text-[0.9rem] md:text-[1rem] font-medium shadow">
                Explore The Platform
                <ArrowRight/>
              </button>
            </NavLink>

            <NavLink to="/demo">
              <button className="px-[1rem] md:px-[2rem] py-[0.8rem] md:py-[1rem] rounded-md bg-white/60 backdrop-blur-lg text-gray-700 text-[0.9rem] md:text-[1rem] shadow hover:bg-white/80">
                Request a Demo
              </button>
            </NavLink>
          </div>

          {/* ✨ Stats */}
          <div className="flex flex-wrap gap-x-[1.2rem] md:gap-x-[2rem] gap-y-3 mt-[2rem] text-gray-700">
            <div>
              <h2 className="text-[1.5rem] font-bold">4.5+</h2>
              <p className="text-[0.8rem] text-gray-500">Patients Rating</p>
            </div>
            <div>
              <h2 className="text-[1.5rem] font-bold">20+</h2>
              <p className="text-[0.8rem] text-gray-500">Hospitals Served</p>
            </div>
            <div>
              <h2 className="text-[1.5rem] font-bold">15+</h2>
              <p className="text-[0.8rem] text-gray-500">Years Experience</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex justify-center h-[45vh] md:h-[90vh] w-full md:w-[50vw] relative">
          
          {/* Glow */}
          <div className="absolute w-[30rem] h-[20rem] bg-blue-400 opacity-50 rounded-full blur-[6rem]"></div>

          {/* 🧑‍⚕️ Doctor Image */}
          <img
            src={doctorimg}
            alt="Doctor"
            className="relative h-full max-w-full object-contain drop-shadow-2xl"
          />

          {/* 💎 Floating Card 1 */}
          <div className="absolute top-[10%] left-[5%] bg-white/70 backdrop-blur-xl p-[1rem] rounded-[1rem] shadow-lg animate-float">
            <p className="text-[0.8rem] text-gray-700">200+ Doctors</p>
          </div>

          {/* 💎 Floating Card 2 */}
          <div className="absolute bottom-[10%] right-[5%] bg-white/70 backdrop-blur-xl p-[1rem] rounded-[1rem] shadow-lg animate-float">
            <p className="text-[0.8rem] text-gray-700">24/7 Support</p>
          </div>
        </div>
      </div>

      {/* 🌊 Animations */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }

          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }

          .animate-float {
            animation: float 4s ease-in-out infinite;
          }

          .animate-floatSlow {
            animation: floatSlow 6s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}
