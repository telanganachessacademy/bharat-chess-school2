import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import "./globals.css"

export const metadata: Metadata = {
  title: "Bharat Chess School - Professional Chess Training & Championships",
  description:
    "Bharat Chess School (BCS) offers premier FIDE-certified chess coaching, tournaments, grandmaster masterclasses, and online classes across India and globally. Contact: bharatchessschool@gmail.com | +91 9864646481",
  generator: "Bharat Chess School",
  keywords: [
    "Bharat Chess School",
    "Bharat Chess Academy",
    "Chess School India",
    "FIDE Rated Chess Coaches",
    "Online Chess Coaching",
    "Chess Tournaments India",
    "Chess Training Hyderabad",
    "Grandmaster Masterclass"
  ],
  authors: [{ name: "Bharat Chess School" }],
  openGraph: {
    title: "Bharat Chess School - Premier Chess Institution",
    description: "FIDE Certified Chess Training, Grandmaster Faculty & Tournaments at Bharat Chess School.",
    images: ["/logo.png"],
    siteName: "Bharat Chess School",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/logo.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SportsOrganization",
              name: "Bharat Chess School",
              alternateName: "Bharat Chess Academy",
              url: "https://www.bharatchessschool.com",
              logo: "https://www.bharatchessschool.com/logo.png",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-9864646481",
                contactType: "Customer Support",
                email: "bharatchessschool@gmail.com",
                areaServed: "IN",
                availableLanguage: ["English", "Hindi", "Telugu"],
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Kothapet",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                postalCode: "500035",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased bg-slate-50 text-slate-900`}>
        <Header />
        <Suspense fallback={null}>{children}</Suspense>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
