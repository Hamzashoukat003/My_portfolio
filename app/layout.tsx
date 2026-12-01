import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { portfolio } from "@/config/portfolio.config";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

// Editorial serif for the terracotta hero (reel-matching typography).
const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.seo.url),
  title: portfolio.seo.title,
  description: portfolio.seo.description,
  keywords: [...portfolio.seo.keywords],
  authors: [{ name: portfolio.name }],
  creator: portfolio.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: portfolio.seo.url,
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    siteName: portfolio.seo.siteName,
    images: [{ url: portfolio.assets.ogImage, width: 1200, height: 630, alt: portfolio.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    images: [portfolio.assets.ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090D",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${portfolio.seo.url}/#person`,
        name: portfolio.name,
        jobTitle: portfolio.designation,
        email: `mailto:${portfolio.email}`,
        telephone: portfolio.phone,
        address: { "@type": "PostalAddress", addressLocality: portfolio.location },
        url: portfolio.seo.url,
        knowsAbout: portfolio.skills.flatMap((s) => s.items),
        sameAs: portfolio.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": `${portfolio.seo.url}/#website`,
        url: portfolio.seo.url,
        name: portfolio.seo.siteName,
        description: portfolio.seo.description,
        publisher: { "@id": `${portfolio.seo.url}/#person` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable}`}>
      <body className="grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10001] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>
        <Preloader />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
