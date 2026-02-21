import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import logoImage from "../../../public/src/images/logo.png"
import ImageAuth from '../../../components/ImageAuth'



export default function ForgetPassword() {
  return (
    <>
    <div className='flex bg-[#121212]'>
                <div className='p-6 pr-12 max-w-[764px] w-full h-[935px] flex flex-col justify-between'>
                    <div>
                        <Image src={logoImage} alt='logoImage' width={180} height={88} />
                        <div className='mt-5'>
                            <div className='flex flex-col gap-12'>
                                <h2 className='text-[40px] font-bold text-[#ffffff]'>نسيت كلمه المرور </h2>
                                <p className='text-[24px] text-[#B3B3B3] font-medium'>لا تقلق — أدخل بريدك الإلكتروني المسجل وسنساعدك على استعادة الوصول بأمان</p>
                            </div>
                            <form className='mt-8 flex flex-col gap-20'>
                                <div className='flex flex-col gap-8'>
                                    <label className='text-[24px] font-medium text-[#E0E0E0]'>البريد الالكتروني</label>
                                    <input autoComplete='off' type='email' className='w-full max-w-[764px] h-[80px] text-white py-6 px-4 rounded-[8px] bg-transparent focus:bg-transparent autofill:bg-transparent outline-none border-[1.5px] border-[#555555] placeholder:text-[#707070] placeholder:font-normal placeholder:text-[20px]' placeholder='ادخل البريد الالكتروني'/>
                                </div>
                                <button type='submit' className='w-full max-w-[764px] py-2.5 px-4 rounded-[80px] bg-[#9082BB] text-[24px] font-bold text-[#ffffff]'>
                                    <Link href={"/reset-password"}>التالي</Link>
                                </button>
                            </form>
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
