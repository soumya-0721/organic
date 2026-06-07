import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NatureBackground from "@/components/NatureBackground";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Organic Roots — From Soil To Soul",
    template: "%s | Organic Roots",
  },
  description:
    "Organic Roots is a premium organic lifestyle brand bringing nature's finest harvest directly to your table. Pure honey, cold-pressed oils, organic millets, and farm-fresh spices.",
  openGraph: {
    title: "Organic Roots — From Soil To Soul",
    description:
      "Premium organic honey, cold-pressed oils, millets, and spices from family farms.",
    url: "https://organicroots.com",
    siteName: "Organic Roots",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <NatureBackground />
        <Header />
        <main className="flex-1 relative z-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
