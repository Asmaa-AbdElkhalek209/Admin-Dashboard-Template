import React from 'react'

export default function layout({children}) {
  return (
     <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
