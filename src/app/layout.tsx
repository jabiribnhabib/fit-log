import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlanProvider from "@/context/PlanContext";
import { Toaster } from "react-hot-toast";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FitLog | Your Fitness Companion",
  description: "Track your workouts and build a healthier lifestyle.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#0b0c0e] container mx-auto flex flex-col font-body">
        <PlanProvider>
        <nav>
          <Navbar />
        </nav>
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster position="top-right"/>
        </PlanProvider>
      </body>
    </html>
  );
}
