import type { Metadata } from 'next'
import './globals.css'
import { Sora } from 'next/font/google'

const sora = Sora({ subsets: ['latin'], weight: ['300','400','500','600','700','800'] })

export const metadata: Metadata = {
  title: 'kotiba ? Logo Studio',
  description: 'Professional logo generator for kotiba',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }]
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={sora.className + ' bg-gray-50 text-gray-900 antialiased'}>
        {children}
      </body>
    </html>
  )
}
