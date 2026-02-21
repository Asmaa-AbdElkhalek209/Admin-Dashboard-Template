"use client";
import React from "react";
import ArrowUp from './../icons/ArrowUp';

export default function ExportPdf() {
  return (
    <button className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-l from-secondary to-primary text-white/90 
      rounded-sm font-poppins font-normal text-sm sm:text-base md:text-base transition-all duration-200 hover:opacity-90">
      <ArrowUp />
      اصدار التقارير
    </button>
  );
}
