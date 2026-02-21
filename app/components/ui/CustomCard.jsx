"use client";
import React from "react";
import { ArrowUp } from "lucide-react";

export default function CustomCard({ label, count, percentage, color, icon }) {
  return (
    <div
      className="
        relative overflow-hidden
        flex flex-col gap-3
        w-full md:w-[45%] xl:w-[32%] h-44
        rounded-2xl bg-[#322E41] text-white font-poppins
        p-6
      "
    >
      <div className="flex items-center justify-between w-full">
        {/* Count + Label */}
        <div className="flex flex-col items-start">
          <span className="text-xl md:text-2xl font-medium">{count}</span>
          <span className="text-[#E0E0E0] text-sm md:text-base">{label}</span>
        </div>

        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-[#F4F3F8] flex items-center justify-center relative z-10">
          {icon}
        </div>
      </div>

      {/* Percentage */}
      <div className="flex items-center gap-2 mt-2 text-sm md:text-base">
        <p className="font-bold" style={{ color }}>{percentage}</p>
        <ArrowUp className="w-3 h-3" style={{ color }} />
        <p className="text-[#E0E0E0]">هذا الشهر</p>
      </div>

      {/* Background Circles */}
      <div className="absolute -top-8 -left-4 w-28 h-28 bg-[#9799A78F]/65 rounded-full"></div>
      <div className="absolute top-2 -left-8 w-28 h-28 bg-[#F4F3F866]/40 rounded-full"></div>
    </div>
  );
}
