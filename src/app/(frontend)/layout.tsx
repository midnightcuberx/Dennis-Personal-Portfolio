import React from 'react'
import { Cormorant_Garamond } from 'next/font/google'
import SkyBackground from '@/components/Sky/SkyBackground'
import './styles.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata = {
  description: "Dennis Hu's Personal Portfolio website",
  title: 'Dennis Hu',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" className={cormorant.variable}>
      <body>
        <SkyBackground />
        <main>{children}</main>
      </body>
    </html>
  )
}
