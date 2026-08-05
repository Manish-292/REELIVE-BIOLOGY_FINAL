import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundEffects from "@/components/BackgroundEffects";
import SmoothScroll from "@/components/SmoothScroll";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "REELIVE BIOLOGY | Premium Medical & Surgical Distribution India",
  description:
    "REELIVE BIOLOGY is a premium medical and surgical distributor across India. Headquartered in Hyderabad, Miyapur. Delivering Quality. Ensuring Care.",
  keywords: [
    "Medical distributor",
    "Medical supplier",
    "Surgical supplier",
    "Medical products",
    "Hospital supplies",
    "Hyderabad medical distributor",
  ],
  authors: [{ name: "REELIVE BIOLOGY" }],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "REELIVE BIOLOGY | Premium Medical & Surgical Distribution India",
    description:
      "Reliable Products. Responsible Service. Premium medical and surgical distribution across India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground antialiased selection:bg-brand-emerald selection:text-white">
        <SmoothScroll>
          <div className="flex flex-col min-h-screen">
            {/* Background Effects */}
            <BackgroundEffects />

            {/* Navigation Header */}
            <Navbar />

            {/* Main Content Area */}
            <main className="flex-grow pt-24">{children}</main>

            {/* Footer */}
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
