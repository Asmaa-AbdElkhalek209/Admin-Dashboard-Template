"use client";
import React from 'react'

export default function TextareaFiled({ 
  name,
  label,
  register,
  error 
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
    
      <textarea
        id={name}
        placeholder="اكتب وصف مختصر...."
        {...(register ? register(name) : {})}
        className={`
          w-full px-3 py-7 rounded-md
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
  ) 
}