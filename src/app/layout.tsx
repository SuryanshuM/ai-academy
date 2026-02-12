import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";
import Navigation from "@/components/Navigation";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Academy — Learn AI from Scratch",
  description:
    "A free, interactive platform to learn AI fundamentals. No coding required. Master AI concepts through lessons, quizzes, and hands-on exercises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background`}
      >
        <ProgressProvider>
          <Navigation />
          <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">{children}</main>
          <Toaster richColors position="bottom-right" />
        </ProgressProvider>
      </body>
    </html>
  );
}
