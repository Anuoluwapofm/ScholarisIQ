import React from "react";
import { ViewType } from "../App";
import { ChevronLeft } from "lucide-react";

// 1. Explicitly define the props to fix 'Unexpected any' errors
interface HowItWorksProps {
  setView: (v: ViewType) => void;
}

const HowItWorks = ({ setView }: HowItWorksProps) => {
  const steps = [
    { id: 1, t: "Complete daily micro tasks" },
    { id: 2, t: "Maintain your streak" },
    { id: 3, t: "Track progress & improve" },
    { id: 4, t: "Unlock rewards & achieve goals" },
  ];

  return (
    /* h-full allows the App.tsx wrapper to handle the device height */
    <div className="h-full w-full flex flex-col bg-white font-sans overflow-hidden">
      {/* 1. Back Arrow */}
      <div className="pt-[30px] pl-[30px] flex justify-start shrink-0">
        <button
          onClick={() => setView("chooseGoal")}
          className="active:opacity-50 cursor-pointer outline-none transition-opacity"
        >
          <ChevronLeft size={32} className="text-[#BC00B1]" strokeWidth={3} />
        </button>
      </div>

      {/* 2. Header */}
      <h2 className="text-[26px] font-black text-center mt-5 mb-14 text-black shrink-0">
        How it Works
      </h2>

      {/* 3. Steps List Area */}
      <div className="flex-1 flex justify-center w-full px-6 overflow-y-auto">
        <div className="relative inline-block h-fit">
          {/* THE VERTICAL BLUE LINE */}
          <div
            className="absolute top-5 bottom-5 w-[2px] bg-[#3498DB] opacity-50 z-0"
            style={{ left: "16px" }} /* Center of the 32px circle */
          />

          {/* Individual Steps */}
          <div className="flex flex-col gap-[45px] relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="flex items-center">
                {/* Number Circle */}
                <div className="min-w-[32px] h-[32px] rounded-full bg-[#BC00B1] text-white flex items-center justify-center font-bold text-[14px] shadow-md">
                  {step.id}
                </div>

                {/* Step Text */}
                <p className="ml-[25px] font-bold text-[#1A202C] text-[15px] max-w-[220px] leading-tight text-left">
                  {step.t}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Let's Go Button - Anchored at the bottom */}
      <div className="py-10 flex justify-center w-full shrink-0">
        <button
          onClick={() => setView("dashboard")}
          className="w-[240px] py-4 rounded-2xl bg-[#BC00B1] text-white font-bold text-[18px] shadow-lg shadow-purple-900/20 active:scale-95 transition-transform"
        >
          Let's Go!
        </button>
      </div>
    </div>
  );
};

export default HowItWorks;
