import { getFaqs } from "@/lib/faqs";
import { site } from "@/lib/site";

// Homepage-only FAQPage schema. The home FAQs are visible only on the
// homepage, so this must not be rendered from the root layout (it would
// duplicate FAQ schema on every service/location page).
export default function HomeFaqStructuredData() {
  const faqs = getFaqs("home");
  if (faqs.length === 0) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.link ? `${faq.answer} ${faq.link.label}` : faq.answer,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
