import React from "react";
import AIDoctor from "../AiDoctor/AiDoctor";

export default function AIInsights() {
  return (
    <>
    <div className="p-6 text-white space-y-6">
      <h1 className="text-2xl font-semibold">AI Health Insights</h1>
      <p className="text-gray-400">Personalized analysis from your health data.</p>

      <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl p-8 text-center">
        <p className="text-gray-300">Overall Health Score</p>
        <h2 className="text-5xl font-bold">82<span className="text-lg">/100</span></h2>
        <p className="text-green-400">Good — Above average</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {["72 bpm", "95 mg/dL", "23.4"].map((val, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-xl">{val}</h3>
            <p className="text-gray-400 text-sm">Metric</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {["Cholesterol Slightly High", "Blood Pressure Normal", "Vitamin D Deficient"].map((item, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
            {item}
          </div>
        ))}
      </div>
    </div>

    <AIDoctor></AIDoctor>
    </>
  );
}
