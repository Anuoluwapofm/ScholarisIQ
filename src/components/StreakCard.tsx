import React from "react";
// 1. Import your local fire image
import fireImg from "../assets/fire.png";

export const StreakCard = ({ days }: { days: number }) => (
  <div className="p-6 bg-[#BDE3FF] rounded-[28px] flex justify-between items-center shadow-sm">
    <div>
      <p className="text-[14px] font-bold text-gray-700 uppercase tracking-wide">
        Current Streak
      </p>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="text-4xl font-black text-black">{days}</span>
        <span className="text-[15px] font-bold text-gray-800">days</span>
      </div>
    </div>

    {/* 2. Use the <img> tag instead of the emoji */}
    <div className="bg-white/40 w-16 h-16 flex items-center justify-center rounded-2xl shadow-inner overflow-hidden">
      <img
        src={fireImg}
        alt="Streak Fire"
        className="w-10 h-10 object-contain animate-pulse"
      />
    </div>
  </div>
);
