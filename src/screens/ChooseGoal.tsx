import React from "react";
import { ViewType } from "../App";
import { ChevronRight } from "lucide-react";

// 1. Defined strict types to remove 'any' and keep the compiler happy
interface ChooseGoalProps {
  setView: (v: ViewType) => void;
  selectedGoal: string;
  setSelectedGoal: (goal: string) => void;
}

const ChooseGoal = ({
  setView,
  selectedGoal,
  setSelectedGoal,
}: ChooseGoalProps) => {
  const goals = [
    "Software Development",
    "Data Analysis",
    "UI/UX Design",
    "Product Management",
  ];

  return (
    <div className="h-full w-full flex flex-col items-center bg-white font-sans p-6 overflow-hidden">
      {/* Header Section */}
      <div className="text-center mt-12 mb-10 shrink-0">
        <h2 className="text-[32px] font-black text-black leading-tight">
          <span className="relative inline-block">
            Choose Your
            {/* Using your brand cyan for the underline detail */}
            <div className="absolute bottom-1 left-0 w-full h-[3px] bg-[#16B9C5]/30"></div>
          </span>
          <br />
          <span className="relative inline-block mt-1">
            Goal
            <div className="absolute bottom-1 left-0 w-full h-[3px] bg-[#16B9C5]/30"></div>
          </span>
        </h2>
        <p className="text-gray-700 text-base mt-6 font-bold">
          Select what you want to learn
        </p>
      </div>

      {/* Goal Buttons Container */}
      <div className="flex flex-col items-center w-full flex-1 overflow-y-auto custom-scrollbar">
        {goals.map((goal) => {
          const isSelected = selectedGoal === goal;

          return (
            <button
              key={goal}
              onClick={() => setSelectedGoal(goal)}
              className={`
                flex items-center justify-between w-[260px] h-[75px] mb-4 px-5 
                rounded-2xl border-2 transition-all duration-200 cursor-pointer shrink-0 outline-none
                ${
                  isSelected
                    ? "bg-[#BC00B1] border-[#BC00B1] shadow-md shadow-purple-200"
                    : "bg-white border-[#BC00B1]/20 hover:border-[#BC00B1]/40"
                }
              `}
            >
              <span
                className={`
                text-[15px] font-black text-left transition-colors
                ${isSelected ? "text-white" : "text-gray-900"}
              `}
              >
                {goal}
              </span>

              <ChevronRight
                size={20}
                className={isSelected ? "text-white" : "text-black"}
                strokeWidth={3}
              />
            </button>
          );
        })}
      </div>

      {/* Bottom Continue Button */}
      <div className="mt-auto mb-10 pt-4 shrink-0">
        <button
          onClick={() => setView("howItWorks")}
          disabled={!selectedGoal}
          className={`w-[240px] py-4 rounded-2xl font-black text-lg active:scale-95 transition-all shadow-lg 
            ${
              !selectedGoal
                ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                : "bg-[#BC00B1] text-white shadow-purple-100"
            }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default ChooseGoal;
