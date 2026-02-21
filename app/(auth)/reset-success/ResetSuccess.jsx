import React from 'react'
import successImage from "../../../public/src/images/Frame.png"
import Image from 'next/image'
import Link from 'next/link'
export default function ResetSuccess() {
  return (
    <div className='bg-[#121212] min-h-[1080px] flex'>
      <div className='p-6 max-w-[960px] m-auto h-[688px] w-full flex flex-col justify-center items-center gap-[120px]'>
        <div className='flex flex-col gap-[64px]'>
          <h2 className='text-center text-[48px] text-[#FFFFFF] font-bold'>تم إعادة تعيين كلمة المرور بنجاح</h2>
          <p className='max-w-[860px] text-center text-[32px] text-[#B3B3B3] font-medium'>تم تحديث كلمة المرور الخاصة بك بنجاح. يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة</p>
        </div>
        <div>
            <Image src={successImage} alt='successImage' width={224} height={224} />
         </div>
        <button type='submit' className='w-full max-w-[960px] py-2.5 px-4 rounded-[80px] bg-[#9082BB] text-[24px] font-bold text-[#ffffff]'>
            <Link href={"/login"}>العودة تسجيل الدخول</Link>
        </button>
      </div>
    </div>
  )
}
