export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://zubaidaambreen.com");

// Bump when page content changes so the sitemap <lastmod> stays truthful.
export const contentLastModified = new Date("2026-12-25");

export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Zubaida Digital — Digital Marketing & Local SEO Agency",
};

export const site = {
  name: "Zubaida Digital",
  legalName: "Zubaida Digital Marketing",
  tagline: "Digital Marketing Specialist & Local SEO Agency",
  description:
    "Zubaida Digital helps businesses dominate Google Local Search with Google Business Profile optimization, Local SEO, social media marketing, and e-commerce growth, leading with the UK and UAE and also serving Saudi Arabia, the USA, Canada, and Pakistan. Online only; WhatsApp +92 313 0071224.",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  phoneDisplay: "0313 0071224",
  phoneHref: "tel:+923130071224",
  phoneDisplay2: "0370 1167119",
  phoneHref2: "tel:+923701167119",
  whatsappNumber: "923130071224",
  openingDate: "December 12, 2025",
  foundingDate: "2025-12-12",
};

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  metric: string;
  icon: string;
};

export const services: Service[] = [
  {
    id: "gmb",
    slug: "google-business-profile-optimization",
    title: "Google Business Profile (GMB) Optimization",
    description:
      "Rank in the Google Maps 3-pack and dominate local search results so nearby customers find and call you first.",
    metric: "Maps 3-Pack Focus",
    icon: "map-pin",
  },
  {
    id: "local-seo",
    slug: "local-seo-services",
    title: "Local SEO Services UK",
    description:
      "On-page, off-page and technical SEO built to push your website up Google's rankings for the keywords that convert.",
    metric: "Higher Organic Traffic",
    icon: "search",
  },
  {
    id: "social",
    slug: "social-media-marketing",
    title: "Social Media Marketing Agency UK",
    description:
      "Strategy, content and ads across Meta, TikTok, Pinterest and YouTube to build an audience that actually buys.",
    metric: "Meta · TikTok · Pinterest · YouTube",
    icon: "share",
  },
  {
    id: "ecommerce",
    slug: "ecommerce-marketing",
    title: "E-commerce Marketing & Growth",
    description:
      "Full-funnel campaigns and storefront optimization that turn browsers into repeat customers and higher AOV.",
    metric: "More Sales, Lower CAC",
    icon: "cart",
  },
  {
    id: "content-reputation",
    slug: "content-marketing-reputation-management",
    title: "Content Marketing & Online Reputation Management",
    description:
      "Consistent, on-brand content plus review and reputation management that keeps your business trusted online.",
    metric: "Review & Trust Signals",
    icon: "star",
  },
  {
    id: "strategy",
    slug: "business-growth-strategy",
    title: "Business Development & Strategy",
    description:
      "Data-driven growth strategy and lead generation systems tailored to your market and business goals.",
    metric: "Scalable Growth Plans",
    icon: "chart",
  },
];

export type ServiceArea = {
  country: string;
  detail: string;
  flag: string;
  slug: string;
};

