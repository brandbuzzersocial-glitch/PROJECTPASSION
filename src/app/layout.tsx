import type { Metadata, Viewport } from "next";
import { newsreader, interTight, montserrat } from "./fonts";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeaderMagazine } from "@/components/variant-magazine/HeaderMagazine";
import { FooterMagazine } from "@/components/variant-magazine/FooterMagazine";
import { DemoNotice } from "@/components/layout/DemoNotice";
import { Analytics } from "@/components/common/Analytics";
import { JsonLd } from "@/components/common/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo/structured-data";
import { designVariant, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: { telephone: false },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/feed.xml", title: `${siteConfig.name} — Latest stories` }] },
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: "/",
    images: [{ url: siteConfig.ogImage.src, width: siteConfig.ogImage.width, height: siteConfig.ogImage.height, alt: siteConfig.name }],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.language}
      data-variant={designVariant}
      className={`${newsreader.variable} ${interTight.variable}${designVariant === "magazine" ? ` ${montserrat.variable}` : ""}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main-content"
          className="kicker sr-only z-50 bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <DemoNotice />
        {designVariant === "magazine" ? <HeaderMagazine /> : <Header />}
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        {designVariant === "magazine" ? <FooterMagazine /> : <Footer />}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Analytics />
      </body>
    </html>
  );
}
