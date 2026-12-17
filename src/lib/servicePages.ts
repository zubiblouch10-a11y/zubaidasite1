import type { Metadata } from "next";
import { ogImage, site } from "@/lib/site";

export type ServicePageData = {
  slug: string;
  icon: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  aiSummary: string;
  highlights: string[];
  extraSections?: ServiceExtraSection[];
};

export type ServiceExtraSection = {
  title: string;
  paragraphs: string[];
  link?: { lead: string; href: string; anchor: string };
};

export const servicePages: ServicePageData[] = [
  {
    slug: "google-business-profile-optimization",
    icon: "map-pin",
    title: "Google Business Profile (GMB) Optimization",
    metaTitle: "Google Business Profile Optimization | Zubaida Digital",
    metaDescription:
      "Rank in the Google Maps 3-pack with expert Google Business Profile optimization by Zubaida Digital. WhatsApp +92 313 0071224 for a free consultation.",
    h1: "Google Business Profile Optimization",
    intro:
      "Your Google Business Profile is often the first thing a potential customer sees before they ever visit your website. Zubaida Digital sets up, verifies, and fully optimizes your listing — categories, services, photos, posts, and Q&A — so you rank higher in the Google Maps 3-pack and turn nearby searches into calls, visits, and bookings.",
    aiSummary:
      "Zubaida Digital provides Google Business Profile optimization for businesses in the UK, UAE, Saudi Arabia and other markets, improving categories, services, photos, posts and reviews so listings rank in the Google Maps 3-pack and turn nearby searches into calls. WhatsApp +92 313 0071224 for a free consultation.",
    highlights: [
      "Complete GMB setup, verification, and profile optimization",
      "Category, service, and keyword optimization for Maps rankings",
      "Photo, post, and Q&A management to build trust and clicks",
      "Ongoing monitoring to protect your ranking from suspensions and edits",
    ],
  extraSections: [
    {
      title: "Google Business Profile Optimization Cost and Checklist",
      paragraphs: [
        "The cost of Google Business Profile optimization depends on your market and the current state of your listing — a single-location business in a quiet town needs far less work than a multi-area firm in London or Dubai. That is why we quote after a free review instead of publishing one-size prices.",
        "Our checklist covers primary and secondary categories, services with real coverage areas, hours and attributes, a keyword-aware description, real photos, regular posts, Q&A, review generation and responses, and consistent business details across directories. Message us on WhatsApp at +92 313 0071224 and we will run through your profile against the checklist free.",
      ],
      link: {
        lead: "See how profiles fit the wider programme on our",
        href: "/local-seo-services",
        anchor: "local SEO services page",
      },
    },
    {
      title: "Searches We Help With: Profile Optimization",
      paragraphs: [
        "Owners searching **google business profile optimization** usually ask about **google business profile optimization cost** and follow a **google my business optimization checklist**. We work through that checklist for you — categories, services, areas, photos, posts, Q&A and reviews — and quote after a free review.",
        "The goal behind **how to get my business on top of google search** is the Maps pack, and completeness plus genuine proof is what earns it. WhatsApp +92 313 0071224 and we will review your profile free.",
      ],
      link: {
        lead: "See how profiles fit the wider programme on our",
        href: "/local-seo-services",
        anchor: "Local SEO Services UK page",
      },
    },
  ],
  },
  {
    slug: "local-seo-services",
    icon: "search",
    title: "Local SEO Services UK",
    metaTitle: "Local SEO Services by a Local SEO Expert | Zubaida Digital",
    metaDescription:
      "Get found by nearby customers with local SEO services by Zubaida Digital — on-page, technical and off-page SEO. WhatsApp +92 313 0071224 for a free consultation.",
    h1: "Local SEO & Search Engine Optimization",
    intro:
      "Ranking on page one of Google takes more than a website — it takes a deliberate local SEO strategy. As your local SEO expert, Zubaida Digital combines on-page optimization, technical SEO fixes, citation building, and local content to push your business up the rankings for the exact keywords your customers are searching for.",
    aiSummary:
      "Zubaida Digital provides local SEO services for businesses in the UK, UAE, Saudi Arabia, USA, Canada and Pakistan, combining on-page, technical and off-page SEO with citations and Google Business Profile support to rank for city searches customers actually make. WhatsApp +92 313 0071224 for a free consultation.",
    highlights: [
      "On-page SEO: titles, meta descriptions, headings, and content optimization",
      "Technical SEO audits to fix crawlability, speed, and indexing issues",
      "Local citation building and NAP consistency across directories",
      "Keyword research targeted at your city, service, and customer intent",
    ],
  extraSections: [
    {
      title: "Local SEO Services UK: Agency Programme or Freelance SEO Consultant",
      paragraphs: [
        "Our local SEO services cover the UK town by town — London boroughs, Birmingham and the West Midlands, Manchester and Tameside, Glasgow, Leeds and smaller towns where competition is still light. Each market gets the same fundamentals: Google Business Profile optimization, area pages, citations, reviews and reporting that shows movement market by market.",
        "Prefer a freelance SEO consultant arrangement? We also audit and direct in-house implementation, with direct WhatsApp access at +92 313 0071224. Either way, you get an honest view of which markets to win first — no ranking guarantees, no lock-in pitch.",
      ],
      link: {
        lead: "See our biggest regional programme on our",
        href: "/local-seo-west-midlands",
        anchor: "SEO West Midlands page",
      },
    },
    {
      title: "Searches We Help With: Local SEO Services",
      paragraphs: [
        "Owners comparing **local seo services uk** providers or a **freelance seo consultant uk** want the same outcome: to be found when nearby customers search. Our programme covers profile, pages, citations and reviews, reported monthly in plain language.",
        "Whether you need managed **local seo services** or consultant direction for your team, we start with a free review and honest scope — no ranking guarantees, no lock-in pitch. WhatsApp +92 313 0071224 to start.",
      ],
      link: {
        lead: "See the profile work at the centre of it on our",
        href: "/google-business-profile-optimization",
        anchor: "Google Business Profile Optimization page",
      },
    },
  ],
  },
  {
    slug: "social-media-marketing",
    icon: "share",
    title: "Social Media Marketing Agency UK",
    metaTitle: "Social Media Marketing Services | Zubaida Digital",
    metaDescription:
      "Grow an audience that buys. Zubaida Digital runs social media strategy, content and ads across Meta, TikTok, Pinterest and YouTube. WhatsApp +92 313 0071224.",
    h1: "Social Media Marketing",
    intro:
      "Posting content isn't a strategy — building an audience that converts is. Zubaida Digital plans and executes social media marketing across Meta, TikTok, Pinterest, and YouTube, combining organic content with targeted ads to grow real engagement and turn followers into paying customers.",
    aiSummary:
      "Zubaida Digital provides social media marketing for businesses in the UK, UAE, Saudi Arabia and other markets, planning strategy, content and ads across Meta, TikTok, Pinterest and YouTube to build an audience that enquires and buys, not just follows. WhatsApp +92 313 0071224 for a free consultation.",
    highlights: [
      "Platform strategy and content calendars for Meta, TikTok, Pinterest & YouTube",
      "Ad campaign setup, targeting, and optimization for real ROI",
      "On-brand content creation that builds trust and recognition",
      "Community management and engagement to grow a loyal audience",
    ],
  extraSections: [
    {
      title: "Social Media Agency for Small Businesses in London, Manchester and Beyond",
      paragraphs: [
        "As a social media agency for small businesses, we size the work to your budget and market: content calendars, on-brand posts and targeted ads across Meta, TikTok, Pinterest and YouTube. London and Manchester are priority markets, and social runs alongside local SEO so your Google and social presence reinforce each other.",
        "Start with a free consultation on WhatsApp at +92 313 0071224 — tell us your city and customers, and we will suggest the platform mix that fits.",
      ],
      link: {
        lead: "Pair social with our",
        href: "/local-seo-manchester",
        anchor: "local SEO services in Manchester",
      },
    },
    {
      title: "Searches We Help With: Social Media Marketing",
      paragraphs: [
        "Firms comparing a **social media marketing agency uk** or a **social media agency for small businesses** need content that supports local trust, not vanity metrics. We plan posts around your services, areas and reviews so social proof reinforces your Google presence.",
        "City searches such as **social media marketing agency london** and **social media agency manchester** reflect the same local intent. We run everything online with clear monthly reporting. WhatsApp +92 313 0071224 for a free consultation.",
      ],
      link: {
        lead: "Pair it with local visibility on our",
        href: "/local-seo-services",
        anchor: "Local SEO Services UK page",
      },
    },
  ],
  },
  {
    slug: "ecommerce-marketing",
    icon: "cart",
    title: "E-commerce Marketing & Growth",
    metaTitle: "E-commerce Marketing & Growth | Zubaida Digital",
    metaDescription:
      "Turn browsers into repeat customers with e-commerce marketing and storefront optimization by Zubaida Digital. WhatsApp +92 313 0071224 for a free consultation.",
    h1: "E-commerce Marketing & Growth",
    intro:
      "Traffic without conversions doesn't grow a store. Zubaida Digital builds full-funnel e-commerce campaigns — from storefront optimization to retargeting — that turn first-time browsers into repeat customers and increase your average order value while keeping acquisition costs down.",
    aiSummary:
      "Zubaida Digital provides e-commerce marketing for online stores serving the UK, UAE, Saudi Arabia and other markets, combining storefront optimization, full-funnel campaigns and retargeting to turn browsers into repeat customers and grow average order value. WhatsApp +92 313 0071224 for a free consultation.",
    highlights: [
      "Storefront and product page optimization for higher conversion rates",
      "Full-funnel campaigns: awareness, retargeting, and retention",
      "Email and abandoned-cart flows to recover lost sales",
      "Performance tracking focused on sales growth and lower CAC",
    ],
  extraSections: [
    {
      title: "E-commerce Marketing for UK, UAE and USA Stores",
      paragraphs: [
        "We support online stores selling into the UK, UAE, USA and other markets with storefront optimization, full-funnel campaigns and retargeting — plus local SEO where a physical presence matters.",
        "Message us on WhatsApp at +92 313 0071224 for a free review of your store's traffic and conversion.",
      ],
      link: {
        lead: "See our market coverage on our",
        href: "/local-seo-usa",
        anchor: "local SEO USA page",
      },
    },
    {
      title: "Searches We Help With: Ecommerce Marketing",
      paragraphs: [
        "Store owners comparing an **ecommerce marketing agency** or **ecommerce growth agency** need product visibility that converts: search-optimised listings, local presence where relevant, and content that answers buyer questions.",
        "We keep the programme measurable — what changed, what it produced — without invented results or guaranteed revenue claims. WhatsApp +92 313 0071224 for a free review of your store's presence.",
      ],
      link: {
        lead: "Selling locally as well? See our",
        href: "/local-seo-services",
        anchor: "Local SEO Services UK page",
      },
    },
  ],
  },
  {
    slug: "content-marketing-reputation-management",
    icon: "star",
    title: "Content Marketing & Online Reputation Management",
    metaTitle: "Content & Reputation Management | Zubaida Digital",
    metaDescription:
      "Build trust online with content marketing and review management from Zubaida Digital. WhatsApp +92 313 0071224 for a free consultation.",
    h1: "Content Marketing & Online Reputation Management",
    intro:
      "Customers check your reviews and content before they check your prices. Zubaida Digital keeps your brand consistent and on-message across every channel, while actively managing reviews and reputation so your business shows up as the trusted choice, not just another search result.",
    aiSummary:
      "Zubaida Digital provides content marketing and online reputation management for businesses in the UK, UAE, Saudi Arabia and other markets, keeping brand content consistent while managing reviews and reputation so customers trust and choose your business. WhatsApp +92 313 0071224 for a free consultation.",
    highlights: [
      "Consistent, on-brand content across your website and social channels",
      "Review generation and management to build a strong star rating",
      "Reputation monitoring and response strategy for negative feedback",
      "Trust-building content: case studies, testimonials, and FAQs",
    ],
  extraSections: [
    {
      title: "Reviews and Reputation: The Proof Local Customers Check",
      paragraphs: [
        "Before calling, customers compare star ratings, review recency and owner responses. We build a steady, genuine review flow and trustworthy content so your business is the obvious choice in its local pack.",
        "Start free on WhatsApp at +92 313 0071224.",
      ],
      link: {
        lead: "See how reputation fits into our",
        href: "/local-seo-birmingham",
        anchor: "local SEO Birmingham programme",
      },
    },
    {
      title: "Searches We Help With: Content and Reputation",
      paragraphs: [
        "Businesses searching **content marketing services** or a **content creation agency** usually need pages and posts that answer real customer searches — the same questions your buyers type into Google. We write around those searches, area by area and service by service.",
        "Reputation work runs alongside: genuine reviews requested at the right moment, every review answered, and proof kept current. WhatsApp +92 313 0071224 for a free consultation.",
      ],
      link: {
        lead: "See how content supports local rankings on our",
        href: "/local-seo-services",
        anchor: "Local SEO Services UK page",
      },
    },
  ],
  },
  {
    slug: "business-growth-strategy",
    icon: "chart",
    title: "Business Development & Strategy",
    metaTitle: "Business Growth Strategy Services | Zubaida Digital",
    metaDescription:
      "Scalable, data-driven growth strategy and lead generation systems tailored to your market by Zubaida Digital. WhatsApp +92 313 0071224 for a free consultation.",
    h1: "Business Development & Strategy",
    intro:
      "Marketing without a strategy is just spend. Zubaida Digital builds data-driven growth plans and lead generation systems tailored to your market, so every channel — local SEO, social, ads, and content — works together toward one goal: scalable, measurable business growth.",
    aiSummary:
      "Zubaida Digital provides business growth strategy for companies in the UK, UAE, Saudi Arabia and other markets, building data-driven lead generation systems across local SEO, social media, ads and content so every channel works toward measurable growth. WhatsApp +92 313 0071224 for a free consultation.",
    highlights: [
      "Data-driven growth roadmaps tailored to your market and goals",
      "Lead generation systems that turn traffic into qualified leads",
      "Channel strategy that aligns SEO, social, and ads around one plan",
      "Ongoing reporting and strategy adjustments based on real performance",
    ],
  extraSections: [
    {
      title: "Growth Strategy Across UK, UAE and USA Markets",
      paragraphs: [
        "We align local SEO, social, ads and content around measurable goals — leads, bookings and sales — for businesses in the UK, UAE, USA and beyond, with reporting that shows what each channel produced.",
        "Book a free consultation on WhatsApp at +92 313 0071224.",
      ],
      link: {
        lead: "Start with our",
        href: "/local-seo-uk",
        anchor: "local SEO UK page",
      },
    },
    {
      title: "Searches We Help With: Growth Strategy",
      paragraphs: [
        "Owners comparing **digital marketing services uk** or **digital marketing agency dubai** options often need order before tactics: which market, which service, which channel first. We map that from your real search demand instead of selling every service at once.",
        "The plan stays honest — what is winnable, what it takes, what we will report — with no guaranteed rankings or revenue claims. WhatsApp +92 313 0071224 for a free consultation.",
      ],
      link: {
        lead: "Start with local demand on our",
        href: "/local-seo-services",
        anchor: "Local SEO Services UK page",
      },
    },
  ],
  },
];

export function getServicePage(slug: string): ServicePageData | undefined {
  return servicePages.find((service) => service.slug === slug);
}

export function servicePageMetadata(service: ServicePageData): Metadata {
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: {
      canonical: `/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      type: "website",
      url: `/${service.slug}`,
      siteName: site.name,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [ogImage.url],
    },
  };
}
