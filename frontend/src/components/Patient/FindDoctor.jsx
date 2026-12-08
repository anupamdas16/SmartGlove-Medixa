import React, { useEffect, useState } from "react";
import axiosClient from '../../utils/axiosClient';
import { FaCircle, FaUser } from "react-icons/fa";
import { MdVideoCall } from "react-icons/md";


export default function FindDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // 🔥 Fetch doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axiosClient.get("/patient/getAllDoctors");
        setDoctors(res.data);
        setFilteredDoctors(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchDoctors();
  }, []);

  // 🔍 FILTER + SEARCH LOGIC
  useEffect(() => {
    let temp = doctors;

    // Category filter
    if (category !== "All") {
      temp = temp.filter(
        (doc) =>
          doc.specialization?.toLowerCase() === category.toLowerCase()
      );
    }

    // Search filter
    if (search) {
      temp = temp.filter(
        (doc) =>
          doc.name.toLowerCase().includes(search.toLowerCase()) ||
          doc.specialization.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredDoctors(temp);
  }, [search, category, doctors]);

  const categories = [
    "All",
    "Cardiologist",
    "Dermatologist",
    "Neurologist",
    "Orthopedic",
    "Dentist",
    "General",
  ];

  return (
    <div className="overflow-scroll h-[97vh] bg-blue-100 w-[80vw]">

      <div className="fixed z-20 bg-blue-100 w-full px-10  py-4 border-2">

      {/* HEADER */}
      <div className="relative z-10">
        <h1 className="text-[1.7rem] font-bold text-gray-900">Find Doctors</h1>
        <p className="text-gray-600">
          Search and book appointments with top specialists
        </p>
      </div>

      {/* 🔍 SEARCH */}
      <div className="flex gap-[1rem] mt-[0.5rem] w-[50vw]">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-white/60 backdrop-blur-xl border border-white/40 
          rounded-[1rem] px-[1rem] py-[0.8rem] text-gray-800 outline-none shadow"
          placeholder="Search by name or specialty..."
        />
      </div>

      {/* 🏷️ CATEGORIES */}
      <div className="flex gap-[0.8rem] mt-[1rem] flex-wrap relative z-10">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setCategory(cat)}
            className={`px-[1rem] py-[0.5rem] rounded-[0.8rem] text-[0.85rem] transition
            ${category === cat
              ? "bg-blue-600 text-white shadow"
              : "bg-white/60 backdrop-blur-xl border border-white/40 text-gray-700 hover:bg-white/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      </div>

      {/* 👨‍⚕️ DOCTOR CARDS */}
      <div className="grid grid-cols-3 gap-[1rem] mt-[27vh] mx-5 relative z-10">
        {filteredDoctors.map((doc, i) => {

          return (
            <div
              key={doc._id}
              className="relative p-[0.05rem] rounded-[1.5rem] overflow-hidden group w-[25vw]
              bg-white/60 backdrop-blur-xl 
              shadow-[0_10px_10px_rgba(0,0,0,0.2)]
              hover:shadow-[0_20px_60px_rgba(59,130,246,0.2)]
              transition-all duration-500 hover:-translate-y-2"
            >

              {/* 🌈 Border */}
              <div className="absolute inset-0 rounded-[1.5rem] p-[0.5px] 
              bg-gradient-to-r from-blue-400 via-white to-blue-400 
              opacity-60 group-hover:opacity-90 animate-border w-[25vw] h-[30vh]"></div>

              <div className="relative rounded-[1.4rem] bg-white/70 p-[1rem] w-[25vw]">

                {/* TOP */}
                <div className="flex gap-[1rem]">
                  <div className="w-[7rem] h-[8rem] bg-blue-500 rounded-md flex justify-center overflow-hidden">
                    <img
                      src={doc.profileImage || "https://via.placeholder.com/150"}
                      alt="Doctor"
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div className="flex-col space-y-8">
                    <div>
                    <h3 className="font-semibold text-gray-900 text-[1.2rem]">
                      {doc.name}
                    </h3>

                    <p className="text-gray-600 text-[0.9rem] pb-2">
                      {doc.specialization}
                    </p>
                    </div>


                    <div>
                    <p className="text-[0.9rem] text-yellow-800">
                      {doc.experienceYears} yrs experience
                    </p>

                    <p className="text-gray-700 text-[0.8rem]">
                      {(() => {
                        const cities = doc.clinics.map((clinic, idx) => clinic.city);
                        return [...new Set(cities)].join(", ");
                      })()}
                    </p>
                    </div>
                  </div>
                </div>


                <div className="flex justify-between items-center mt-[1.2rem]">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-[0.9rem] flex items-center gap-[0.5rem]">
                      <MdVideoCall className="text-blue-500 text-[1.2rem]"/> ₹{doc.fees.online} <FaUser className="text-blue-500"/> ₹{doc.fees.offline} 
                    </h3>

                    <p className="text-gray-600 text-[0.9rem] pb-2 gap-[0.5rem] flex items-center">
                      {doc.rating.average} <FaCircle className="inline text-[0.5rem] text-yellow-500" /> {doc.rating.totalReviews} reviews
                    </p>
                    </div>

                  <button
                    className="px-[1.2rem] py-[0.6rem] rounded-md text-[0.8rem] transition bg-blue-600 text-white hover:bg-blue-700 shadow">
                    Book Now
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* 🌊 Border Animation */}
      <style>
        {`
          @keyframes borderMove {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }

          .animate-border {
            background-size: 200% 200%;
            animation: borderMove 6s linear infinite;
          }
        `}
      </style>
    </div>
  );
}




