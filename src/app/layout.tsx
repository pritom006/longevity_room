import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site, indexable } from "@/lib/site";
import { businessSchema, websiteSchema } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

// Self-hosted fonts: no request to Google Fonts, no layout shift, preloaded.
// Brand pack type: Belleza for headings (capitals), Figtree for everything else.
const belleza = localFont({
  src: "../fonts/belleza.woff2",
  variable: "--font-belleza",
  display: "swap",
  weight: "400",
});
const figtree = localFont({
  src: "../fonts/figtree.woff2",
  variable: "--font-figtree",
  display: "swap",
  weight: "300 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Private Wellness & Longevity at Rossington Hall`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "infrared sauna",
    "cold plunge",
    "contrast therapy",
    "lymphatic body roller",
    "hydrogen inhalation",
    "body composition scan",
    "VO2 max test",
    "longevity",
    "aesthetics",
    "Rossington Hall",
    "Doncaster",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    url: site.url,
    title: `${site.name} | Private Wellness & Longevity at Rossington Hall`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  // Indexing switches on only when NEXT_PUBLIC_SITE_URL (the final domain) is set.
  robots: indexable
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      }
    : { index: false, follow: false },
  // Set NEXT_PUBLIC_GOOGLE_VERIFICATION in hosting after creating the Search Console property.
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#121612",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${belleza.variable} ${figtree.variable}`}>
      <body id="top">
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {/* Cookie-free visitor counts. Switch on Web Analytics for the project in Vercel to start collecting. */}
        <Analytics />
      </body>
    </html>
  );
}
