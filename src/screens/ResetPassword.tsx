import React, { useState } from "react";
import { ChevronLeft, Lock, LockOpen, Loader2 } from "lucide-react";
import BrandHeader from "../components/BrandHeader";
import { ViewType } from "../App";

interface ResetPasswordProps {
  setView: (v: ViewType) => void;
  userEmail: string; // Add this to your props to identify the user
}

const ResetPassword = ({ setView, userEmail }: ResetPasswordProps) => {
  const [showPass, setShowPass] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleResetPassword = async () => {
    // 1. Validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // 2. API Request
      const response = await fetch(
        "http://localhost:5000/api/auth/reset-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: userEmail, // Identify which user is resetting
            newPassword: password,
          }),
        },
      );

      const result = await response.json();

      if (response.ok) {
        setView("resetSuccess");
      } else {
        setError(result.message || "Failed to update password");
      }
    } catch (err) {
      setError("Connection error. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-white items-center p-8 font-sans">
      <button
        onClick={() => setView("verification")}
        className="self-start mb-8 p-1 active:scale-90 transition-transform outline-none"
      >
        <ChevronLeft size={32} className="text-[#BC00B1]" strokeWidth={3} />
      </button>

      <BrandHeader />

      <div className="w-full max-w-[320px] flex flex-col flex-1 justify-center pb-20">
        <h2 className="text-3xl font-black text-gray-900 mb-2 text-center">
          Reset Password
        </h2>
        <p className="text-gray-500 text-sm mb-10 text-center font-bold px-4">
          Create a new password for{" "}
          <span className="text-[#BC00B1]">{userEmail}</span>
        </p>

        <div className="space-y-4">
          {/* New Password Input */}
          <div className="flex items-center border-[1.5px] border-gray-100 rounded-2xl px-4 py-[18px] focus-within:border-[#BC00B1] transition-all bg-gray-50/50 shadow-sm">
            <Lock size={20} className="text-[#16B9C5] mr-3" />
            <input
              type={showPass ? "text" : "password"}
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full outline-none font-black text-gray-800 bg-transparent placeholder:text-gray-300"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="text-gray-400"
            >
              {showPass ? <LockOpen size={20} /> : <Lock size={20} />}
            </button>
          </div>

          {/* Confirm Password Input */}
          <div className="flex items-center border-[1.5px] border-gray-100 rounded-2xl px-4 py-[18px] focus-within:border-[#BC00B1] transition-all bg-gray-50/50 shadow-sm">
            <Lock size={20} className="text-[#16B9C5] mr-3" />
            <input
              type={showPass ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full outline-none font-black text-gray-800 bg-transparent placeholder:text-gray-300"
            />
          </div>

          {error && (
            <p className="text-red-500 text-xs font-black text-center uppercase tracking-widest animate-pulse">
              {error}
            </p>
          )}

          <button
            onClick={handleResetPassword}
            disabled={loading}
            className="w-full py-4 rounded-2xl text-white font-black text-xl mt-6 shadow-xl bg-[#BC00B1] active:scale-95 transition-all disabled:opacity-50 flex justify-center"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Update Password"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
