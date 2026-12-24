import dynamic from "next/dynamic";
import FaqSection from "./FaqSection";
import Footer from "./Footer";
import Header from "./Header";
import LocationHero from "./LocationHero";
import LocationStructuredData from "./LocationStructuredData";
import RelatedLinks from "./RelatedLinks";
import Services from "./Services";
import WhatsAppFloat from "./WhatsAppFloat";
import {
  getLocationPage,
  locationChildren,
  locationPages,
  type LocationPage,
} from "@/lib/locationPages";

function renderBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}


const Contact = dynamic(() => import("./Contact"));

export default function LocationPageTemplate({ location }: { location: LocationPage }) {
  const keywordAnchors: Record<string, string> = {
    "local-seo-birmingham": "Local SEO Birmingham",
    "local-seo-west-midlands": "SEO Company West Midlands",
    "local-seo-manchester": "Local SEO Services Manchester",
    "local-seo-tameside": "SEO Consultant Tameside",
    "local-seo-glasgow": "SEO Agency Glasgow",
    "local-seo-leeds": "Local SEO Leeds",
    "local-seo-london": "SEO Agency London",
    "local-seo-walsall": "Local SEO Walsall",
    "local-seo-sutton-coldfield": "SEO Company Sutton Coldfield",
    "local-seo-dubai": "SEO Agency in Dubai",
    "local-seo-uae": "Digital Marketing Agency UAE",
    "local-seo-abu-dhabi": "Local SEO Abu Dhabi",
    "local-seo-sharjah": "Digital Marketing Agency Sharjah",
    "local-seo-uk": "SEO Agency UK",
    "local-seo-usa": "Local SEO USA",
  };
  const related = locationPages
    .filter((l) => l.slug !== location.slug)
    .map((l) => ({
      label: keywordAnchors[l.slug] ?? `${l.flag} Local SEO in ${l.city}`,
      href: `/${l.slug}`,
    }));

  const childSlugs = locationChildren[location.slug] ?? [];
  const children = childSlugs
    .map((slug) => getLocationPage(slug))
    .filter((l): l is LocationPage => Boolean(l))
    .map((l) => ({ label: `${l.flag} Local SEO Expert in ${l.city}`, href: `/${l.slug}` }));

  return (
    <>
      <LocationStructuredData location={location} />
      <Header />
      <main className="flex-1">
        <LocationHero location={location} />
        {location.body && location.body.length > 0 && (
          <section className="relative py-16 sm:py-20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              {location.bodyTitle && (
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {location.bodyTitle}
                </h2>
              )}
              <div className="mt-6 flex flex-col gap-5">
                {location.body.map((para) => (
                  <p key={para.slice(0, 40)} className="text-base leading-relaxed text-text-muted">
                    {renderBold(para)}
                  </p>
                ))}
              </div>
            </div>
          </section>
        )}
        {location.extraSections?.map((section) => (
          <section key={section.title} className="relative pb-16 sm:pb-20">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {section.title}
              </h2>
              <div className="mt-6 flex flex-col gap-5">
                {section.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)} className="text-base leading-relaxed text-text-muted">
                    {renderBold(para)}
                  </p>
                ))}
                {section.link && (
                  <p className="text-base leading-relaxed text-text-muted">
                    {section.link.lead}{" "}
                    <a
                      href={section.link.href}
                      className="font-medium text-[var(--color-neon-blue)] underline-offset-4 hover:underline"
                    >
                      {section.link.anchor}
                    </a>
                    .
                  </p>
                )}
              </div>
            </div>
          </section>
        ))}
        {children.length > 0 && (
          <RelatedLinks
            heading={`Local SEO Expert in Cities Across ${location.city}`}
            links={children}
          />
        )}
        <FaqSection slug={location.slug} />
        <RelatedLinks heading="Other Locations We Serve" links={related} />
        <Services />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat
        message={`Hi Zubaida Digital, I'd like to talk about local SEO for my business in ${location.city}.`}
      />
    </>
  );
}
