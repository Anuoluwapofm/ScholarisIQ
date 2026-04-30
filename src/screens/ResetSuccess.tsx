import React from "react";
import { ViewType } from "../App";
import { ChevronLeft, Check } from "lucide-react";
import BulbImg from "../assets/bulb_logo.png";

// 1. Explicitly typing the view to string to resolve ESLint 'any' warnings
interface ResetSuccessProps {
  setView: (v: ViewType) => void;
}

const ResetSuccess = ({ setView }: ResetSuccessProps) => {
  return (
    /* h-full allows the App.tsx wrapper to control the height */
    <div className="h-full w-full flex flex-col bg-white items-center p-8 font-sans overflow-hidden">
      {/* Back Arrow */}
      <button
        onClick={() => setView("resetPassword")}
        className="self-start mb-4 active:scale-95 transition-transform shrink-0 outline-none"
      >
        <ChevronLeft size={32} className="text-[#BC00B1]" strokeWidth={3} />
      </button>

      {/* Content Wrapper */}
      <div className="flex flex-col items-center w-full max-w-[340px] text-center flex-grow justify-center pb-10">
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-10 w-full">
          <div className="flex items-center gap-2">
            <img
              src={BulbImg}
              alt="ScholarisIQ Logo"
              className="w-12 h-auto object-contain"
            />
            <h1 className="text-3xl font-black tracking-tight">
              <span className="text-[#BC00B1]">Scholaris</span>
              <span className="text-[#16B9C5]">IQ</span>
            </h1>
          </div>

          <div className="flex items-center w-full mt-2 opacity-80">
            <div className="h-[1.5px] flex-grow bg-[#E8B931]" />
            <span className="px-3 text-[10px] font-black text-[#E8B931] uppercase tracking-[0.2em] whitespace-nowrap">
              Unlock Your IQ
            </span>
            <div className="h-[1.5px] flex-grow bg-[#E8B931]" />
          </div>
        </div>

        <h2 className="text-2xl font-black text-gray-900 mb-8 leading-tight">
          Password reset successfully!
        </h2>

        {/* Success Icon - Animated slightly for better feel */}
        <div className="w-28 h-28 border-2 border-[#BC00B1] rounded-full flex items-center justify-center mb-10 shadow-lg shadow-purple-50 animate-in zoom-in duration-300">
          <Check size={56} className="text-[#BC00B1]" strokeWidth={3} />
        </div>

        <p className="text-gray-500 text-sm leading-relaxed mb-12 px-2 font-bold">
          Your password has been changed. You can now login with your new
          password.
        </p>

        {/* Back to Login Button - Updated to brand color for consistency */}
        <button
          onClick={() => setView("login")}
          className="w-full py-4 rounded-2xl border-2 border-[#BC00B1] text-[#BC00B1] font-black text-xl hover:bg-purple-50 active:scale-95 transition-all shadow-sm outline-none"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ResetSuccess;
