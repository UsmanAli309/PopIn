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
  title: "Pop-In",
  description:
    "Pop In builds fast websites, Meta ad funnels, and lead chatbots that grow your revenue. Based in Lahore, serving clients worldwide.",
  icons: {
    icon: "/icons.svg",
  },
  openGraph: {
    title: "Pop-In | High-Converting Websites & Meta Ad Funnels",
    description:
      "Pop In builds fast websites, Meta ad funnels, and lead chatbots that grow your revenue. Based in Lahore, serving clients worldwide.",
    url: "https://popin.site",
    siteName: "Pop-In",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pop-In Digital Agency",
      },
    ],
    type: "website",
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