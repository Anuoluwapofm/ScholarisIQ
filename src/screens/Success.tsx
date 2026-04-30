import React from "react";
import { ViewType } from "../App";
import { Zap, Award } from "lucide-react";
import TrophyImg from "../assets/trophy.png";

interface SuccessProps {
  setView: (view: ViewType) => void;
}

const Success = ({ setView }: SuccessProps) => {
  return (
    <div className=" text-high-visibility min-h-screen bg-[#0A0D14] font-sans flex flex-col items-center justify-between px-6 py-16 text-white text-center">
      {/* 1. IMAGE - Shifted further down with mt-20 */}
      <div className="relative w-full flex justify-center mt-20">
        <img
          src={TrophyImg}
          alt="Success Trophy"
          className="w-72 h-72 object-contain animate-bounce"
          style={{ animationDuration: "3s" }}
        />
      </div>

      {/* 2. TEXT CONTENT - Pure White & Extra Bold */}
      <div className="mt-4">
        <h1 className="text-4xl font-black mb-3 text-white tracking-tight">
          Great Job!
        </h1>
        <p className="text-xl font-black text-white">
          You completed today's task
        </p>
      </div>

      {/* 3. REWARDS ROW - All text forced to White */}
      <div className="flex justify-center gap-8 w-full my-10">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="text-[#BC00B1]" size={32} fill="#BC00B1" />
          </div>
          <span className="text-[13px] font-black uppercase tracking-widest text-white">
            +100 XP
          </span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 bg-transparent flex items-center justify-center">
            <span className="text-5xl">🔥</span>
          </div>
          <span className="text-[13px] font-black uppercase tracking-widest text-white">
            1 Day
          </span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center border-2 border-blue-500 shadow-lg">
            <Award className="text-blue-500" size={32} />
          </div>
          <span className="text-[13px] font-black uppercase tracking-widest text-white">
            Badge
          </span>
        </div>
      </div>

      {/* 4. CONTINUE BUTTON */}
      <div className="w-full">
        <button
          onClick={() => setView("dashboard")}
          className="w-full bg-white text-[#BC00B1] py-5 rounded-2xl text-xl font-black shadow-2xl active:scale-95 transition-all"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Success;
