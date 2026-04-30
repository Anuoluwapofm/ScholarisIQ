import React, { useState, useRef } from "react";
import { ViewType } from "../App";
import { ChevronLeft, Clock, Zap, Upload, X, Loader2 } from "lucide-react"; // Added Loader2
import BottomNav from "../components/BottomNav";

interface DailyTaskProps {
  setView: (view: ViewType) => void;
}

const DailyTask = ({ setView }: DailyTaskProps) => {
  const [activeTab, setActiveTab] = useState<"task" | "hint">("task");
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null); // Store actual file
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // 1. THE API HANDLE TASK FUNCTION
  const handleTaskSubmit = async () => {
    if (!selectedFile) return;

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem("scholaris_token");

      // We use FormData for file uploads
      const formData = new FormData();
      formData.append("taskImage", selectedFile);
      formData.append("taskName", "CSS Flexbox Challenge");

      const response = await fetch(
        "https://scholarisiq.onrender.com/api/tasks",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            // Note: Do NOT set Content-Type header when using FormData;
            // the browser will set it automatically with the boundary string.
          },
          body: formData,
        },
      );

      const result = await response.json();

      if (response.ok) {
        // Success! Go to the celebratory screen
        setView("success");
      } else {
        alert(result.message || "Submission failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Network error. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl flex flex-col min-h-screen px-6">
        {/* ... Header & Title Sections ... */}

        {/* SUBMIT BUTTON - Updated with handleTaskSubmit */}
        <div className="pb-10 pt-4">
          <button
            onClick={handleTaskSubmit}
            disabled={!preview || isSubmitting}
            className={`w-full py-5 rounded-2xl text-lg font-black shadow-lg transition-all active:scale-95 flex justify-center items-center ${
              preview && !isSubmitting
                ? "bg-[#BC00B1] text-white shadow-purple-100"
                : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
            }`}
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" />
            ) : (
              "Submit Solution"
            )}
          </button>

          <BottomNav
            currentTab="tasks"
            onTabChange={(tab) => {
              if (tab === "home") setView("dashboard");
              if (tab === "awards") setView("awards");
              if (tab === "profile") setView("profile");
              if (tab === "stats") setView("progress");
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default DailyTask;
