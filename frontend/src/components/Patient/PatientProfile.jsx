export default function PatientProfile() {
  return (
    <div className="relative h-[97vh] w-[80vw] px-[5vw] py-[5vh] bg-blue-100 overflow-scroll">

      {/* 🌈 Background Glow */}
      <div className="absolute top-[-10vh] left-[-10vw] w-[30rem] h-[30rem] bg-white/60 rounded-full blur-[10rem]"></div>
      <div className="absolute bottom-[-10vh] right-[-10vw] w-[30rem] h-[30rem] bg-blue-300/40 rounded-full blur-[10rem]"></div>

      <div className="relative z-10 space-y-[2rem]">

        {/* 🔹 Heading */}
        <h1 className="text-[2.2rem] font-bold text-gray-900">
          Profile & Settings
        </h1>

        {/* 💎 PROFILE CARD */}
        <div className="relative p-[0.05rem] rounded-[1.5rem] overflow-hidden bg-white/60 backdrop-blur-xl shadow">

          {/* Border */}
          <div className="absolute inset-0 rounded-[1.5rem] p-[0.5px] 
          bg-gradient-to-r from-blue-400 via-white to-blue-400 animate-border"></div>

          <div className="relative bg-white/70 rounded-[1.4rem] p-[1.5rem]">

            {/* Shine */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent"></div>

            {/* Top */}
            <div className="flex items-center gap-[1rem] mb-[1.5rem]">
              <div className="w-[4rem] h-[4rem] rounded-[1rem] bg-blue-600 text-white flex items-center justify-center text-[1.2rem] font-bold shadow">
                JD
              </div>

              <div>
                <h2 className="text-[1.2rem] font-semibold text-gray-900">
                  John Doe
                </h2>
                <p className="text-gray-600 text-[0.8rem]">
                  Patient ID: MV-2026-0042
                </p>

                <button className="text-blue-600 text-[0.8rem] mt-[0.3rem] hover:underline">
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid md:grid-cols-2 gap-[1rem]">
              {[
                ["Full Name", "John Doe"],
                ["Email", "john.doe@email.com"],
                ["Phone", "+1 (555) 123-4567"],
                ["Location", "New York, USA"],
              ].map(([label, value], i) => (
                <div key={i}>
                  <p className="text-gray-600 text-[0.8rem] mb-[0.2rem]">
                    {label}
                  </p>

                  <div className="bg-white/60 backdrop-blur-xl border border-white/40 
                  rounded-[0.8rem] px-[0.8rem] py-[0.6rem] text-gray-800 shadow">
                    {value}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* 💊 MEDICAL INFO */}
        <div className="relative p-[0.05rem] rounded-[1.5rem] overflow-hidden bg-white/60 backdrop-blur-xl shadow">

          <div className="absolute inset-0 rounded-[1.5rem] p-[0.5px] 
          bg-gradient-to-r from-blue-400 via-white to-blue-400 animate-border"></div>

          <div className="relative bg-white/70 rounded-[1.4rem] p-[1.5rem]">

            <h2 className="text-[1.1rem] font-semibold text-gray-900 mb-[1rem]">
              Medical Information
            </h2>

            <div className="grid md:grid-cols-2 gap-[1rem]">
              {[
                ["Blood Type", "O+"],
                ["Age", "32 years"],
                ["Height", "5'10\" (178 cm)"],
                ["Weight", "165 lbs (75 kg)"],
                ["Allergies", "Penicillin"],
                ["Emergency Contact", "+1 (555) 987-6543"],
              ].map(([label, val], i) => (
                <div key={i}>
                  <p className="text-gray-600 text-[0.8rem] mb-[0.2rem]">
                    {label}
                  </p>

                  <div className="bg-white/60 backdrop-blur-xl border border-white/40 
                  rounded-[0.8rem] px-[0.8rem] py-[0.6rem] text-gray-800 shadow">
                    {val}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* 🔐 SECURITY */}
        <div className="relative p-[0.05rem] rounded-[1.5rem] overflow-hidden bg-white/60 backdrop-blur-xl shadow">

          <div className="absolute inset-0 rounded-[1.5rem] p-[0.5px] 
          bg-gradient-to-r from-blue-400 via-white to-blue-400 animate-border"></div>

          <div className="relative bg-white/70 rounded-[1.4rem] p-[1.5rem] flex justify-between items-center">

            <div>
              <h2 className="text-[1.1rem] font-semibold text-gray-900">
                Security Settings
              </h2>
              <p className="text-gray-600 text-[0.85rem]">
                Two-Factor Authentication
              </p>
              <p className="text-gray-500 text-[0.75rem]">
                Add an extra layer of security
              </p>
            </div>

            <button className="relative px-[1rem] py-[0.5rem] rounded-[0.8rem] 
            bg-gradient-to-br from-blue-500 to-blue-600 text-white text-[0.8rem] shadow overflow-hidden">

              {/* Shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent"></div>

              <span className="relative z-10">Enable</span>
            </button>

          </div>
        </div>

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


