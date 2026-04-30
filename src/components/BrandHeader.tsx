import React from "react";
import BulbImg from "../assets/bulb_logo.png";

const BrandHeader = () => {
  return (
    <div className="flex flex-col items-center mb-10 w-full shrink-0">
      <div className="flex items-center gap-2">
        {/* Logo Image */}
        <img src={BulbImg} alt="Logo" className="w-14 h-auto" />

        {/* Text Logo Area */}
        <div className="flex flex-col items-center">
          <h1 className="text-3xl font-black tracking-tight leading-none">
            <span className="text-[#BC00B1]">Scholaris</span>
            <span className="text-[#16B9C5]">IQ</span>
          </h1>

          {/* Tagline with Gold Lines */}
          <div className="flex items-center w-full mt-1">
            <div className="h-[1px] flex-grow bg-[#E8B931]" />
            <span className="px-1 text-[8px] font-bold text-[#E8B931] uppercase tracking-tighter whitespace-nowrap">
              Unlock Your IQ
            </span>
            <div className="h-[1px] flex-grow bg-[#E8B931]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandHeader;
