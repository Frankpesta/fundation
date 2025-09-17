import type React from "react"
import type { Metadata } from "next"

import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"
import { Suspense } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Hope Haven Children's Home - Transforming Lives Through Love and Care",
  description:
    "Dedicated to providing shelter, education, healthcare, and hope to children in need. Join us in making a difference in young lives.",
  keywords: ["children", "charity", "NGO", "donation", "child welfare", "education", "healthcare"],
  authors: [{ name: "Hope Haven Children's Home" }],
  openGraph: {
    title: "Hope Haven Children's Home",
    description: "Transforming lives through love and care",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            <Navigation />
            {children}
           <Footer />
          </ThemeProvider>
        </Suspense>
      </body>
    </html>
  )
}
