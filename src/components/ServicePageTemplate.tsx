import dynamic from "next/dynamic";
import FaqSection from "./FaqSection";
import Footer from "./Footer";
import Header from "./Header";
import Locations from "./Locations";
import RelatedLinks from "./RelatedLinks";
import ServiceHero from "./ServiceHero";
import ServiceStructuredData from "./ServiceStructuredData";
import WhatsAppFloat from "./WhatsAppFloat";
import { servicePages, type ServicePageData } from "@/lib/servicePages";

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
        <FaqSection slug={service.slug} />
        <RelatedLinks heading="Related Services" links={related} />
        <RelatedLinks
          heading="Local SEO in Our Top Markets"
          links={[
            { label: "Local SEO Birmingham", href: "/local-seo-birmingham" },
            { label: "Local SEO Manchester", href: "/local-seo-manchester" },
            { label: "Local SEO Glasgow", href: "/local-seo-glasgow" },
            { label: "Local SEO Leeds", href: "/local-seo-leeds" },
            { label: "Local SEO London", href: "/local-seo-london" },
            { label: "Local SEO Dubai", href: "/local-seo-dubai" },
            { label: "Local SEO UAE", href: "/local-seo-uae" },
            { label: "Local SEO Saudi Arabia", href: "/local-seo-saudi-arabia" },
          ]}
        />
        <Locations />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
