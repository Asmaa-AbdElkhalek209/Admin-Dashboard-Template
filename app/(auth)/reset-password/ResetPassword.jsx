"use client";

import Image from 'next/image'
import React, { useState } from 'react'
import { useRouter } from "next/navigation";
import logoImage from "../../../public/src/images/logo.png"
import eyeIcon from "../../../public/src/images/eye-svgrepo-com.png"

import ImageAuth from '../../../components/ImageAuth'
import toast from "react-hot-toast";
import ResetSuccessToast  from "../ResetSuccessToast"

export default function ResetPassword() {

    const router = useRouter();
    const [show, setShow] = useState({pass: false, confirm: false });

    const handleResetSuccess = (e) => {
      e.preventDefault(); 
      
      toast.custom(
        (t) => (
          <div className="animate-enter">
            <ResetSuccessToast />
          </div>
        ),
        { duration: 0.95 }
      );

      setTimeout(() => {
        router.push("/login");
      }, 1000);
    };

  return (
    <div className='flex bg-[#121212]'>
      <div className='p-6 pr-12 max-w-[764px] w-full h-[935px] flex flex-col justify-between'>
        
        <div>
          <Image src={logoImage} alt='logoImage' width={180} height={88} />

          <div className='mt-5'>
            <h2 className='text-[40px] font-bold text-[#ffffff]'>إعادة تعيين كلمة المرور</h2>

            <form className='flex flex-col gap-20'>
              
              <div className='mt-8 flex flex-col gap-[64px]'>

                {/* PASS */}
                <div className='flex flex-col gap-8'>
                  <label className='text-[24px] font-medium text-[#E0E0E0]'>كلمه المرور</label>
                  <div className='relative'>
                    <input 
                      type={show.pass ? "text" : "password"} 
                      className='text-white w-full max-w-[764px] h-[80px] py-6 px-4 bg-transparent outline-none border-[1.5px] border-[#555]' 
                      placeholder='ادخل كلمه المرور'
                    />
                    <div onClick={() => setShow(prev => ({...prev, pass: !prev.pass}))} 
                         className='absolute left-5 top-[50%] translate-y-[-50%]'>
                      <Image src={eyeIcon} alt='eyeIcon' width={32} height={32}/>
                    </div>
                  </div>
                </div>

                {/* CONFIRM PASS */}
                <div className='flex flex-col gap-8'>
                  <label className='text-[24px] font-medium text-[#E0E0E0]'>تأكيد كلمه المرور</label>
                  <div className='relative'>
                    <input 
                      type={show.confirm ? "text" : "password"} 
                      className='text-white w-full max-w-[764px] h-[80px] py-6 px-4 bg-transparent outline-none border-[1.5px] border-[#555]' 
                      placeholder='ادخل كلمه المرور'
                    />
                    <div onClick={() => setShow(prev => ({...prev, confirm: !prev.confirm}))} 
                         className='absolute left-5 top-[50%] translate-y-[-50%]'>
                      <Image src={eyeIcon} alt='eyeIcon' width={32} height={32}/>
                    </div>
                  </div>
                </div>

              </div>

              <button 
                onClick={handleResetSuccess} 
                className='w-full max-w-[764px] py-2.5 px-4 rounded-[80px] bg-[#9082BB] text-[24px] font-bold text-[#ffffff]'>
                إعادة تعيين كلمة المرور
              </button>
            </form>

          </div>
        </div>

        <p className='text-center text-[#ffffff] text-[20px] font-medium'>
          جميع حقوق الطباعه والنشر محفوظة لشركه هاوس اوف اكسبيرينس © ٢٠٢٥
        </p>

      </div>

      <ImageAuth />
    </div>
  )
}
