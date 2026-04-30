import React from "react";
import { ViewType } from "../App";
import { ChevronLeft } from "lucide-react";
import BrandHeader from "../components/BrandHeader";

// 1. Fixed Interface: Strictly typing the view and email
interface VerificationProps {
  setView: (v: ViewType) => void;
  email: string;
}

const Verification = ({ setView, email }: VerificationProps) => {
  return (
    <div className="h-full w-full flex flex-col bg-white items-center p-8 font-sans overflow-hidden">
      {/* 1. BACK BUTTON */}
      <button
        onClick={() => setView("forgotPassword")}
        className="self-start mb-6 p-2 bg-gray-50 rounded-xl border border-gray-100 active:scale-95 transition-all shrink-0 outline-none"
      >
        <ChevronLeft size={24} className="text-[#BC00B1]" strokeWidth={3} />
      </button>

      {/* 2. MAIN CONTENT AREA */}
      <div className="w-full flex flex-col items-center flex-grow justify-center max-w-[340px]">
        {/* Reusable Brand Logo Component */}
        <BrandHeader />

        <div className="text-center mb-10">
          <h3 className="text-2xl font-black text-gray-900 mb-3">
            Check Your Email
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed px-4 font-bold">
            We've sent a code to your <br />
            <span className="text-[#3498DB] font-black underline decoration-2 underline-offset-4 break-all">
              {email || "your-email@example.com"}
            </span>
          </p>
        </div>

        {/* 3. OTP INPUT FIELD */}
        <div className="w-full mb-8">
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code" // Helps iOS/Android suggest code from SMS/Email
            maxLength={6}
            className="w-full border-2 border-gray-100 rounded-2xl py-5 text-center text-3xl font-black tracking-[0.4em] outline-none focus:border-[#BC00B1] focus:ring-4 focus:ring-[#BC00B1]/10 transition-all placeholder:text-gray-200 bg-gray-50/50"
            placeholder="000000"
          />
        </div>

        {/* 4. VERIFY ACTION */}
        <button
          onClick={() => setView("resetPassword")}
          className="w-full py-4 rounded-2xl bg-[#BC00B1] text-white font-black text-xl shadow-lg shadow-purple-100 active:scale-95 transition-all mb-8"
        >
          Verify Code
        </button>

        {/* Resend Link */}
        <p className="text-sm font-bold text-gray-400">
          Didn't receive code?{" "}
          <button
            onClick={() => alert("Code resent!")}
            className="text-[#BC00B1] font-black hover:underline ml-1 cursor-pointer bg-transparent border-none p-0"
          >
            Resend Code
          </button>
        </p>
      </div>
    </div>
  );
};

export default Verification;
