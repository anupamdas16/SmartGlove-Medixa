import { Facebook, Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <div className="relative mt-[5vh] px-[2vw] pb-[3vh] w-full">


      <div className="rounded-[2rem] bg-blue-100 backdrop-blur-2xl border border-white shadow-[0_10px_40px_rgba(0,0,0,0.2)] p-[1.2rem] md:p-[2rem]">

        {/* 🔝 Top Section */}
        <div className="grid md:grid-cols-4 gap-[2rem] pb-[2rem] border-b border-gray-200">

          {/* Brand */}
          <div>
            <h2 className="text-[1.4rem] font-semibold text-blue-600">
              MediXa
            </h2>
            <p className="text-gray-600 text-[0.85rem] mt-[0.5rem] leading-relaxed">
              Your all-in-one healthcare platform for booking appointments,
              managing medical records, and getting AI-powered insights.
            </p>

            {/* Socials */}
            <div className="flex gap-[0.7rem] mt-[1rem]">
              {[Facebook, Twitter, Linkedin, Github].map((Icon, i) => (
                <div
                  key={i}
                  className="w-[2rem] h-[2rem] flex items-center justify-center
                  rounded-full bg-white/70 backdrop-blur-xl border border-white/40
                  shadow cursor-pointer hover:scale-110 transition"
                >
                  <Icon size={16} className="text-gray-600" />
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-[1rem] font-semibold text-gray-900 mb-[0.8rem]">
              Product
            </h3>
            {["Features", "Doctors", "Appointments", "AI Insights"].map((item, i) => (
              <p key={i} className="text-gray-600 text-[0.85rem] mb-[0.4rem] hover:text-blue-600 cursor-pointer">
                {item}
              </p>
            ))}
          </div>

          <div>
            <h3 className="text-[1rem] font-semibold text-gray-900 mb-[0.8rem]">
              Company
            </h3>
            {["About Us", "Careers", "Blog", "Contact"].map((item, i) => (
              <p key={i} className="text-gray-600 text-[0.85rem] mb-[0.4rem] hover:text-blue-600 cursor-pointer">
                {item}
              </p>
            ))}
          </div>

          <div>
            <h3 className="text-[1rem] font-semibold text-gray-900 mb-[0.8rem]">
              Support
            </h3>
            {["Help Center", "Privacy Policy", "Terms of Service", "FAQ"].map((item, i) => (
              <p key={i} className="text-gray-600 text-[0.85rem] mb-[0.4rem] hover:text-blue-600 cursor-pointer">
                {item}
              </p>
            ))}
          </div>
        </div>

        {/* 🔽 Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-[1.2rem] gap-[1rem]">

          <p className="text-gray-500 text-[0.8rem]">
            © 2026 MediVerse. All rights reserved.
          </p>

          {/* Newsletter */}
          <div className="flex w-full sm:w-auto items-center gap-[0.5rem]">
            <input
              type="email"
              placeholder="Enter your email"
              className="min-w-0 flex-1 sm:flex-none px-[0.8rem] py-[0.5rem] rounded-[0.6rem]
              bg-white/70 backdrop-blur-xl border border-white/40
              text-gray-700 text-[0.8rem] outline-none"
            />

            <button className="relative px-[1rem] py-[0.5rem] rounded-[0.6rem]
            bg-gradient-to-br from-blue-500 to-blue-600 text-white text-[0.8rem] shadow overflow-hidden">

              {/* Shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent"></div>

              <span className="relative z-10">Subscribe</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
