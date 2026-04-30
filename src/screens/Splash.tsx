import React from "react";

import { ViewType } from "../App";
import logoImg from "../assets/hero_1.png";

// 1. Fixed Interface: Using strict string type for setView and number for progress
interface SplashProps {
  progress: number;
  setView: (v: ViewType) => void;
}

const Splash = ({ progress }: SplashProps) => {
  return (
    /* h-full allows it to take the height of the App's dynamic frame */
    <div className="h-full w-full flex flex-col items-center justify-center bg-white p-6 font-sans">
      {/* --- LOGO SECTION --- */}
      <div className="w-full max-w-[220px] mb-8 animate-in fade-in zoom-in duration-700">
        <img
          src={logoImg}
          alt="ScholarisIQ Logo"
          className="w-full h-auto object-contain drop-shadow-xl"
        />
      </div>

      {/* --- BRAND NAME --- */}
      <h1 className="text-[#BC00B1] text-4xl font-black tracking-tight mb-8">
        Scholaris<span className="text-[#16B9C5]">IQ</span>
      </h1>

      {/* --- PROGRESS AREA --- */}
      <div className="flex flex-col items-center w-full max-w-[200px]">
        {/* Progress Bar Container */}
        <div className="w-full h-[6px] bg-gray-100 rounded-full overflow-hidden relative shadow-inner">
          <div
            className="h-full transition-all duration-300 ease-out bg-[#BC00B1] shadow-[0_0_8px_rgba(188,0,177,0.4)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading Text Indicators */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <p className="text-[#BC00B1] text-[10px] font-black uppercase tracking-[0.25em]">
            {progress < 40
              ? "Initializing IQ Engine..."
              : progress < 80
                ? "Optimizing Neural Path..."
                : "Ready to Launch"}
          </p>

          {/* Percentage Counter */}
          <span className="text-gray-300 font-bold text-[12px]">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default Splash;
