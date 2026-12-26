import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import CookieBanner from "@/components/CookieBanner";
import SiteBackground from "@/components/SiteBackground";
import StructuredData from "@/components/StructuredData";
import { ogImage, site, siteUrl } from "@/lib/site";
import "./globals.css";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const title = "Zubaida Digital | Local SEO & Google Maps Agency (UK, UAE, USA & Ireland)";
const description =
  "Zubaida Digital is a remote Local SEO and Google Business Profile agency for UK, UAE, USA and Ireland businesses. WhatsApp +92 313 0071224 for a free GBP audit.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    "Zubaida Digital",
    "Local SEO Agency",
    "Google Business Profile Optimization",
    "Digital Marketing Specialist",
    "Social Media Marketing",
    "GMB Ranking",
    "Local SEO London",
    "Local SEO Dubai",
    "Local SEO Saudi Arabia",
    "Local SEO Pakistan",
    "Local SEO Canada",
    "Local SEO UK",
    "Local SEO USA",
    "Local SEO Expert",
    "Local SEO Australia",
    "Local SEO Expert in Karachi",
    "Local SEO Expert in Lahore",
    "Local SEO Expert in Islamabad",
    "Local SEO Expert in Manchester",
    "Local SEO Expert in New York",
    "Local SEO Expert in Toronto",
    "Local SEO Expert in Sydney",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title,
    description:
      "Scale your business and dominate Google Local Search. GMB optimization, Local SEO, social media marketing & more.",
    type: "website",
    url: siteUrl,
    siteName: site.name,
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Scale your business and dominate Google Local Search. GMB optimization, Local SEO, social media marketing & more.",
    images: [ogImage.url],
  },
  verification: {
    google: "7EVrMWMqBaFfn4RKKXfbJAXfTYtKsydFQ2HgydUQlQ0",
    other: { "msvalidate.01": "1945C37C5F02E1D73D25407939DB05FF" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text selection:bg-[var(--color-neon-purple)]">
        <StructuredData />
        <SiteBackground />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
