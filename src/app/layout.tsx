import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: { default: 'BuilderPlus', template: '%s | BuilderPlus' },
  description: 'Plataforma SaaS para constructoras inmobiliarias',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-slate-50">
        {children}
        <Toaster position="bottom-right" toastOptions={{
          style: { background: '#0F2027', color: '#fff', borderRadius: '10px', fontSize: '13px' },
          success: { iconTheme: { primary: '#14B8A6', secondary: '#fff' } },
        }} />
      </body>
    </html>
  )
}
