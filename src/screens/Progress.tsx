import React, { useState, useEffect } from "react";
import { ViewType } from "../App";
import { ChevronLeft, Loader2 } from "lucide-react";
import BottomNav from "../components/BottomNav";

interface ProgressProps {
  setView: (view: ViewType) => void;
}

const Progress = ({ setView }: ProgressProps) => {
  const [stats, setStats] = useState({ xp: 0, tasks: 0 });
  const [loading, setLoading] = useState(true);
  const circumference = 502.65;

  // 1. BACKEND HANDLE PROGRESS FUNCTION

  // 1. Move the function INSIDE the useEffect to satisfy the linter
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const token = localStorage.getItem("scholaris_token");
        const response = await fetch(
          "https://scholarisiq.onrender.com/api/user/progress",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        const result = await response.json();
        if (response.ok) {
          setStats({
            xp: result.xpThisWeek || 0,
            tasks: result.tasksCompleted || 0,
          });
        }
      } catch (error) {
        console.error("Failed to load progress:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []); // The empty array stays here
  // Calculate dynamic ring progress (e.g., 2000 XP goal)
  const percentage = Math.min((stats.xp / 2000) * 100, 100);
  const strokeDashoffset = circumference - (circumference * percentage) / 100;

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl flex flex-col min-h-screen relative px-6">
        <div className="pt-10 mb-6">
          <button
            onClick={() => setView("dashboard")}
            className="p-2 -ml-2 active:scale-95 transition-transform"
          >
            <ChevronLeft
              size={40}
              className="text-[#BC00B1]"
              strokeWidth={2.5}
            />
          </button>
        </div>

        <h1 className="text-3xl font-black text-[#0A1629] text-center mb-10">
          Progress
        </h1>

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="animate-spin text-[#BC00B1]" size={40} />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center animate-in fade-in duration-500">
            {/* THE RING */}
            <div className="relative w-64 h-64 flex items-center justify-center mb-12">
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full transform -rotate-90"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  stroke="#F3F4F6"
                  strokeWidth="12"
                  fill="transparent"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  stroke="#60A5FA"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <span className="absolute text-4xl font-black text-[#2D3182]">
                {Math.round(percentage)}%
              </span>
            </div>

            {/* STATS LIST */}
            <div className="w-full space-y-12 text-center">
              <div className="flex flex-col items-center">
                <p className="text-gray-400 font-black text-xs uppercase tracking-[0.2em] mb-2">
                  XP This Week
                </p>
                <p className="text-5xl font-black text-[#2D3182]">{stats.xp}</p>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-gray-400 font-black text-xs uppercase tracking-[0.2em] mb-2">
                  Task Completed
                </p>
                <p className="text-5xl font-black text-black">{stats.tasks}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1" />
        <BottomNav
          currentTab="stats"
          onTabChange={(tab) => {
            if (tab === "home") setView("dashboard");
            if (tab === "profile") setView("profile");
            if (tab === "awards") setView("awards");
            if (tab === "tasks") setView("dailyTask");
          }}
        />
      </div>
    </div>
  );
};

export default Progress;
