import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { SkipLink } from "@/components/layout/SkipLink";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "PerfAI | AI-Powered Intelligent Building Management for Campuses",
    template: "%s | PerfAI",
  },
  description: `${siteConfig.descriptor}. ${siteConfig.tagline}`,
  alternates: {
    canonical: siteConfig.domain,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.domain,
    siteName: "PerfAI",
    title: "PerfAI | AI-Powered Intelligent Building Management for Campuses",
    description: `${siteConfig.descriptor}. ${siteConfig.tagline}`,
  },
  twitter: {
    card: "summary_large_image",
    title: "PerfAI | AI-Powered Intelligent Building Management for Campuses",
    description: `${siteConfig.descriptor}. ${siteConfig.tagline}`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "512x512", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PerfAI",
  url: siteConfig.domain,
  logo: `${siteConfig.domain}/images/brand/perfai-mark.png`,
  image: `${siteConfig.domain}/images/brand/perfai-mark.png`,
  description: `${siteConfig.descriptor}. ${siteConfig.tagline}`,
  knowsAbout: [
    "Intelligent Building Management",
    "Campus Building Management",
    "Physical AI",
    "Energy Monitoring",
    "Facility Operations",
    "BMS Integration",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PerfAI",
  url: siteConfig.domain,
  description: `${siteConfig.descriptor}. ${siteConfig.tagline}`,
  publisher: {
    "@type": "Organization",
    name: "PerfAI",
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.domain}/images/brand/perfai-mark.png`,
    },
  },
  inLanguage: "en",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-bg-deep text-white">
        <SkipLink />
        <Navbar />
        <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
