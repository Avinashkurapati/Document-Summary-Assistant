import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ToastProvider } from "@/components/ui/toast";
import { CommandPalette } from "@/components/ui/command-palette";
import { ClientScene } from "@/components/3d/ClientScene";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AuraDoc AI — Intelligent Document Summary & Quality Studio",
  description:
    "Production-grade AI document summarization, Tesseract OCR, and editorial critique in a VisionOS liquid glass aesthetic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} font-sans min-h-screen flex flex-col relative`}>
        <ToastProvider>
          {/* Instant Non-blocking 3D WebGL Background */}
          <ClientScene />

          {/* Floating Command Palette (Cmd+K) */}
          <CommandPalette />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main App Content */}
          <main className="flex-1 pt-24 pb-12">{children}</main>

          {/* Footer */}
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
