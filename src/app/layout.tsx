import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { nunito } from "@/lib/fonts";
import "../styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Users Dashboard",
    template: "%s | Users Dashboard",
  },
  description: "Browse and search users with detailed information",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable}`}>
        {children}
      </body>
    </html>
  );
}
