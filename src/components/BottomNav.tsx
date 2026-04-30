import React from "react";
import { Home, BarChart2, CheckSquare, Trophy, User } from "lucide-react";

// 1. Define strict types for the tabs
export type TabType = "home" | "stats" | "tasks" | "awards" | "profile";

interface BottomNavProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

// Inside BottomNav.tsx
const BottomNav = ({ currentTab, onTabChange }: BottomNavProps) => {
  return (
    /* fixed bottom-0: Pins to browser bottom.
       md:bottom-6: Lifts it up like a floating dock on laptops.
       md:max-w-md: Prevents it from stretching too wide on wide screens.
    */
    <div className="fixed bottom-0 left-0 right-0 flex justify-center z-50 p-0 md:pb-6">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md border-t md:border md:rounded-3xl border-gray-100 shadow-2xl h-20 flex justify-around items-center px-6">
        <button
          onClick={() => onTabChange("home")}
          className="cursor-pointer p-2 active:scale-90 transition-transform outline-none"
        >
          <Home
            size={26}
            className={
              currentTab === "home" ? "text-[#BC00B1]" : "text-gray-300"
            }
            strokeWidth={currentTab === "home" ? 2.5 : 2}
          />
        </button>

        {/* Stats */}
        <button
          onClick={() => onTabChange("stats")}
          className="cursor-pointer p-2 active:scale-90 transition-transform outline-none"
        >
          <BarChart2
            size={26}
            className={
              currentTab === "stats" ? "text-[#BC00B1]" : "text-gray-300"
            }
            strokeWidth={currentTab === "stats" ? 2.5 : 2}
          />
        </button>

        {/* Tasks (Raised Center Button) */}
        <div
          className="relative flex flex-col items-center -mt-12 cursor-pointer group"
          onClick={() => onTabChange("tasks")}
        >
          <div
            className={`p-4 rounded-2xl shadow-xl transition-all duration-300 border-4 border-white active:scale-95 ${
              currentTab === "tasks"
                ? "bg-[#BC00B1] shadow-purple-200 -translate-y-1"
                : "bg-gray-100 shadow-none"
            }`}
          >
            <CheckSquare
              size={28}
              className={
                currentTab === "tasks" ? "text-white" : "text-gray-400"
              }
              strokeWidth={3}
            />
          </div>
          {/* Subtle label for the active center tab */}
          {currentTab === "tasks" && (
            <span className="text-[10px] font-black text-[#BC00B1] mt-1 uppercase tracking-widest animate-in fade-in slide-in-from-bottom-1">
              Tasks
            </span>
          )}
        </div>

        {/* Awards */}
        <button
          onClick={() => onTabChange("awards")}
          className="cursor-pointer p-2 active:scale-90 transition-transform outline-none"
        >
          <Trophy
            size={26}
            className={
              currentTab === "awards" ? "text-[#BC00B1]" : "text-gray-300"
            }
            strokeWidth={currentTab === "awards" ? 2.5 : 2}
          />
        </button>

        {/* Profile Button - Ensure it's calling "profile" */}
        <button
          onClick={() => onTabChange("profile")}
          className="cursor-pointer p-2 active:scale-90 transition-transform outline-none"
        >
          <User
            size={26}
            className={
              currentTab === "profile" ? "text-[#BC00B1]" : "text-gray-300"
            }
            strokeWidth={currentTab === "profile" ? 2.5 : 2}
          />
        </button>
      </div>
    </div>
  );
};
export default BottomNav;
