import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
import { Toaster } from 'react-hot-toast';


export const metadata = {
  title: 'HOE CMS',
  description: 'نظام إدارة محتوى متطور وسهل الاستخدام',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={inter.className}>
        {children}
        <Toaster position="top-center"/>
      </body>
    </html>
  )
}
