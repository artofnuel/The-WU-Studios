import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { Footer } from "@/components/layout/Footer";
import { Grain } from "@/components/layout/Grain";
import { Nav } from "@/components/layout/Nav";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd, organizationSchema } from "@/components/seo/JsonLd";
import { getSiteSettings } from "@/lib/content";
import { archivo, anton, barlowCondensed, jetbrainsMono } from "@/lib/fonts";
import { site } from "@/lib/site";

import "../globals.css";

const defaultTitle = `${site.name} — With Us is With You, every step of the way.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "web design studio",
    "Next.js agency",
    "ecommerce website",
    "small business websites",
    "SEO",
    "digital marketing",
    "The WU Studios",
    "With Us Studios",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    url: "/",
    locale: "en_US",
    images: [
      {
        url: "/og/default.jpg",
        width: 1200,
        height: 630,
        alt: "The WU Studios — With Us is With You, every step of the way.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: ["/og/default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F1013",
  colorScheme: "dark light",
};

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-bone font-body text-ink antialiased">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-lime px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink no-underline focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>

        <MotionProvider>
          <Nav availability={settings.availability} timeZone={settings.timeZone} />
          <main id="main">{children}</main>
          <Footer settings={settings} />
        </MotionProvider>

        <Grain />
        <JsonLd data={organizationSchema()} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
