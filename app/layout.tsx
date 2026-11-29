import { Baloo_2, Nunito } from "next/font/google"
import type { Metadata, Viewport } from "next"

import "./globals.css"
import { getPublicConfig } from "@/lib/config/repository"
import { cn } from "@/lib/utils"

const baloo = Baloo_2({ subsets: ["latin"], variable: "--font-baloo" })
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" })

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getPublicConfig()
  return {
    title: { default: site.name, template: `%s | ${site.name}` },
    description:
      site.tagline ||
      "Put your photo in your org's frame and get a ready-to-post caption.",
    icons: { icon: "/icon.ico" },
  }
}

export const viewport: Viewport = {
  themeColor: "#f3f7fe",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(baloo.variable, nunito.variable)}
    >
      <body>{children}</body>
    </html>
  )
}
