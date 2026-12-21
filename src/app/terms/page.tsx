import type { Metadata } from "next";
import LegalPageTemplate from "@/components/LegalPageTemplate";
import { ogImage, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that apply when you enquire about or use digital marketing services from ${site.name}.`,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service",
    description: `The terms that apply when you enquire about or use digital marketing services from ${site.name}.`,
    type: "website",
    url: "/terms",
    siteName: site.name,
    locale: "en_US",
    images: [ogImage],
  },
};

const linkClass =
  "font-medium text-[var(--color-neon-blue)] underline underline-offset-2 hover:brightness-110";

export default function TermsPage() {
  return (
    <LegalPageTemplate
      eyebrow="Terms"
      title="Terms of Service"
      intro={`These terms apply to your use of zubaidaambreen.com and to enquiries about services from ${site.name}, a digital marketing agency based in Bhakkar, Pakistan, serving clients in the UK, UAE, USA and Pakistan. Our services include SEO, local SEO, Google Business Profile optimisation, social media marketing, web design and content.`}
      sections={[
        {
          heading: "Enquiries and quotes",
          body: (
            <p>
              Sending an enquiry through this website, the booking form or
              WhatsApp does not create a contract. Before any work starts, we
              will agree the scope of work, what is included, the timeline and
              the fee with you in writing. Fees are quoted per project based
              on the agreed scope; no price on this website is a binding quote
              unless we confirm it to you directly.
            </p>
          ),
        },
        {
          heading: "No ranking guarantee",
          body: (
            <p>
              Search engines and platforms such as Google control their own
              rankings and listings, and their rules and algorithms change
              over time. We apply sound, honest SEO and marketing practice,
              but we cannot and do not guarantee any specific ranking
              position, number of enquiries, or level of sales.
            </p>
          ),
        },
        {
          heading: "What we need from you",
          body: (
            <p>
              To do the work well, we may need accurate information about your
              business, access to relevant accounts or profiles, and timely
              feedback or approvals. Delays in providing these can affect
              agreed timelines.
            </p>
          ),
        },
        {
          heading: "Website content",
          body: (
            <p>
              The content on this website is provided for general information
              about our services. It belongs to {site.name} unless stated
              otherwise, and it should not be copied or reused commercially
              without our permission.
            </p>
          ),
        },
        {
          heading: "Third-party platforms",
          body: (
            <p>
              Our work may involve third-party platforms such as Google,
              Meta, TikTok or WhatsApp. Those platforms have their own terms,
              and changes or decisions by them are outside our control.
            </p>
          ),
        },
        {
          heading: "Changes to these terms",
          body: (
            <p>
              We may update these terms from time to time. The version
              published on this page is the one that applies to new enquiries.
              Work already agreed with a client follows the scope and terms
              agreed for that work.
            </p>
          ),
        },
        {
          heading: "Contact us",
          body: (
            <p>
              Questions about these terms? Contact {site.name} on WhatsApp at{" "}
              <a
                href={waLink(`Hi ${site.name}, I have a question about your terms.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                +92 313 0071224
              </a>{" "}
              or by phone on{" "}
              <a href={site.phoneHref} className={linkClass}>
                {site.phoneDisplay}
              </a>{" "}
              /{" "}
              <a href={site.phoneHref2} className={linkClass}>
                {site.phoneDisplay2}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
