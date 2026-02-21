"use client";

import Image from "next/image";
import Link from "next/link";
import successImage from "../../public/src/images/Frame.png";

export default function ResetSuccessToast() {
  return (
    <div className="relative bg-[#121212] rounded-2xl p-10 w-[650px] text-center text-white flex flex-col gap-10">
        <div className="absolute inset-0 bg-[#322E411A]"></div>

      <div className="flex flex-col gap-6">
        <h2 className="text-[32px] font-bold">
          تم إعادة تعيين كلمة المرور بنجاح
        </h2>

        <p className="text-[22px] text-[#B3B3B3]">
          تم تحديث كلمة المرور الخاصة بك بنجاح. يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة
        </p>
      </div>

      <Image
        src={successImage}
        alt="success"
        width={180}
        height={180}
        className="mx-auto"
      />

      <Link
        href="/login"
        className="w-full py-3 rounded-[80px] bg-[#9082BB] text-[20px] font-bold"
      >
        العودة لتسجيل الدخول
      </Link>
    </div>
  );
}
