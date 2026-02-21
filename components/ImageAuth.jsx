import Image from "next/image";
export default function ImageAuth() {
  return (
    <div className='w-[980px] relative'>
        <Image
          src="/src/images/login.jpg"
          alt='loginImage'
          width={980}
          height={1080}
          className='w-full h-[97%] object-cover'
        />
        
        <div className="absolute inset-0 bg-[#322E411A]"></div>
        <div className='absolute bottom-16 right-6'>
            <h1 className='text-[56px] font-bold text-[#ffffff]'>أهلاً بعودتك</h1>
            <p className='mt-3 text-[32px] font-medium text-[#E0E0E0]'>سجّل الدخول للوصول إلى لوحة التحكم وإدارة العمليات</p>
        </div>
    </div>
  )
}
