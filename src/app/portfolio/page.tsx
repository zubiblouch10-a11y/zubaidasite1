import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Portfolio & Case Studies | Zubaida Digital" },
  description: "Real Local SEO and website case studies: JS Detailing Colchester (UK), Right Time and MJ Car Lift and Noor Al Sama Tourism (Dubai, UAE).",
  alternates: { canonical: "/portfolio" },
};

const cases = [
  { name: "JS Detailing Colchester — Local SEO & Website (UK)", meta: "Mobile Car Detailing & Ceramic Coating — Colchester, Essex, UK", goal: "Build a fast mobile-first website with service pages, clear starting prices and WhatsApp booking, and improve local visibility.", did: ["Built dedicated service and area pages (detailing, ceramic coating, valeting, deep cleaning)", "Set up Google Search Console and Bing Webmaster Tools; sitemap submitted", "Added schema, FAQs and service-specific WhatsApp booking links"], result: "Live website indexed in Google and Bing with 80+ pages in the sitemap.", href: "https://jsdetailingcolchester.co.uk/", label: "jsdetailingcolchester.co.uk" },
  { name: "Ceramic Coating Ipswich — Sister Site (UK)", meta: "Ceramic Coating & Mobile Detailing — Ipswich, Suffolk, UK", goal: "A dedicated Ipswich website so Suffolk searches land on the right pages instead of the Colchester site.", did: ["Built ceramic coating, valeting and cleaning service pages for Ipswich areas", "Google Search Console and Bing verification with sitemap", "Clear starting prices and WhatsApp booking on every service"], result: "Live and indexed; 'car detailing ipswich' and headlight restoration searches already reach page 1.", href: "https://www.ceramiccoatingipswich.co.uk/", label: "ceramiccoatingipswich.co.uk" },
  { name: "Right Time Carlift Service — Route SEO (UAE)", meta: "Car Lift Dubai to Abu Dhabi & Abu Dhabi to Dubai, UAE", goal: "Focus the website on the Dubai–Abu Dhabi route and airport transfers, with online booking.", did: ["Route-focused homepage and dedicated route pages with booking form and admin", "Google Business Profile service descriptions and review flow", "Technical SEO, schema, sitemap and internal linking"], result: "Live booking website, 5.0-star Google profile, indexed in Google and Bing.", href: "https://righttimecarliftservice.com/", label: "righttimecarliftservice.com" },
  { name: "MJ Car Lift Service — All-UAE Website (UAE)", meta: "Car Lift Across All 7 Emirates & Al Ain, UAE", goal: "An all-UAE car lift website covering every emirate with executive class and parcel delivery.", did: ["Route pages for all emirates plus airport transfer and monthly packages", "Booking system, WhatsApp flow and Google Business Profile content", "Ongoing branded content and directory listings"], result: "Live website indexed in Google and Bing, 5.0-star Google profile.", href: "https://www.mjcarliftservice.com/", label: "mjcarliftservice.com" },
  { name: "Noor Al Sama Tourism — Travel Website (UAE)", meta: "Tours, Visa & Desert Safari — Dubai, UAE", goal: "A travel agency website with one focused page per service: desert safari, city tours, dhow cruise and visa assistance.", did: ["11 service pages, each with its own keyword, quick answers and FAQs", "Travel guides linking into service pages", "Schema, sitemap, Google Search Console and Bing setup"], result: "Live website indexed in Google and Bing with guide and service pages in the sitemap.", href: "https://www.nooralsamatour.com/", label: "nooralsamatour.com" },
];

export default function Page() {
  return (<><Header /><main className="flex-1"><section className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">UK &amp; UAE Local SEO Case Studies</h1>
      <p className="mt-6 text-base leading-relaxed text-text-muted">Real client work by Zubaida Digital — websites, Google Business Profiles and local SEO for detailing, transport and tourism businesses. No invented numbers: every result below is live and checkable.</p>
      <div className="mt-12 flex flex-col gap-8">
        {cases.map((c) => (<article key={c.name} className="glass rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">{c.name}</h2>
          <p className="mt-2 text-sm text-text-muted">{c.meta}</p>
          <p className="mt-4 text-base leading-relaxed text-text-muted"><strong className="text-text">The goal:</strong> {c.goal}</p>
          <ul className="mt-4 list-disc flex flex-col gap-2 pl-5 text-base text-text-muted">{c.did.map((d) => <li key={d}>{d}</li>)}</ul>
          <p className="mt-4 text-base leading-relaxed text-text-muted"><strong className="text-text">Result:</strong> {c.result} Live website: <a className="font-medium text-[var(--color-neon-blue)] hover:underline" href={c.href} target="_blank" rel="noopener noreferrer">{c.label}</a></p>
        </article>))}
      </div>
      <p className="mt-12 text-base text-text-muted">Want the same for your business? <a className="font-medium text-[var(--color-neon-blue)] hover:underline" href={waLink("Hi Zubaida Digital, I'd like a free GBP audit.")} target="_blank" rel="noopener noreferrer">Request a free GBP audit on WhatsApp</a> or read our <a className="font-medium text-[var(--color-neon-blue)] hover:underline" href="/local-seo-services">local SEO services</a>.</p>
    </div></section></main><Footer /><WhatsAppFloat /></>);
}
