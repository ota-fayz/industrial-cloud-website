import type { Metadata } from 'next'
import '../styles/globals.scss'
import type { ReactNode } from 'react'
import { inter, jetBrainsMono, monaSans } from '@/constants/fonts'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'

export const metadata: Metadata = {
  title: 'Industrial Cloud',
  description: 'Industrial Cloud - Website',
}

export default function RootLayout({ children}: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetBrainsMono.variable} ${monaSans.variable}`}>
      {children}
      <ToastContainer />
      </body>
    </html>
  )
}
