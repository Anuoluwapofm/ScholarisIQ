import React, { useState } from "react";
import { ViewType } from "../App";
import {
  ChevronLeft,
  User,
  Mail,
  Lock,
  LockKeyholeOpen,
  Loader2,
} from "lucide-react";
import BrandHeader from "../components/BrandHeader";

interface SignupProps {
  setView: (v: ViewType) => void;
  setFormData: any;
}

const Signup = ({
  setView,
  setFormData: updateGlobalFormData,
}: SignupProps) => {
  const [loading, setLoading] = useState(false);
  const [localData, setLocalData] = useState({
    name: "",
    email: "",
    pass: "",
    confirmPass: "", // Added confirmPass
  });

  // Check if passwords match and are not empty
  const passwordsMatch =
    localData.pass !== "" && localData.pass === localData.confirmPass;

  const handleSignUp = async () => {
    if (!localData.name || !localData.email || !localData.pass) {
      alert("Please fill in all fields");
      return;
    }
    if (localData.pass !== localData.confirmPass) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        "https://scholarisiq.onrender.com/api/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: localData.name,
            email: localData.email,
            password: localData.pass,
          }),
        },
      );
      const result = await response.json();
      if (response.ok) {
        updateGlobalFormData({
          name: localData.name,
          email: localData.email,
          pass: localData.pass,
        });
        if (result.token) localStorage.setItem("scholaris_token", result.token);
        setView("whyScholaris");
      } else {
        alert(result.message || "Something went wrong.");
      }
    } catch (error) {
      alert("Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white md:bg-gray-50 font-sans flex justify-center overflow-y-auto">
      <main className="w-full md:max-w-[1140px] md:my-10 bg-white md:rounded-[40px] md:shadow-2xl md:border md:border-gray-100 flex flex-col md:flex-row overflow-hidden min-h-screen md:min-h-[700px]">
        {/* LEFT PANEL */}
        <div className="hidden md:flex md:w-1/2 bg-[#BC00B1] p-16 flex-col justify-center text-white">
          <h1 className="text-5xl font-black mb-6 leading-tight">
            Your Coding Journey Starts Here.
          </h1>
          <p className="text-xl font-bold opacity-90 leading-relaxed">
            Join thousands of learners and master frontend development.
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full md:w-1/2 flex flex-col px-8 pt-12 pb-10">
          <button
            onClick={() => setView("landing")}
            className="mb-6 w-fit active:scale-90 transition-transform"
          >
            <ChevronLeft size={30} className="text-[#BC00B1]" strokeWidth={3} />
          </button>

          <BrandHeader />
          <h2 className="text-[32px] md:text-[40px] font-black text-gray-900 mb-8 leading-tight text-center">
            Create Account
          </h2>

          <div className="flex flex-col space-y-4 max-w-sm mx-auto w-full">
            {/* Standard Fields */}
            <div className="flex items-center border-[1.5px] border-gray-100 rounded-2xl px-4 py-[16px] bg-gray-50 focus-within:border-[#BC00B1] focus-within:bg-white transition-all shadow-sm">
              <User size={20} className="text-[#16B9C5] mr-3" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full outline-none font-black text-gray-800 bg-transparent"
                value={localData.name}
                onChange={(e) =>
                  setLocalData({ ...localData, name: e.target.value })
                }
              />
            </div>

            <div className="flex items-center border-[1.5px] border-gray-100 rounded-2xl px-4 py-[16px] bg-gray-50 focus-within:border-[#BC00B1] focus-within:bg-white transition-all shadow-sm">
              <Mail size={20} className="text-[#16B9C5] mr-3" />
              <input
                type="email"
                placeholder="Email"
                className="w-full outline-none font-black text-gray-800 bg-transparent"
                value={localData.email}
                onChange={(e) =>
                  setLocalData({ ...localData, email: e.target.value })
                }
              />
            </div>

            {/* Password Field */}
            <div className="flex items-center border-[1.5px] border-gray-100 rounded-2xl px-4 py-[16px] bg-gray-50 focus-within:border-[#BC00B1] focus-within:bg-white transition-all shadow-sm">
              <div className="mr-3 text-[#16B9C5]">
                {/* Padlock opens when passwords match */}
                {passwordsMatch ? (
                  <LockKeyholeOpen
                    size={20}
                    className="text-green-500 animate-in zoom-in duration-300"
                  />
                ) : (
                  <Lock size={20} />
                )}
              </div>
              <input
                type="password"
                placeholder="Password"
                className="w-full outline-none font-black text-gray-800 bg-transparent"
                value={localData.pass}
                onChange={(e) =>
                  setLocalData({ ...localData, pass: e.target.value })
                }
              />
            </div>

            {/* Confirm Password Field */}
            <div
              className={`flex items-center border-[1.5px] rounded-2xl px-4 py-[16px] transition-all shadow-sm ${passwordsMatch ? "border-green-100 bg-green-50/30" : "border-gray-100 bg-gray-50"}`}
            >
              <Lock
                size={20}
                className={`${passwordsMatch ? "text-green-500" : "text-[#16B9C5]"} mr-3`}
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full outline-none font-black text-gray-800 bg-transparent"
                value={localData.confirmPass}
                onChange={(e) =>
                  setLocalData({ ...localData, confirmPass: e.target.value })
                }
              />
            </div>
          </div>

          <div className="mt-auto pt-10 flex flex-col items-center max-w-sm mx-auto w-full">
            <button
              onClick={handleSignUp}
              disabled={loading || (localData.pass !== "" && !passwordsMatch)}
              className={`w-full text-white py-4 rounded-2xl font-black text-lg active:scale-95 transition-all flex justify-center items-center shadow-lg ${passwordsMatch ? "bg-[#BC00B1]" : "bg-gray-300 opacity-50"}`}
            >
              {loading ? <Loader2 className="animate-spin" /> : "Sign Up"}
            </button>
            <p className="mt-6 text-sm font-bold text-gray-400">
              Already have an account?{" "}
              <button
                onClick={() => setView("login")}
                className="cursor-pointer font-black text-[#BC00B1] hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Signup;
