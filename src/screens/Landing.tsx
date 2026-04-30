import React from "react";
import { ViewType } from "../App";
import BulbImg from "../assets/bulb_logo.png";

// 1. Define strict types to replace 'any'
interface LandingProps {
  setView: (v: ViewType) => void;
}

const Landing = ({ setView }: LandingProps) => {
  return (
    /* h-full ensures it respects the dynamic height of the App frame */
    <div className="h-full w-full flex flex-col items-center justify-between bg-white py-14 px-10 font-sans">
      {/* --- LOGO SECTION --- */}
      <div className="flex flex-col items-center mt-6">
        <div className="flex items-center gap-3">
          <div className="w-14 h-auto">
            <img
              src={BulbImg}
              alt="ScholarisIQ Bulb"
              className="w-full h-auto object-contain"
            />
          </div>
          <h1 className="text-4xl font-black tracking-tight leading-none">
            <span style={{ color: "#B100AB" }}>Scholaris</span>
            <span style={{ color: "#16B9C5" }}>IQ</span>
          </h1>
        </div>
        {/* Subtle tagline indicator */}
        <div className="w-full h-[1px] bg-gray-100 mt-4" />
      </div>

      {/* --- VALUE PROPOSITION --- */}
      <div className="flex flex-col items-center space-y-4 text-center">
        <p className="text-gray-900 text-[26px] font-extrabold tracking-tight leading-tight">
          Build daily habits
        </p>
        <p className="text-gray-900 text-[26px] font-extrabold tracking-tight leading-tight">
          Master tech skills
        </p>
        <p className="text-gray-900 text-[26px] font-extrabold tracking-tight leading-tight">
          Transform your future
        </p>
      </div>

      {/* --- BUTTON SECTION --- */}
      <div className="w-full max-w-[320px] flex flex-col items-center mb-6">
        <button
          onClick={() => setView("signup")}
          className="w-full text-white py-4 rounded-2xl font-bold text-lg active:scale-95 hover:brightness-110 transition-all shadow-xl shadow-purple-100"
          style={{ backgroundColor: "#B100AB" }}
        >
          Get Started
        </button>

        <p className="mt-8 text-gray-600 font-semibold text-sm">
          Already have an account?{" "}
          <button
            onClick={() => setView("login")}
            className="cursor-pointer hover:underline font-bold transition-all bg-transparent border-none p-0"
            style={{ color: "#B100AB" }}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Landing;
