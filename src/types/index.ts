// src/types/index.ts

export interface Course {
  id: number;
  title: string;
  progress: number; // e.g., 65 for 65%
  lessonsLeft: number;
  icon: string; // Emoji or image name
  category: string; // e.g., "Programming", "Language"
}

export interface UserProfile {
  name: string;
  streak: number;
  dailyGoal: number;
  completedToday: number;
}
