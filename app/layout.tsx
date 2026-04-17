import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// 1. IMPORT YOUR NAVBAR
import Navbar from "@/components/shared/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Optional: I updated the metadata so the tab title looks professional instead of "Create Next App"
export const metadata: Metadata = {
  title: "Realist | Real Estate Agency",
  description: "Premium real estate and property listings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        
        {/* 2. PLACE NAVBAR AT THE TOP */}
        <Navbar />

        {/* 3. WRAP CHILDREN IN A MAIN TAG (Helps with flex layout) */}
        <main className="flex-1">
          {children}
        </main>

      </body>
    </html>
  );
}