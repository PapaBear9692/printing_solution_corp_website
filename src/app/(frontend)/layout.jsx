import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { PageTransitionWrapper } from '@/components/PageTransitionWrapper'
import { DesignedBackground } from '@/components/DesignedBackground'
import { generateThemeCSS } from '@/lib/generateThemeCSS'

import './globals.css'

async function getThemeData() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}/api/globals/theme`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return null
    const data = await res.json()
    return data
  } catch {
    return null
  }
}

export const metadata = {
  title: {
    default: 'SPSL — Bangladesh\'s #1 Printing Technology Partner',
    template: '%s | SPSL',
  },
  description:
    'SPSL delivers office printers, production presses, wide-format, barcode, and managed print services across Bangladesh. 12 years. 9 branches. 12 world-leading brands.',
}

export default async function RootLayout({ children }) {
  const themeData = await getThemeData()
  const themeCSS = generateThemeCSS(themeData)

  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCSS }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <DesignedBackground />
        <Navbar />
        <main className="flex-1 flex flex-col">
          <PageTransitionWrapper>{children}</PageTransitionWrapper>
        </main>
        <Footer />
      </body>
    </html>
  )
}
