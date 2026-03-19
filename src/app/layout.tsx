/**
 * ROOT LAYOUT
 *
 * In MERN React, you had App.js wrapping everything.
 * This is the same — it wraps EVERY page in your app.
 *
 * layout.tsx files in Next.js are like "wrapper" components.
 * The {children} is whatever page the user is currently viewing.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ConfirmProvider } from "@/components/ui/confirm-modal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GolfGives — Play Golf. Win Prizes. Give Back.",
  description:
    "A subscription platform combining golf performance tracking, monthly prize draws, and charitable giving.",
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
        <ConfirmProvider>{children}</ConfirmProvider>
      </body>
    </html>
  );
}
