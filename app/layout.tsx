import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import TopBar from "@/components/common/Header/TopBar";
import Navbar from "@/components/common/Header/Navbar";
// import NoticeBar from "@/components/common/Header/NoticeBar";
import { AuthAppProvider } from "@/context/AuthAppContext";

import "./globals.css";
import { FontSizeProvider } from "@/context/FontSizeContext";
// ❌ `framer-motion/remix` import hata diya (neeche reason hai)

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MPEZ Consent Management System",
  description: "MPEZ Consent Management Portal",
};

export default function RootLayout({children,}: {children: React.ReactNode;}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* <body className="min-h-full min-w-4xl flex flex-col"> */}
      <body className="min-h-screen w-full min-w-0 flex flex-col overflow-x-hidden">
        {/* Provider TopBar/Navbar ko bhi cover karta hai, taaki wahan bhi useAppAuth() chale */}

      <FontSizeProvider>
        <AuthAppProvider>
          {/* Sticky Header */}
          <div className="sticky top-0 z-50 w-full shrink-0">
            <TopBar />
            <Navbar />
          </div>
          {/* <NoticeBar /> */}
          <main className="flex-1">{children}</main>
        </AuthAppProvider>
        </FontSizeProvider>
      </body>
    </html>
  );
}
