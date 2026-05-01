import React, { useState, useEffect } from "react";

import Splash from "./screens/Splash";
import Landing from "./screens/Landing";
import SignUp from "./screens/SignUp";
import Login from "./screens/Login";
import ForgetPassword from "./screens/ForgetPassword";
import Verification from "./screens/Verification";
import ResetPassword from "./screens/ResetPassword";
import ResetSuccess from "./screens/ResetSuccess";
import WhyScholaris from "./screens/WhyScholaris";
import PickSkills from "./screens/PickSkills";
import ChooseGoal from "./screens/ChooseGoal";
import HowItWorks from "./screens/HowItWorks";
import Dashboard from "./screens/Dashboard";
import Profile from "./screens/Profile";
import Awards from "./screens/Awards";
import DailyTask from "./screens/DailyTask";
import Success from "./screens/Success";
import StreakUpdate from "./screens/StreakUpdate";
import Stats from "./screens/Progress";

export type ViewType =
  | "splash"
  | "landing"
  | "signup"
  | "login"
  | "forgotPassword"
  | "verification"
  | "resetPassword"
  | "resetSuccess"
  | "whyScholaris"
  | "pickSkills"
  | "chooseGoal"
  | "howItWorks"
  | "dashboard"
  | "profile"
  | "awards"
  | "dailyTask"
  | "success"
  | "streakUpdate"
  | "progress";

interface FormData {
  name: string;
  email: string;
  pass: string;
}

export default function App() {
  const [view, setView] = useState<ViewType>("splash");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedGoal, setSelectedGoal] = useState<string>("");
  const [userEmail, setUserEmail] = useState("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    pass: "",
  });
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    if (view === "splash") {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setView("landing");
            return 100;
          }
          return prev + 10;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [view]);

  const renderView = () => {
    switch (view) {
      case "splash":
        return <Splash setView={setView} progress={loadingProgress} />;
      case "landing":
        return <Landing setView={setView} />;
      case "signup":
        return <SignUp setView={setView} setFormData={setFormData} />;
      case "login":
        return (
          <Login
            setView={setView}
            onLoginSuccess={(name: string) => {
              setFormData((prev) => ({ ...prev, name }));
              setView("dashboard");
            }}
          />
        );
      case "forgotPassword":
        return <ForgetPassword setView={setView} setUserEmail={setUserEmail} />;
      case "verification":
        return <Verification setView={setView} email={userEmail} />;
      case "resetPassword":
        return <ResetPassword setView={setView} userEmail={userEmail} />; // Pass the state here
      case "resetSuccess":
        return <ResetSuccess setView={setView} />;
      case "whyScholaris":
        return <WhyScholaris setView={setView} />;
      case "pickSkills":
        return (
          <PickSkills
            setView={setView}
            selectedSkills={selectedSkills}
            setSelectedSkills={setSelectedSkills}
          />
        );
      case "chooseGoal":
        return (
          <ChooseGoal
            setView={setView}
            selectedGoal={selectedGoal}
            setSelectedGoal={setSelectedGoal}
          />
        );
      case "howItWorks":
        return <HowItWorks setView={setView} />;
      case "dashboard":
        return (
          <Dashboard setView={setView} userName={formData.name || "Learner"} />
        );
      case "profile":
        return (
          <Profile setView={setView} userName={formData.name || "Learner"} />
        );
      case "awards":
        return <Awards setView={setView} taskCount={0} streak={0} />;
      case "dailyTask":
        return <DailyTask setView={setView} />;
      case "success":
        return <Success setView={setView} />;
      case "streakUpdate":
        return <StreakUpdate setView={setView} />;
      case "progress":
        return <Stats setView={setView} />;
      default:
        return <Landing setView={setView} />;
    }
  };

  return (
    /* 1. The background is white on mobile, but can be a soft gray on laptop to frame the site */
    <div className="min-h-screen w-full bg-white md:bg-gray-50 font-sans flex justify-center">
      {/* 
       2. THE DYNAMIC CONTAINER:
       - w-full: Mobile takes 100% width.
       - md:max-w-none: On laptop, we let it expand.
       - md:w-full: On laptop, it behaves like a standard website.
    */}
      <main className="w-full min-h-screen relative bg-white flex flex-col transition-all duration-300">
        {renderView()}
      </main>
    </div>
  );
}
