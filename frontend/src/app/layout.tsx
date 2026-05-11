import type { Metadata } from "next";
import { Righteous, DM_Sans } from "next/font/google";
import "./globals.css";

const righteous = Righteous({
  weight: "400",
  variable: "--font-righteous",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Let's Go! — Group Travel Planning",
  description:
    "Stop drowning in group chats. Let's Go brings your whole crew together — AI-powered trip ideas, real-time planning, and zero drama.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${righteous.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full font-body bg-bg text-text">{children}</body>
    </html>
  );
}
