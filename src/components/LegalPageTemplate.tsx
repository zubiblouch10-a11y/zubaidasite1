import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";
import Reveal from "./Reveal";
import WhatsAppFloat from "./WhatsAppFloat";

export type LegalSection = {
  heading: string;
  body: ReactNode;
};

export default function LegalPageTemplate({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Header />
      <main className="flex-1 py-28 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-neon-purple)]">
              {eyebrow}
            </span>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 leading-relaxed text-text-muted">{intro}</p>
          </Reveal>

          <div className="mt-10 flex flex-col gap-8">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-bold tracking-tight">
                  {section.heading}
                </h2>
                <div className="mt-3 flex flex-col gap-3 leading-relaxed text-text-muted">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
