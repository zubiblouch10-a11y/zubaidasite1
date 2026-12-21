import type { Metadata } from "next";
import LegalPageTemplate from "@/components/LegalPageTemplate";
import { ogImage, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles the information you share through this website, the booking form and WhatsApp.`,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy",
    description: `How ${site.name} handles the information you share through this website, the booking form and WhatsApp.`,
    type: "website",
    url: "/privacy-policy",
    siteName: site.name,
    locale: "en_US",
    images: [ogImage],
  },
};

const linkClass =
  "font-medium text-[var(--color-neon-blue)] underline underline-offset-2 hover:brightness-110";

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      eyebrow="Privacy"
      title="Privacy Policy"
      intro={`This policy explains what information ${site.name} collects through zubaidaambreen.com, why we collect it, and how you can contact us about it. ${site.name} is a digital marketing agency based in Bhakkar, Pakistan, serving clients in the UK, UAE, USA and Pakistan.`}
      sections={[
        {
          heading: "Information you send us",
          body: (
            <>
              <p>
                When you use the contact form on this website, it opens
                WhatsApp with your name, email address, chosen service and
                message pre-filled. Nothing from that form is stored on this
                website — the details are only sent if you choose to send the
                WhatsApp message.
              </p>
              <p>
                When you submit the booking form, we store the details you
                provide — your name, email address, optional phone/WhatsApp
                number, the service you are interested in, your preferred date
                and time, and any message — in our database so we can arrange
                and confirm your consultation.
              </p>
              <p>
                If you contact us by WhatsApp or phone, we receive the number
                you contact us from and the content of your messages, and we
                use them to reply to your enquiry and discuss our services.
              </p>
            </>
          ),
        },
        {
          heading: "Cookies, local storage and analytics",
          body: (
            <>
              <p>
                This website does not currently use Google Analytics or any
                other analytics or advertising/tracking cookies in its code.
                If that changes, we will update this policy.
              </p>
              <p>
                The site uses your browser&apos;s local storage for two small
                preferences only: your light/dark theme choice and whether you
                have accepted the cookie notice. These stay on your device and
                are not used to track you. A login cookie is also used for the
                site administrator area only; it is not set for normal
                visitors.
              </p>
            </>
          ),
        },
        {
          heading: "How we use your information",
          body: (
            <p>
              We use the information you share only to respond to your
              enquiry, arrange consultations, and — if you become a client —
              deliver the services we agree with you. We do not sell your
              personal information. We share it only with the service
              providers needed to run this website and communicate with you
              (for example our website hosting and database provider, and
              WhatsApp when you message us there), or where we are required to
              by law.
            </p>
          ),
        },
        {
          heading: "Keeping and deleting your information",
          body: (
            <p>
              Booking and enquiry details are kept only for as long as needed
              to handle your enquiry or our work together. You can ask us at
              any time what information we hold about you, ask us to correct
              it, or ask us to delete it, using the contact details below.
            </p>
          ),
        },
        {
          heading: "Links to other websites",
          body: (
            <p>
              This website links to external platforms such as WhatsApp and
              our social media profiles. Those services have their own privacy
              policies, which apply once you leave this website.
            </p>
          ),
        },
        {
          heading: "Contact us",
          body: (
            <p>
              For any privacy question, contact {site.name} on WhatsApp at{" "}
              <a
                href={waLink(`Hi ${site.name}, I have a privacy question.`)}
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
