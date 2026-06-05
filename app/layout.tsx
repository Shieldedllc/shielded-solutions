import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shielded.solutions"),
  title: {
    default:
      "Shielded Solutions | Security Systems & Installation in Oregon & Washington",
    template: "%s | Shielded Solutions",
  },
  description:
    "Licensed security professionals providing fire alarm, intrusion detection, access control, surveillance, networking, and communication systems for homes and businesses across Western Oregon and Southern Washington.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Shielded Solutions",
    url: "https://shielded.solutions",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
