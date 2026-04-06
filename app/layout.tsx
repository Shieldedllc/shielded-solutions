import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shielded Solutions | Security Systems & Installation",
    template: "%s | Shielded Solutions",
  },
  description:
    "Licensed security professionals providing fire alarm, intrusion detection, access control, surveillance, networking, and communication systems for homes and businesses.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Shielded Solutions",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
