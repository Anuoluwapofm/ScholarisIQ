import React from "react";
import { ViewType } from "../App";
import { StreakCard } from "../components/StreakCard";
import { ChevronLeft } from "lucide-react";
import BottomNav, { TabType } from "../components/BottomNav";

interface DashboardProps {
  userName?: string;
  setView: (view: ViewType) => void;
}

const Dashboard = ({ userName = "Mark", setView }: DashboardProps) => {
  return (
    /* CHANGE: Use 'absolute inset-0' to fill the parent frame exactly.
       This ensures the 'BottomNav' sticks to the bottom of the frame.
    */
    <div className="absolute inset-0 flex flex-col bg-white font-sans overflow-hidden">
      {/* SCROLLABLE CONTENT AREA */}
      <div className="flex-1 w-full px-6 pt-10 pb-32 overflow-y-auto">
        <button
          onClick={() => setView("landing")}
          className="cursor-pointer mb-8 active:scale-95 transition-transform"
        >
          <ChevronLeft size={32} className="text-[#BC00B1]" strokeWidth={2.5} />
        </button>

        <div className="mb-8">
          <h2 className="text-[24px] font-black text-black">Hi, {userName}</h2>
          <p className="text-gray-500 font-bold text-base">
            Ready to learn today?
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <StreakCard days={7} />

          {/* Calendar Strip */}
          <div className="flex justify-between items-center px-2">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <span className="text-xs font-bold text-gray-500">{day}</span>
                <span
                  className={`text-lg font-black ${i === 3 ? "text-[#BC00B1]" : "text-black"}`}
                >
                  {12 + i}
                </span>
                {i === 3 && (
                  <div className="w-1.5 h-1.5 bg-[#BC00B1] rounded-full" />
                )}
              </div>
            ))}
          </div>

          {/* Today's Task Card */}
          <div className="p-6 bg-[#F0EFFF] rounded-[24px] shadow-sm border border-purple-50">
            <p className="text-[#2D3182] font-black text-sm mb-3 uppercase tracking-wider">
              Today's Task
            </p>
            <h3 className="text-[22px] font-black text-black leading-tight mb-2">
              CSS Flexbox Challenge
            </h3>
            <p className="text-gray-400 font-bold text-xs mb-8">
              • 5 mins • Frontend
            </p>
            <button className="w-full bg-[#BC00B1] text-white py-4 rounded-xl text-lg font-black shadow-lg shadow-purple-100 active:scale-95 transition-all">
              Start Task
            </button>
          </div>

          <div className="pb-10">
            <p className="text-black font-black text-sm mb-4">Up Next</p>
            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <span className="flex items-center gap-2 font-bold text-gray-700">
                <span className="text-[#BC00B1] text-xl">•</span> JavaScript
                Data Types
              </span>
              <span className="text-gray-400 font-bold">5 min</span>
            </div>
          </div>
        </div>
      </div>
      {/* PINNED TO BOTTOM 
         By removing the 'div' wrapper and letting BottomNav handle its own positioning, 
         we avoid conflicts.
      */}
      /* Inside Dashboard.tsx */
      <BottomNav
        currentTab="home"
        onTabChange={(tab) => {
          if (tab === "profile") setView("profile");
          if (tab === "awards") setView("awards");
          if (tab === "tasks") setView("dailyTask");
          if (tab === "stats") setView("progress");
          // No need to setView for home because we are already here!
        }}
      />
    </div>
  );
};

export default Dashboard;
