import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center space-y-8">
        <h1 className="text-5xl font-bold text-primary">
          HOE CMS
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl">
          نظام إدارة محتوى متطور وسهل الاستخدام
        </p>
        
        <div className="text-sm text-muted-foreground">
          <p>اختر القسم المناسب لك للبدء</p>
        </div>
      </div>
    </main>
  )
}
