import dynamic from "next/dynamic";
import { FactsTable, entityFactRows } from "./AiVisibilityBlocks";
import FaqSection from "./FaqSection";
import Footer from "./Footer";
import Header from "./Header";
import Locations from "./Locations";
import RelatedLinks from "./RelatedLinks";
import ServiceHero from "./ServiceHero";
import ServiceStructuredData from "./ServiceStructuredData";
import WhatsAppFloat from "./WhatsAppFloat";
import { servicePages, type ServicePageData } from "@/lib/servicePages";

function renderBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}


const Contact = dynamic(() => import("./Contact"));

export default function ServicePageTemplate({ service }: { service: ServicePageData }) {
  const related = servicePages
    .filter((s) => s.slug !== service.slug)
    .map((s) => ({ label: s.title, href: `/${s.slug}` }));

  return (
    <>
      <ServiceStructuredData service={service} />
      <Header />
      <main className="flex-1">
        <ServiceHero service={service} />
        <FactsTable
          heading={`${service.title} at a Glance`}
          rows={entityFactRows({ label: "Service", value: service.title })}
        />
        {service.extraSections?.map((section) => (
          <section key={section.title} className="relative py-16 sm:py-20">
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
        <FaqSection slug={service.slug} />
        <RelatedLinks heading="Related Services" links={related} />
        <RelatedLinks
          heading="Local SEO in Our Top Markets"
          links={[
            { label: "Local SEO Birmingham", href: "/local-seo-birmingham" },
            { label: "Local SEO Services Manchester", href: "/local-seo-manchester" },
            { label: "Near Me SEO Glasgow", href: "/local-seo-glasgow" },
            { label: "Local SEO Leeds", href: "/local-seo-leeds" },
            { label: "Local SEO London", href: "/local-seo-london" },
            { label: "Local SEO Dubai", href: "/local-seo-dubai" },
            { label: "Local SEO UAE", href: "/local-seo-uae" },
            { label: "Local SEO Saudi Arabia", href: "/local-seo-saudi-arabia" },
            { label: "SEO West Midlands", href: "/local-seo-west-midlands" },
            { label: "SEO Consultant Tameside", href: "/local-seo-tameside" },
            { label: "Local SEO Walsall", href: "/local-seo-walsall" },
            { label: "SEO Company Sutton Coldfield", href: "/local-seo-sutton-coldfield" },
            { label: "Local SEO Sharjah", href: "/local-seo-sharjah" },
            { label: "Local SEO Abu Dhabi", href: "/local-seo-abu-dhabi" },
            { label: "Local SEO UK", href: "/local-seo-uk" },
            { label: "Local SEO USA", href: "/local-seo-usa" },
          ]}
        />
        <Locations />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat
        message={`Hi Zubaida Digital, I'd like to talk about ${service.title.toLowerCase()} for my business.`}
      />
    </>
  );
}
