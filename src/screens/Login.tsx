import React, { useState } from "react";
import { ViewType } from "../App";
import { ChevronLeft, Mail, Lock, Loader2 } from "lucide-react";

interface LoginData {
  email: string;
  pass: string;
}

interface LoginProps {
  setView: (v: ViewType) => void;
  // This function updates the name in App.tsx after a successful login
  onLoginSuccess: (name: string) => void;
}

const Login = ({ setView, onLoginSuccess }: LoginProps) => {
  // 1. LOCAL STATE for the form and status
  const [loginData, setLoginData] = useState<LoginData>({
    email: "",
    pass: "",
  });
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(false);

  // 2. THE LOGIN POST REQUEST
  const handleLogin = async () => {
    if (!loginData.email || !loginData.pass) {
      setServerError("Please enter both email and password");
      return;
    }

    setLoading(true);
    setServerError(null);

    try {
      const response = await fetch(
        "https://scholarisiq.onrender.com/api/login",
        {
          method: "POST", // Standard for secure logins
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: loginData.email,
            password: loginData.pass,
          }),
        },
      );

      const result = await response.json();

      if (response.ok) {
        // SUCCESS: Save token and update global user name
        localStorage.setItem("scholaris_token", result.token);

        // Pass the name back to App.tsx so the Dashboard says "Hi, [Name]"
        onLoginSuccess(result.name || "Learner");

        setView("dashboard");
      } else {
        // FAIL: Show the error message from your backend
        setServerError(result.message || "Invalid credentials");
      }
    } catch (error) {
      setServerError("Connection failed. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col px-8 pt-12 pb-10 h-full w-full bg-white font-sans">
      <button
        onClick={() => setView("landing")}
        className="mb-10 w-fit active:opacity-50 outline-none"
      >
        <ChevronLeft size={30} className="text-[#BC00B1]" strokeWidth={3} />
      </button>

      <div className="text-center mb-10">
        <h2 className="text-[38px] font-black text-gray-900 leading-tight">
          Welcome Back!
        </h2>
        <p className="text-gray-500 font-bold">Login to your account</p>

        {/* Error Message Display */}
        {serverError && (
          <p className="text-red-500 text-xs font-black mt-4 uppercase tracking-widest animate-pulse">
            {serverError}
          </p>
        )}
      </div>

      <div className="flex flex-col space-y-5">
        <div className="flex items-center border-[1.5px] border-gray-200 rounded-xl px-4 py-[14px] bg-white shadow-sm focus-within:border-[#BC00B1] transition-all">
          <Mail size={22} className="text-[#22c55e] mr-3" />
          <input
            type="email"
            placeholder="Email"
            className="w-full outline-none text-[16px] font-semibold text-gray-800 bg-transparent"
            value={loginData.email}
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
          />
        </div>

        <div className="flex items-center border-[1.5px] border-gray-200 rounded-xl px-4 py-[14px] bg-white shadow-sm focus-within:border-[#BC00B1] transition-all">
          <Lock size={22} className="text-[#22c55e] mr-3" />
          <input
            type="password"
            placeholder="Password"
            className="w-full outline-none text-[16px] font-semibold text-gray-800 bg-transparent"
            value={loginData.pass}
            onChange={(e) =>
              setLoginData({ ...loginData, pass: e.target.value })
            }
          />
        </div>
      </div>

      <div className="flex items-center mt-5">
        <input
          type="checkbox"
          id="remember"
          checked={rememberMe}
          className="w-5 h-5 border-2 border-gray-300 rounded cursor-pointer accent-[#BC00B1]"
          onChange={(e) => setRememberMe(e.target.checked)}
        />
        <label
          htmlFor="remember"
          className="ml-2 text-gray-700 font-bold text-sm cursor-pointer"
        >
          Remember my email address
        </label>
      </div>

      <div className="mt-auto pt-10 flex flex-col items-center">
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-4 rounded-2xl font-black text-lg text-white active:scale-95 transition-all shadow-lg flex justify-center bg-[#BC00B1] disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Login"}
        </button>

        <button
          onClick={() => setView("forgotPassword")}
          className="mt-6 text-[#BC00B1] font-bold text-md active:opacity-60 transition-opacity"
        >
          Forgot Password?
        </button>

        <p className="mt-8 text-gray-900 font-semibold text-sm">
          Don’t have an account?
          <button
            onClick={() => setView("signup")}
            className="W-1/2  cursor-pointer font-black ml-1 text-[#BC00B1] hover:underline bg-transparent"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
