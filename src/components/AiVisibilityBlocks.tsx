import type { ReactNode } from "react";
import { services, site, waLink } from "@/lib/site";

// Answer-first summary placed immediately after the H1 so search engines and
// AI assistants can extract a direct, factual answer without scrolling.
export function QuickAnswer({ children }: { children: ReactNode }) {
  return (
    <div className="glass mt-6 max-w-xl rounded-2xl px-5 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-neon-blue)]">
        Quick Answer
      </p>
      <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
        {children}
      </p>
    </div>
  );
}

export type FactRow = {
  label: string;
  value: ReactNode;
};

// Plain services/facts table: one consistent set of entity facts (name,
// markets, delivery, phone, WhatsApp) that matches the footer and schema.
export function FactsTable({
  heading,
  rows,
}: {
  heading: string;
  rows: FactRow[];
}) {
  return (
    <section className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {heading}
        </h2>
        <div className="glass mt-6 overflow-hidden rounded-2xl">
          <table className="w-full text-left text-sm">
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-border last:border-b-0"
                >
                  <th
                    scope="row"
                    className="w-36 px-5 py-3.5 align-top font-semibold text-text sm:w-48"
                  >
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 leading-relaxed text-text-muted">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// Shared entity rows so the homepage and every service page state the same
// name, markets, delivery model and contact details as the footer/schema.
export function entityFactRows(firstRow?: FactRow): FactRow[] {
  return [
    ...(firstRow ? [firstRow] : []),
    { label: "Business", value: `${site.name} — ${site.tagline}` },
    {
      label: "Lead markets",
      value: "United Kingdom and United Arab Emirates (UAE)",
    },
    {
      label: "Also serves",
      value:
        "Saudi Arabia, United States, Canada, Ireland, Singapore, Germany, Netherlands, Australia, New Zealand and Pakistan",
    },
    {
      label: "Services",
      value: (
        <>
          {services.map((service, i) => (
            <span key={service.slug}>
              {i > 0 ? " · " : ""}
              <a
                href={`/${service.slug}`}
                className="font-medium text-[var(--color-neon-blue)] underline-offset-4 hover:underline"
              >
                {service.title}
              </a>
            </span>
          ))}
        </>
      ),
    },
    {
      label: "Delivery",
      value: "Online only — there is no walk-in office address to visit",
    },
    {
      label: "WhatsApp",
      value: (
        <a
          href={waLink(`Hi ${site.name}, I'd like a free consultation.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--color-neon-blue)] underline-offset-4 hover:underline"
        >
          +92 313 0071224
        </a>
      ),
    },
    {
      label: "Phone",
      value: `${site.phoneDisplay} / ${site.phoneDisplay2}`,
    },
    {
      label: "Consultation",
      value: "Free consultation before any quote; no ranking guarantees",
    },
  ];
}
