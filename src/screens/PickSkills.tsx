import React from "react";
import { ViewType } from "../App";
import { ChevronLeft, Check } from "lucide-react";


// 1. Fixed Interface: Explicitly typing the props to remove 'any'
interface PickSkillsProps {
  setView: (v: ViewType) => void;
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<React.SetStateAction<string[]>>;
}

const PickSkills = ({
  setView,
  selectedSkills,
  setSelectedSkills,
}: PickSkillsProps) => {
  const skills = [
    "Frontend Development",
    "Backend Development",
    "Data Analysis",
    "UI/UX Design",
    "Project Management",
  ];

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
  };

  return (
    /* h-full and overflow handling for the long list */
    <div className="h-full w-full flex flex-col bg-white font-sans overflow-hidden">
      {/* Header Section (Fixed at top) */}
      <div className="p-8 pb-4 shrink-0">
        <button
          onClick={() => setView("whyScholaris")}
          className="mb-4 active:scale-95 transition-transform outline-none"
        >
          <ChevronLeft size={28} className="text-[#BC00B1]" strokeWidth={2.5} />
        </button>

        <div className="text-center">
          <h2 className="text-[22px] font-black text-black">
            Pick Your Skills
          </h2>
          <p className="text-gray-500 text-sm mt-1 font-bold">
            You can add more later
          </p>
        </div>
      </div>

      {/* Scrollable List Section */}
      <div className="flex-1 overflow-y-auto px-6 py-2 flex flex-col items-center custom-scrollbar">
        <div className="w-full max-w-[280px] space-y-4">
          {skills.map((skill) => {
            const isSelected = selectedSkills.includes(skill);
            return (
              <div
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`
                  flex items-center justify-between w-full min-h-[75px] px-6 
                  rounded-[20px] border-2 cursor-pointer transition-all relative
                  ${
                    isSelected
                      ? "border-[#BC00B1] bg-[#FDF2FD]"
                      : "border-black bg-white"
                  }
                `}
              >
                <span className="text-[15px] font-black text-[#1A202C]">
                  {skill}
                </span>

                {/* Checkmark Circle */}
                <div
                  className={`
                    w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors
                    ${
                      isSelected
                        ? "bg-[#BC00B1] border-[#BC00B1]"
                        : "bg-transparent border-[#E2E8F0]"
                    }
                  `}
                >
                  {isSelected && (
                    <Check size={14} color="white" strokeWidth={4} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Section (Button stays at bottom) */}
      <div className="p-8 pt-4 flex justify-center shrink-0">
        <button
          onClick={() => setView("chooseGoal")}
          disabled={selectedSkills.length === 0}
          className={`w-full max-w-[265px] py-4 rounded-2xl text-white font-black text-lg active:scale-95 transition-all shadow-lg 
            ${
              selectedSkills.length === 0
                ? "bg-gray-300 shadow-none cursor-not-allowed"
                : "bg-[#BC00B1] shadow-purple-100"
            }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default PickSkills;