export const serviceAreas: ServiceArea[] = [
  { country: "London, UK", detail: "Westminster · Camden · Islington · Hackney · Tower Hamlets · Southwark · Lambeth · Wandsworth · Brent · Ealing · Croydon · Bromley", flag: "🇬🇧", slug: "local-seo-london" },
  { country: "United Kingdom", detail: "London · Manchester · Birmingham · Leeds · Glasgow · Liverpool · Bristol · Edinburgh · Leicester · Sheffield", flag: "🇬🇧", slug: "local-seo-uk" },
  { country: "Dubai, UAE", detail: "Deira · Bur Dubai · Downtown Dubai · Dubai Marina · JLT · Al Barsha · Jebel Ali · International City · Discovery Gardens · Al Nahda · Al Qusais · Mirdif · Karama", flag: "🇦🇪", slug: "local-seo-dubai" },
  { country: "United Arab Emirates", detail: "Dubai · Abu Dhabi · Sharjah · Ajman · Fujairah · Ras Al Khaimah · Umm Al Quwain", flag: "🇦🇪", slug: "local-seo-uae" },
  { country: "Saudi Arabia", detail: "Riyadh · Jeddah · Dammam · Makkah · Madinah · Khobar · Jubail · Yanbu · Taif · Abha", flag: "🇸🇦", slug: "local-seo-saudi-arabia" },
  { country: "United States", detail: "New York · Los Angeles · Chicago · Houston · Dallas · Miami · Atlanta · San Francisco · Seattle · Boston", flag: "🇺🇸", slug: "local-seo-usa" },
  { country: "Canada", detail: "Toronto · Vancouver · Calgary · Montreal · Mississauga · Brampton · Ottawa · Edmonton · Winnipeg · Surrey", flag: "🇨🇦", slug: "local-seo-canada" },
  { country: "Ireland", detail: "Dublin · Cork · Galway · Limerick · Waterford · Kilkenny", flag: "🇮🇪", slug: "local-seo-ireland" },
  { country: "Singapore", detail: "Orchard · Tampines · Jurong · Woodlands · Ang Mo Kio · Bedok · Yishun · Sengkang", flag: "🇸🇬", slug: "local-seo-singapore" },
  { country: "Germany", detail: "Berlin · Munich · Hamburg · Frankfurt · Cologne · Düsseldorf · Stuttgart", flag: "🇩🇪", slug: "local-seo-germany" },
  { country: "Netherlands", detail: "Amsterdam · Rotterdam · Utrecht · Eindhoven · The Hague · Groningen", flag: "🇳🇱", slug: "local-seo-netherlands" },
  { country: "Australia", detail: "Sydney · Melbourne · Brisbane · Perth · Adelaide · Gold Coast · Canberra · Hobart", flag: "🇦🇺", slug: "local-seo-australia" },
  { country: "New Zealand", detail: "Auckland · Wellington · Christchurch · Hamilton · Tauranga · Dunedin · Palmerston North", flag: "🇳🇿", slug: "local-seo-new-zealand" },
  { country: "Pakistan", detail: "Karachi · Lahore · Islamabad · Rawalpindi · Faisalabad · Multan · Peshawar · Hyderabad · Sialkot · Gujranwala · Quetta · Bahawalpur · Sukkur · Abbottabad · Mardan · Rahim Yar Khan · Sheikhupura · Larkana · Kasur · Dera Ghazi Khan", flag: "🇵🇰", slug: "local-seo-pakistan" },
];

export type SocialLink = {
  name: string;
  href: string;
  icon: string;
};

export const socialLinks: SocialLink[] = [
  { name: "TikTok", href: "https://tiktok.com/@zubaidadigitalmarketing", icon: "tiktok" },
  { name: "Pinterest", href: "https://www.pinterest.com/zubaidaambreen1/", icon: "pinterest" },
  { name: "YouTube", href: "https://youtube.com/@zubaidaambreen4751", icon: "youtube" },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61592229470151",
    icon: "facebook",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/zubaidadigitalmarketing",
    icon: "instagram",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/zubaida-digital-marketing-specialist-agency-4580bb423",
    icon: "linkedin",
  },
];

export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Our Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Locations", href: "/#locations" },
  { label: "Contact", href: "/#contact" },
  { label: "Book a Call", href: "/booking" },
];

export type WorkItem = {
  id: string;
  title: string;
  category: string;
  image: string;
};

export const workItems: WorkItem[] = [
  {
    id: "social-media-marketing",
    title: "Social Media Marketing Campaign",
    category: "Social Media",
    image: "/work/social-media-marketing.jpg",
  },
  {
    id: "local-seo-expert-poster",
    title: "Local SEO Expert Brand Poster",
    category: "Branding",
    image: "/work/local-seo-expert-poster.jpg",
  },
  {
    id: "seo-specialist-agency-poster",
    title: "SEO Specialist Agency Poster",
    category: "Branding",
    image: "/work/seo-specialist-agency-poster.jpg",
  },
  {
    id: "local-seo-services",
    title: "Local SEO Services Flyer",
    category: "Local SEO",
    image: "/work/local-seo-services.jpg",
  },
];
