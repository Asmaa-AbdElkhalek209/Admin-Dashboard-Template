"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import logoImage from "../../../public/src/images/logo.png"
import faceIcon from "../../../public/src/images/facebook-svgrepo-com.png"
import googleIcon from "../../../public/src/images/google-color-svgrepo-com.png"
import appleIcon from "../../../public/src/images/apple-173-svgrepo-com.png"
import eyeIcon from "../../../public/src/images/eye-svgrepo-com.png"
import Link from 'next/link'
import ImageAuth from "../../../components/ImageAuth"

export default function Login() {

    const [showPass , setShowPass] = useState(false)
    const [showCheck , setShowCheck] = useState(false)
  return (
    <>
        <div className='flex bg-[#121212]'>
            <div className='p-6 pr-12 w-full max-w-[764px] h-[1014px] flex flex-col gap-[64px]'>
                <div>
                    <Image src={logoImage} alt='logoImage' width={180} height={88} />
                    <div className='mt-5'>
                        <h2 className='text-[40px] font-bold text-[#ffffff]'>تسجيل الدخول</h2>
                        <form>
                            <div className='mt-5 flex flex-col gap-[64px]'>
                                <div className='flex flex-col gap-8'>
                                    <label className='text-[24px] font-medium text-[#E0E0E0]'>البريد الالكتروني</label>
                                    <input autoComplete='off' type='email' className='w-full max-w-[764px] h-[80px] text-white py-6 px-4 rounded-[8px] bg-transparent focus:bg-transparent autofill:bg-transparent outline-none border-[1.5px] border-[#555555] placeholder:text-[#707070] placeholder:font-normal placeholder:text-[20px]' placeholder='ادخل البريد الالكتروني'/>
                                </div>
                                <div className='flex flex-col gap-8'>
                                    <label className='text-[24px] font-medium text-[#E0E0E0]'>كلمه المرور</label>
                                    <div className='relative'>
                                        <input type={`${showPass ? "text" : "password"}`} className='w-full max-w-[764px] h-[80px] text-white py-6 px-4 bg-transparent focus:bg-transparent autofill:bg-transparent rounded-[8px] outline-none border-[1.5px] border-[#555555]  placeholder:text-[#707070] placeholder:font-normal placeholder:text-[20px]' placeholder='ادخل كلمه المرور'/>
                                        <div onClick={()=> setShowPass(!showPass)} className='absolute left-5 top-[50%] translate-y-[-50%]'>
                                            <Image src={eyeIcon} alt='eyeIcon' width={32} height={32} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='mt-6 flex justify-between items-center'>
                                <Link className='text-[20px] font-bold text-[#9082BB] underline' href={"/forgot-password"}>نسيت كلمه المرور</Link>
                                <div className='flex items-center gap-2'>
                                    <span className='text-[#E0E0E0] font-medium text-[20px]'>تذكرني</span>
                                    <div onClick={()=> setShowCheck(!showCheck)}  className='cursor-pointer w-8 h-8 border-[2px] border-[#9082BB] rounded-[4px] bg-[#121212] flex items-center justify-center'>
                                        {showCheck ? (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check"><path d="M20 6 9 17l-5-5"/></svg>) : ""}
                                    </div>
                                </div>
                            </div>
                            <button type='submit' className='mt-20 w-full max-w-[764px] py-2.5 px-4 rounded-[80px] bg-[#9082BB] text-[24px] font-bold text-[#ffffff]'>تسجيل الدخول</button>
                        </form>
                        <div className='flex items-center mt-4'>
                            <div className='flex-1 border-t-[1px] border-[#555555]'></div>
                            <p className='px-2 text-[#E0E0E0] text-[20px] font-normal'>او مع</p>
                            <div className='flex-1 border-t-[1px] border-[#555555]'></div>
                        </div>
                        <div className='flex justify-center items-center gap-6 mt-8'>
                            <button className='cursor-pointer'>
                                <Image src={appleIcon} alt='appleIcon' width={45} height={45} />
                            </button>
                            <button className='cursor-pointer'>
                                <Image src={googleIcon} alt='googleIcon' width={45} height={45} />
                            </button>
                            <button className='cursor-pointer'>
                                <Image src={faceIcon} alt='faceIcon' width={45} height={45} />
                            </button>
                        </div>
                    </div>
                </div>
                <div>
                    <p className='text-center text-[#ffffff] text-[20px] font-medium'>جميع حقوق الطباعه والنشر محفوظة لشركه هاوس اوف اكسبيرينس © ٢٠٢٥</p>
                </div>
            </div>
            <ImageAuth />
        </div>
    </>
  )
}
