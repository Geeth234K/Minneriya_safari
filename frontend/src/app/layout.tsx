import type { Metadata } from "next";
import { Inter, Outfit, Cormorant_Garamond } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-serif-luxury",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Minneriya Eco Safari | Wild Sri Lankan Adventures",
    template: "%s | Minneriya Eco Safari",
  },
  description:
    "Experience the wild beauty of Minneriya with authentic eco jeep safaris, village tours, local cuisine, and comfortable accommodation in the heart of Sri Lanka.",
  keywords: [
    "Minneriya Eco Safari",
    "Minneriya Safari",
    "Sri Lanka Safari",
    "Minneriya National Park",
    "Wildlife Safari",
    "Village Tour",
    "Sri Lanka Tourism",
    "Elephant Safari",
    "Minneriya Accommodation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Minneriya Eco Safari",
    title: "Minneriya Eco Safari | Wild Sri Lankan Adventures",
    description:
      "Experience the wild beauty of Minneriya with authentic eco jeep safaris, village tours, local cuisine, and comfortable accommodation.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${outfit.variable} ${cormorant.variable}`}
    >
      <body
        style={{
          fontFamily: "var(--font-inter), var(--font-body)",
        }}
      >
        <LocalBusinessJsonLd />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  );
}
