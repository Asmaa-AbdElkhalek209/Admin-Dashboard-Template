import React from 'react'

export default function CanselBtn({CloseFormModal}) {
  return (
    <>
    <button
      onClick={CloseFormModal}
      className="
        flex items-center justify-center gap-2 bg-background4
        px-3 py-1.5 sm:px-4 sm:py-2 
        border border-border text-textMain
        rounded-sm
        cursor-pointer
        font-poppins font-normal
        text-sm sm:text-base
        transition-all duration-200">
       الغاء 
    </button>
      
    </>
  )
}
