import { serviceAreas, services, site, socialLinks } from "@/lib/site";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // Online-only agency with no walk-in address: ProfessionalService +
        // Organization, deliberately not LocalBusiness (no address/hours).
        "@type": ["ProfessionalService", "Organization"],
        "@id": `${site.url}/#business`,
        name: site.name,
        legalName: site.legalName,
        description: site.description,
        url: site.url,
        image: site.logo,
        logo: site.logo,
        telephone: [
          site.phoneHref.replace("tel:", ""),
          site.phoneHref2.replace("tel:", ""),
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneHref.replace("tel:", ""),
          contactType: "customer service",
          availableLanguage: ["en", "ur"],
          url: `https://wa.me/${site.whatsappNumber}`,
        },
        foundingDate: site.foundingDate,
        slogan: site.tagline,
        knowsAbout: services.map((service) => service.title),
        sameAs: socialLinks.map((s) => s.href),
        areaServed: serviceAreas.map((area) => ({
          "@type": "Place",
          name: area.country,
        })),
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            url: `${site.url}/${service.slug}`,
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: site.legalName,
        description: site.description,
        publisher: { "@id": `${site.url}/#business` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
