import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ClientEffects from "@/components/ClientEffects";
import ChatWidget from "@/components/ChatWidget";
import {
  ADSENSE_CLIENT,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Choose your exact kayak paddle length (cm) from your height, kayak width, seat height, and paddling style. Backed by Werner, Aqua Bound, Bending Branches & Carlisle charts for recreational, fishing, and inflatable kayaks.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: SITE_DOMAIN,
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Calculate your exact kayak paddle length using manufacturer sizing charts for recreational, elevated-seat fishing, inflatable, and touring kayaks.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Kayak paddle length calculator, elevated seat sizing guides, and adjustable vs fixed-length paddle comparisons.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${mono.variable}`}>
      <head>
        <Script
          id="adsense-auto-ads"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen bg-[#f6f8fa] text-[#0a1824] antialiased">
        <SmoothScroll />
        <ClientEffects />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
