import React from "react";
import { ViewType } from "../App";
import { ChevronLeft } from "lucide-react";
import techskillImg from "../assets/Tech_skills.png";

// 1. Explicitly typing the view prop to resolve the 'any' error
interface WhyScholarisProps {
  setView: (v: ViewType) => void;
}

const WhyScholaris = ({ setView }: WhyScholarisProps) => {
  return (
    /* h-full ensures it fits perfectly in the App.tsx adaptive shell */
    <div className="text-high-visibility h-full w-full flex flex-col bg-[#050B18] text-white p-8 font-sans overflow-hidden">
      {/* Back Button - linking to signup as it's the start of onboarding */}
      <button
        onClick={() => setView("signup")}
        className="self-start mb-4 active:scale-90 transition-transform shrink-0 outline-none"
      >
        <ChevronLeft size={32} className="text-[#BC00B1]" strokeWidth={3} />
      </button>

      {/* Main Content */}
      <div className="flex flex-col items-center text-center flex-grow justify-center">
        <h2 className="text-2xl font-black mb-6 uppercase tracking-widest text-white">
          Why ScholarisIQ?
        </h2>

        {/* Benefits List - Enhanced contrast and weight */}
        <ul className="text-left space-y-4 mb-8 text-[15px] font-black text-gray-100">
          {[
            "Build daily learning habits",
            "Stay consistent with streaks",
            "Master tech skills step by step",
            "Track progress and see growth",
            "Stay motivated with rewards",
          ].map((text, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-[#BC00B1]">{index + 1}.</span>
              <span className="leading-tight">{text}</span>
            </li>
          ))}
        </ul>

        {/* Hero Image Section */}
        <div className="relative w-full aspect-square max-w-[220px] mb-6">
          <img
            src={techskillImg}
            alt="Tech Skills"
            className="w-full h-full object-contain drop-shadow-[0_0_20px_rgba(188,0,177,0.4)]"
          />
        </div>

        {/* Value Prop Text */}
        <div className="mb-8">
          <p className="text-xs mb-1 font-bold text-gray-500 uppercase tracking-wider">
            Small daily steps. Big career growth.
          </p>
          <p className="text-[#E8B931] font-black text-xl italic">
            Start your journey today!
          </p>
        </div>

        {/* Primary Action */}
        <button
          onClick={() => setView("pickSkills")}
          className="w-1/2 py-4 rounded-2xl bg-[#BC00B1] text-white font-black text-xl shadow-xl shadow-purple-900/40 active:scale-75 transition-all outline-none"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default WhyScholaris;
