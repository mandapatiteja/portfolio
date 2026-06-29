import { LayoutWithHeader } from "@/components/layout/layout-with-header"
import { ThemeProvider } from "@/components/theme-provider"
import "@/styles/globals.css"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata } from "next"

import { Exo_2 } from "next/font/google"

const exo2 = Exo_2({
  subsets: ["latin", "vietnamese", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-exo2",
})

export const metadata: Metadata = {
  title: "Teja Mandapati | Computer Science Engineering Student Portfolio",
  description:
    "Explore Teja Mandapati's portfolio featuring full stack development, Java, MERN stack, and AI-focused projects, skills, internships, and certifications.",
  keywords: [
    "Teja Mandapati",
    "Computer Science Engineering Student",
    "Java Full Stack Developer",
    "AI Enthusiast",
    "MERN Stack",
    "Full Stack Development",
    "Software Engineering Portfolio",
    "React Developer",
    "India Developer",
  ],
  openGraph: {
    title: "Teja Mandapati | Computer Science Engineering Student Portfolio",
    description:
      "Discover Teja Mandapati's projects, technical skills, internships, certifications, and developer-focused portfolio experience.",
    url: "#",
    type: "website",
    images: [
      {
        url: "https://voocgavdbpy2gucg.public.blob.vercel-storage.com/open-graph-6fkPvt3jl60AhDWy2pPhfp3PKoZPrZ.png",
        width: 1200,
        height: 630,
        alt: "Teja Mandapati - Computer Science Engineering Student Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Teja Mandapati | Computer Science Engineering Student Portfolio",
    description:
      "Explore Teja Mandapati's portfolio with full stack, MERN stack, and AI-oriented work.",
    images: [
      "https://voocgavdbpy2gucg.public.blob.vercel-storage.com/open-graph-6fkPvt3jl60AhDWy2pPhfp3PKoZPrZ.png",
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${exo2.variable} antialiased scroll-smooth w-full max-w-dvw overflow-x-hidden`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <LayoutWithHeader>{children}</LayoutWithHeader>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
