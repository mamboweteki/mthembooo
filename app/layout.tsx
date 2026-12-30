import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Mthembo Engineers & Projects — Construction & Civil Engineering",
    template: "%s — Mthembo Engineers & Projects",
  },
  description:
    "Mthembo Engineers & Projects is a construction and civil engineering practice delivering residential, commercial, industrial and infrastructure works across Zimbabwe and South Africa since 2015.",
  authors: [{ name: "Mthembo Engineers and Projects" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Mthembo Engineers & Projects",
    description: "Engineering, construction and project delivery across Zimbabwe and South Africa.",
    type: "website",
    locale: "en_ZW",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123528",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap"
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
