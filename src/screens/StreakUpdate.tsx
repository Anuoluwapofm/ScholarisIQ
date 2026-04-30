import React, { useState } from "react";
import { ViewType } from "../App";

interface StreakUpdateProps {
  setView: (view: ViewType) => void;
  streakCount?: number;
  registrationDate?: Date; // Pass this from App state
}

const StreakUpdate = ({ 
  setView, 
  streakCount = 8, 
  registrationDate = new Date(new Date().setDate(new Date().getDate() - 7)) // Default: 7 days ago
}: StreakUpdateProps) => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  // 1. GENERATE CALENDAR DATES
  // This creates an array of 7 days starting from the registration date
  const calendarDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(registrationDate);
    date.setDate(date.getDate() + i);
    const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
    return {
      dayLabel: dayLabels[date.getDay() === 0 ? 6 : date.getDay() - 1], // Adjust for Monday start
      dateNum: date.getDate(),
      fullDate: date,
      isStreak: i < streakCount // Highlights days that are part of the streak
    };
  });

  return (
    <div className="min-h-screen bg-[#050A18] font-sans flex flex-col items-center justify-between px-8 py-16 text-white text-center">
      
      {/* 1. FIRE ICON */}
      <div className="mt-10 animate-pulse">
        <span className="text-[100px]">🔥</span>
      </div>

      {/* 2. STREAK COUNT */}
      <div className="mt-4">
        <h1 className="text-7xl font-black text-white">{streakCount}</h1>
        <p className="text-xl font-bold text-gray-300">Days</p>
      </div>

      {/* 3. MESSAGE */}
      <div className="px-4">
        <p className="text-lg font-bold leading-tight">
          Amazing! Your streak<br/>is getting stronger!
        </p>
      </div>

      {/* 4. CLICKABLE CALENDAR STRIP */}
      <div className="w-full bg-white rounded-xl p-6 flex justify-between items-center shadow-2xl">
        {calendarDays.map((day, i) => (
          <button
            key={i}
            onClick={() => setSelectedDay(day.dateNum)}
            className="flex flex-col items-center gap-3 transition-transform active:scale-90"
          >
            <span className="text-[10px] font-black text-gray-400 uppercase">
              {day.dayLabel}
            </span>
            <span className={`text-lg font-black transition-colors ${
              selectedDay === day.dateNum 
                ? "text-[#BC00B1] scale-125" // Highlight selected
                : day.isStreak 
                  ? "text-[#3B82F6]" // Blue for streak days (matching image)
                  : "text-black"
            }`}>
              {day.dateNum}
            </span>
          </button>
        ))}
      </div>

      {/* 5. VIEW PROGRESS BUTTON */}
      <div className="w-full mt-8">
        <button 
          onClick={() => setView("dashboard")}
          className="w-full bg-white text-[#BC00B1] py-5 rounded-2xl text-lg font-black shadow-lg active:scale-95 transition-all"
        >
          View Progress
        </button>
      </div>

    </div>
  );
};

export default StreakUpdate;
