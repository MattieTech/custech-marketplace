import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Footer } from "@/components/layout/footer";
import { ToastProvider } from "@/components/ui/toast";
import { CampusSecuritySOS } from "@/components/layout/campus-security-sos";
import { AppStartupSplash } from "@/components/layout/app-startup-splash";
import { AiSupportChatbot } from "@/components/layout/ai-support-chatbot";
import { PwaRegister } from "@/components/pwa/pwa-register";
import { PwaInstallPrompt } from "@/components/pwa/pwa-install-prompt";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://custechmarketplace.vercel.app'),
  title: {
    default: "Osara Marketplace - Buy, Sell & Connect Safely",
    template: "%s | Osara Marketplace",
  },
  description: "The official trusted campus marketplace for Confluence University of Science and Technology (CUSTECH) and Osara students. Trade textbooks, gadgets, find campus accommodation, and hire peer services safely with escrow protection.",
  keywords: ["Osara Marketplace", "CUSTECH", "Confluence University", "Osara", "campus marketplace", "student buying and selling", "campus housing", "student services", "escrow", "Kogi state"],
  authors: [{ name: "Osara Marketplace Team" }],
  creator: "Osara Marketplace",
  publisher: "Osara Marketplace",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://custechmarketplace.vercel.app',
    siteName: "Osara Marketplace",
    title: "Osara Marketplace - Buy, Sell & Connect Safely",
    description: "The trusted campus marketplace for Osara & CUSTECH students. Trade safely with verified student badges and campus escrow protection.",
    images: [
      {
        url: '/og-image.png',
        width: 1024,
        height: 1024,
        alt: 'Osara Marketplace Logo',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Osara Marketplace - Campus Commerce & Student Services",
    description: "The secure, escrow-backed marketplace built exclusively for Osara & CUSTECH campus.",
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/icon-192.png',
    apple: '/apple-touch-icon.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Osara Market',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#059669",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className={`${inter.className} antialiased bg-white text-gray-900 min-h-screen flex flex-col`}>
        <PwaRegister />
        <AppStartupSplash />
        <ToastProvider>
          <Header />
          <main className="flex-1 pb-20 md:pb-0">
            {children}
          </main>
          <Footer />
          <MobileNav />
          <CampusSecuritySOS />
          <AiSupportChatbot />
          <PwaInstallPrompt />
        </ToastProvider>
      </body>
    </html>
  );
}
