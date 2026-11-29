import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://popin.site"),
  title: "Pop-In | Custom Web Development Agency",
  description:
    "Pop-In designs and builds fast, modern Next.js websites, landing pages, and custom web applications for growing businesses worldwide.",
  icons: {
    icon: "/icons.svg",
  },
  openGraph: {
    title: "Pop-In | Custom Web Development Agency",
    description:
      "Fast, conversion-focused Next.js websites, landing pages, and custom web applications built for measurable growth.",
    url: "https://popin.site",
    siteName: "Pop-In",
    images: [
      {
        url: "/og-image.png?v=2",
        width: 1200,
        height: 630,
        alt: "Pop-In Web Development Agency",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pop-In | Custom Web Development Agency",
    description:
      "Fast, conversion-focused Next.js websites, landing pages, and custom web applications built for measurable growth.",
   images: ["/og-image.png?v=2"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-zinc-950 antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}