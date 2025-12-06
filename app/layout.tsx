import type React from "react"
import type { Metadata } from "next"
import { Poppins, Syne } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navbar from "@/components/navbar"

const poppins = Poppins({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-body" })
const syne = Syne({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-heading" })

export const metadata: Metadata = {
  title: "GSL Export Ltd - Premium Toy Manufacturing",
  description:
    "Bangladesh's premier sustainable toy export manufacturer. Engineering joy and imagination with world-class craftsmanship.",
    generator: 'v0.app'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${syne.variable} font-body antialiased`}>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
