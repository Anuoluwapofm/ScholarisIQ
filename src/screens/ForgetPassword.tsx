import React from "react";
import { ViewType } from "../App";
import { ChevronLeft, Mail, Loader2 } from "lucide-react";
import BulbImg from "../assets/bulb_logo.png";

interface ForgotPasswordProps {
  setView: (v: ViewType) => void;
  setUserEmail: (email: string) => void;
}

const ForgotPassword = ({ setView, setUserEmail }: ForgotPasswordProps) => {
  const [emailInput, setEmailInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleFindEmail = async () => {
    // 1. Basic Validation
    if (!emailInput.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // 2. Real API Call
      const response = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: emailInput }),
        },
      );

      const result = await response.json();

      if (response.ok) {
        // 3. Success: Store email globally and move to OTP Verification
        setUserEmail(emailInput);
        setView("verification");
      } else {
        // 4. Server Error (e.g., "User not found")
        setError(result.message || "Could not find an account with that email");
      }
    } catch (err) {
      console.error("Forgot PW Error:", err);
      setError("Connection failed. Please check your internet or server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-white items-center px-8 pt-12 pb-10">
      <button
        onClick={() => setView("login")}
        className="self-start mb-10 active:opacity-50"
      >
        <ChevronLeft size={30} className="text-[#BC00B1]" strokeWidth={3} />
      </button>

      <div className="flex items-center gap-4 mb-12">
        <img
          src={BulbImg}
          alt="ScholarisIQ Logo"
          className="w-14 h-auto object-contain"
        />
        <h2 className="text-3xl font-black text-gray-900 leading-tight">
          Reset <br /> <span style={{ color: "#BC00B1" }}>Password</span>
        </h2>
      </div>

      <div className="w-full max-w-[400px] flex flex-col gap-6">
        <p className="text-gray-500 font-medium text-center mb-2 px-2">
          Enter your email to find your account
        </p>

        <div className="flex items-center border-[1.5px] border-gray-200 rounded-xl px-4 py-[14px] bg-white focus-within:border-[#BC00B1] transition-all shadow-sm">
          <Mail size={22} className="text-[#2D9B63] mr-3" />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full outline-none font-semibold text-gray-800"
            value={emailInput}
            onChange={(e) => {
              setEmailInput(e.target.value);
              setError("");
            }}
          />
        </div>

        {error && (
          <p className="text-red-500 text-xs font-bold text-center uppercase tracking-widest animate-pulse">
            {error}
          </p>
        )}

        <button
          onClick={handleFindEmail}
          disabled={loading}
          className="w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg active:scale-95 transition-all flex justify-center mt-4 bg-[#BC00B1] disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Find Account"}
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;
