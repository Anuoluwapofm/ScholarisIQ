import React from "react";
import { ViewType } from "../App";
import { ChevronLeft } from "lucide-react";
// Renamed the import to avoid conflict with the component name
import ProfileImg from "../assets/profile.png";
import BottomNav from "../components/BottomNav";

interface ProfileProps {
  userName: string;
  setView: (view: ViewType) => void;
}

const Profile = ({ userName, setView }: ProfileProps) => {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl flex flex-col min-h-screen relative px-6">
        {/* 1. BACK BUTTON */}
        <div className="pt-10 mb-8">
          <button
            onClick={() => setView("dashboard")}
            className="cursor-pointer active:scale-90 transition-transform p-2 -ml-2"
          >
            <ChevronLeft
              size={40}
              className="text-[#BC00B1]"
              strokeWidth={2.5}
            />
          </button>
        </div>

        {/* 2. USER HEADER AREA */}
        <div className="flex items-center gap-6 mb-12">
          {/* Using the imported local asset */}
          <div className="w-32 h-32 rounded-full border-2 border-[#BC00B1] overflow-hidden flex-shrink-0 shadow-sm">
            <img
              src={ProfileImg}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-2xl font-black text-black leading-tight">
              {userName || "New Learner"}
            </h2>
            <p className="text-[#BC00B1] font-bold text-sm">Level 0 Learner</p>
          </div>
        </div>

        {/* 3. STATS SECTION - Hardcoded at 0 for new users */}
        <div className="flex gap-4 items-stretch">
          {/* XP & Streak Card */}
          <div className="flex-grow flex border-2 border-[#BC00B1] rounded-lg p-6 justify-around items-center bg-white">
            <div className="text-center">
              <p className="text-[12px] font-bold text-gray-500 mb-1">XP</p>
              <p className="text-2xl font-black text-black">0</p>
            </div>

            <div className="w-[1px] h-10 bg-gray-100" />

            <div className="text-center">
              <p className="text-[12px] font-bold text-gray-500 mb-1">Streak</p>
              <p className="text-2xl font-black text-black">0 Days</p>
            </div>
          </div>

          {/* Badges Card - Matches the gray box in your image */}
          <div className="w-32 md:w-40 bg-[#D9D9D9] rounded-2xl p-6 flex flex-col items-center justify-center border-2 border-[#BC00B1]/20">
            <p className="text-[12px] font-bold text-gray-500 mb-1">Badges</p>
            <p className="text-2xl font-black text-black">0</p>
          </div>
        </div>

        <div className="flex-1" />

        {/* 4. NAVIGATION BAR */}
       <BottomNav 
  currentTab="profile" 
  onTabChange={(tab) => {
    if (tab === "home") setView("dashboard");
    if (tab === "awards") setView("awards");
    if (tab === "tasks") setView("dailyTask");
  }} 
/>

      </div>
    </div>
  );
};

export default Profile;
