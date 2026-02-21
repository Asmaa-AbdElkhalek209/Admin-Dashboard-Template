import React from 'react'

export default function AddBtn({text}) {
  return (
    <>
    <button
     type='submit'
      className="
        flex items-center justify-center gap-2
        px-3 py-1.5 sm:px-4 sm:py-2
        bg-gradient-to-l from-secondary to-primary
        rounded-sm text-white
        cursor-pointer 
        font-poppins font-normal
        text-sm sm:text-base
        transition-all duration-200">
        اضافة   {text}  
    </button>
    </>
  )
}
