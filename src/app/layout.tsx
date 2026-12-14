import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Geist_Mono, Instrument_Serif } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-yazanalshareef.vercel.app"),
  title: "Yazan Alshareef | AI + Data Builder",
  description: "Portfolio of Yazan Alshareef: data, automation, and AI apps built with AI-native workflows.",
  openGraph: {
    title: "Yazan Alshareef | AI + Data Builder",
    description: "Data, automation, and AI apps. Computer Science (AI and ML) student in Adelaide.",
    images: [{ url: "/yazan.jpg", width: 2000, height: 1333, alt: "Portrait of Yazan Alshareef" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
