import type { Metadata } from 'next'
import './globals.css'
import { IBM_Plex_Sans } from 'next/font/google'

const ibm = IBM_Plex_Sans({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: 'TechNova Store | متجر التقنية الحديثة',
  description: 'متجر إلكتروني حديث للتقنية والأجهزة الذكية',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={ibm.className}>
        {children}
      </body>
    </html>
  )
}