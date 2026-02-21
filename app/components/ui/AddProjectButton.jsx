"use client";

import React from "react";
import { Plus } from "lucide-react";

export default function AddProjectButton({onOpen,nameTable}) {
  return (
    <button
      onClick={onOpen}
      className="
        flex items-center justify-center gap-2
        px-3 py-1.5 sm:px-4 sm:py-2
        border-2 border-primary bg-transparent
        rounded-sm
        cursor-pointer text-primary
        font-poppins font-normal
        text-sm sm:text-base
        transition-all duration-200
      "
    >
      <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
      إضافة  {nameTable}
    </button>
  );
}
