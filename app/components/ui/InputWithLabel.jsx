"use client";
import React from "react";

export default function InputWithLabel({
  label,
  name, 
  type = "text",
  error,
  register
}) {
  return (
    <div className="w-full flex flex-col gap-3 font-poppins">
      {label && (
        <label
          htmlFor={name} 
          className="text-lg font-medium text-textMain leading-5"
        >
          {label}
        </label>
      )}
      <input
        id={name}
        type={type}
        placeholder={label}
        {...(register ? register(name) : {})}
        className={`
          w-full px-3 py-2  rounded-md
          bg-transparent text-base text-textMain
          placeholder:text-[#777]
          
          border border-border
          focus-visible:border-transparent
          focus-visible:outline-none
          focus-visible:ring-1 focus-visible:ring-ring
          
          transition-all
        `}
      />

      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}