"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export default function Otp() {
  const length = 6;
  const [otp, setOtp] = useState(Array(6).fill(""));
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  return (
    <div className="bg-[#121212] h-screen flex">
      <div className="p-6 max-w-[960px] m-auto h-full w-full flex flex-col justify-center items-center gap-[40px]">
        <div className="flex flex-col justify-center items-center gap-5">
          <div className="w-[200px] h-[200px] rounded-full border-8 border-[#8351FF] flex justify-center items-center">
            <div className="w-[160px] h-[160px] rounded-full border-8 border-[#8351FF] text-[#FFFFFF] font-bold text-[50px] flex justify-center items-center">
              OTB
            </div>
          </div>
          <h2 className="text-[32px] text-[#ffffff] font-semibold text-center">
            Verify OTP
          </h2>
          <p className="text-base md:text-[22px] text-[#B3B3B3] text-center">
            Enter the 6-digit code sent to +91 8888888888
          </p>
        </div>
        <form className="flex flex-col justify-center items-center gap-[40px]">
        <div className="flex flex-col justify-center items-center gap-5">
          <div className="flex gap-2">
            {otp.map((value, i) => (
              <input
                key={i}
                ref={(el) => (inputsRef.current[i] = el)}
                value={value}
                onChange={(e) => handleChange(e.target.value, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                maxLength={1}
                className="
            w-10 h-14 
            border border-[#B3B3B3] rounded-xl 
            text-center text-xl 
            focus:border-[#8351FF] focus:outline-none
          "
              />
            ))}
          </div>
          <h3 className="text-[22px] text-[#B3B3B3]">Don{"'"}t recive code? <span className="text-[#8351FF]">Resend OTP</span></h3>
        </div>
        <button type="submit" className='w-full max-w-[960px] py-2.5 px-4 rounded-[80px] bg-[#9082BB] text-[24px] font-bold text-[#ffffff]'>Verify OTP</button>
        </form>
      </div>
    </div>
  );
}
