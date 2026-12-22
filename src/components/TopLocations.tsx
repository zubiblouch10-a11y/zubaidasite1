import Reveal from "./Reveal";

// Ordered by real search demand (Google Search Console, last 28 days
// to 7 Dec 2026) and the owner's priority markets: UK cities first,
// then Dubai / UAE / Sharjah, then Saudi Arabia. Pakistan pages are
// deliberately NOT featured here (owner order 2026-12-07) — they stay
// in the full locations grid below.
const topLocations = [
  {
    label: "Local SEO Birmingham",
    href: "/local-seo-birmingham",
    detail: "Jewellery Quarter · Digbeth · Edgbaston · Solihull",
  },
  {
    label: "Local SEO Services Manchester",
    href: "/local-seo-manchester",
    detail: "City Centre · Salford · Didsbury · Stockport",
  },
  {
    label: "SEO Agency Glasgow",
    href: "/local-seo-glasgow",
    detail: "West End · Southside · City Centre · Scotland",
  },
  {
    label: "Local SEO Saudi Arabia",
    href: "/local-seo-saudi-arabia",
    detail: "Riyadh · Jeddah · Dammam · Khobar",
  },
  {
    label: "Local SEO Leeds",
    href: "/local-seo-leeds",
    detail: "City Centre · Headingley · Horsforth · Roundhay",
  },
  {
    label: "SEO Company West Midlands",
    href: "/local-seo-west-midlands",
    detail: "Birmingham · Wolverhampton · Coventry · Dudley",
  },
  {
    label: "Walsall SEO",
    href: "/local-seo-walsall",
    detail: "Bloxwich · Aldridge · Brownhills · Willenhall",
  },
  {
    label: "Local SEO Dubai",
    href: "/local-seo-dubai",
    detail: "Deira · Bur Dubai · Downtown Dubai · Dubai Marina · JLT",
  },
  {
    label: "Local SEO UAE",
    href: "/local-seo-uae",
    detail: "Dubai · Abu Dhabi · Sharjah",
  },
  {
    label: "SEO Consultant Tameside",
    href: "/local-seo-tameside",
    detail: "Ashton-under-Lyne · Hyde · Stalybridge · Denton",
  },
  {
    label: "Local SEO Abu Dhabi",
    href: "/local-seo-abu-dhabi",
    detail: "Corniche · Khalifa City · Mussafah · Al Reem Island",
  },
  {
    label: "Local SEO Sharjah",
    href: "/local-seo-sharjah",
    detail: "Al Majaz · Al Qasimia · Al Nahda · Rolla",
  },
];

export default function TopLocations() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-neon-blue)]">
            Most Searched
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Local SEO Services Across the{" "}
            <span className="text-gradient">UK &amp; Beyond</span>
          </h2>
          <p className="mt-4 text-text-muted">
            These are the markets businesses ask us about most. Pick your town
            or city for local SEO built around how your customers actually
            search — Google Maps rankings, reviews and calls, handled end to
            end.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {topLocations.map((loc, i) => (
            <Reveal key={loc.href} delay={(i % 5) * 80}>
              <a
                href={loc.href}
                className="glass glow-border group flex h-full flex-col gap-2 rounded-2xl px-5 py-6 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="font-display text-base font-bold leading-snug group-hover:text-[var(--color-neon-blue)]">
                  {loc.label}
                </span>
                <span className="text-xs leading-relaxed text-text-muted">
                  {loc.detail}
                </span>
                <span className="mt-auto pt-2 text-xs font-semibold text-[var(--color-neon-green)]">
                  Explore {loc.label} →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-text-muted">
          Searching for an SEO consultant near you? Start with our{" "}
          <a href="/local-seo-west-midlands" className="font-semibold text-[var(--color-neon-blue)] underline-offset-4 hover:underline">SEO company in the West Midlands</a>
          ,{" "}
          <a href="/local-seo-manchester" className="font-semibold text-[var(--color-neon-blue)] underline-offset-4 hover:underline">local SEO services in Manchester</a>
          , an{" "}
          <a href="/local-seo-glasgow" className="font-semibold text-[var(--color-neon-blue)] underline-offset-4 hover:underline">SEO agency in Glasgow</a>
          , our{" "}
          <a href="/local-seo-sutton-coldfield" className="font-semibold text-[var(--color-neon-blue)] underline-offset-4 hover:underline">SEO company in Sutton Coldfield</a>{" "}
          or a{" "}
          <a href="/local-seo-tameside" className="font-semibold text-[var(--color-neon-blue)] underline-offset-4 hover:underline">digital marketing consultant in Tameside</a>{" "}
          plan — each built around Google Maps, reviews and the searches your
          customers actually make.
        </p>
      </div>
    </section>
  );
}
