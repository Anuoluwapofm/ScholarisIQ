import React from "react";
import { ViewType } from "../App";
import { ChevronLeft } from "lucide-react";
import BottomNav from "../components/BottomNav";

// 1. IMPORT YOUR IMAGES
import TrophyImg from "../assets/trophy.png";
import EarlyImg from "../assets/early.png";

interface AwardsProps {
  setView: (view: ViewType) => void;
  taskCount?: number;
  streak?: number;
}

const Awards = ({ setView, taskCount = 0, streak = 0 }: AwardsProps) => {
  // 2. DEFINE THE BADGES
  const badges = [
    {
      id: 1,
      title: "Consistent Learner",
      desc: "7-day streak",
      img: TrophyImg,
      isEarned: streak >= 7,
      progress: `${streak}/7`,
    },
    {
      id: 2,
      title: "Task Master",
      desc: "Complete 50 tasks",
      img: TrophyImg,
      isEarned: taskCount >= 50,
      progress: `${taskCount}/50`,
    },
    {
      id: 3,
      title: "Early Bird",
      desc: "Learn before 9 AM",
      img: EarlyImg,
      isEarned: false,
      progress: "0/10",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl flex flex-col min-h-screen relative px-6">
        {/* HEADER */}
        <div className="pt-10 mb-8 flex items-center">
          <button
            onClick={() => setView("dashboard")}
            className="p-2 -ml-2 active:scale-90 transition-transform"
          >
            <ChevronLeft size={36} className="text-[#BC00B1]" strokeWidth={3} />
          </button>
          <h1 className="flex-1 text-center text-2xl font-black text-[#BC00B1] mr-8">
            Badges
          </h1>
        </div>

        {/* BADGES LIST */}
        <div className="flex-1 flex flex-col gap-5 overflow-y-auto pb-32">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center gap-5 p-4 rounded-2xl border-2 border-[#BC00B1] bg-white shadow-sm"
            >
              {/* IMAGE BOX - Black background like your screenshot */}
              <div className="w-20 h-20 bg-black rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden p-2">
                <img
                  src={badge.img}
                  alt={badge.title}
                  /* 
                    'grayscale' makes the image gray for new users. 
                    Once streak or tasks increase, it switches to full color automatically!
                  */
                  className={`w-full h-full object-contain transition-all duration-500 ${
                    badge.isEarned ? "grayscale-0" : "grayscale opacity-40"
                  }`}
                />
              </div>

              {/* TEXT AREA */}
              <div className="flex-1">
                <h3 className="text-lg font-black text-black leading-tight">
                  {badge.title}
                </h3>
                <p className="text-gray-400 text-[11px] font-bold mb-2 uppercase tracking-wide">
                  {badge.desc}
                </p>

                {/* STATUS INDICATOR */}
                <p
                  className={`text-sm font-black ${
                    badge.isEarned ? "text-[#4ADE80]" : "text-gray-300"
                  }`}
                >
                  {badge.isEarned ? "Earned" : badge.progress}
                </p>
              </div>
            </div>
          ))}
        </div>

        <BottomNav
          currentTab="awards"
          onTabChange={(tab) => {
            if (tab === "home") setView("dashboard");
            if (tab === "profile") setView("profile");
            if (tab === "tasks") setView("dailyTask");
          }}
        />
      </div>
    </div>
  );
};

export default Awards;
