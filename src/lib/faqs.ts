export type Faq = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

const faqs: Record<string, Faq[]> = {
  home: [
    {
      question: "What does Zubaida Digital do?",
      answer:
        "Zubaida Digital is a local SEO and digital marketing agency. We help local businesses get more customers from Google with Google Business Profile optimization, local SEO, social media marketing, and e-commerce growth.",
    },
    {
      question: "Which areas does Zubaida Digital serve?",
      answer:
        "We work with businesses across Pakistan — Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Hyderabad, Sialkot, Gujranwala, Quetta, Bahawalpur, Sukkur, Abbottabad, Mardan, Rahim Yar Khan, Sheikhupura, Larkana, Kasur and Dera Ghazi Khan — and in the UK, USA, Canada, Australia, New Zealand, the UAE, Saudi Arabia, Ireland, Germany, the Netherlands and Singapore. All work is done online, so your business can be in any city in these markets.",
    },
    {
      question: "How can local SEO help my business get more customers?",
      answer:
        "When people nearby search for your service, local SEO helps your business appear in Google Maps and the top local results. That visibility turns into more calls, direction requests, bookings and sales from customers who are ready to buy.",
    },
    {
      question: "Do you optimize Google Business Profiles?",
      answer:
        "Yes. We set up, verify and fully optimize Google Business Profiles — categories, services, photos, posts and reviews — so your business can rank in the Google Maps 3-pack and stand out against competitors.",
    },
    {
      question: "How much does local SEO cost?",
      answer:
        "The cost depends on your market, your competition and how much work your online presence needs. Book a free consultation or message us on WhatsApp and we will review your current presence and give you a clear quote before you commit to anything.",
    },
    {
      question: "How do I get started with Zubaida Digital?",
      answer:
        "Message us on WhatsApp at 0313 0071224 or book a free consultation on our booking page. We will look at your current Google presence and tell you exactly what to fix first.",
    },
    {
      question: "Who is the best SEO consultant for a local business?",
      answer:
        "The best SEO consultant for a local business is one who works on Google Maps ranking, reviews and city searches — not just blog traffic. Zubaida Digital specialises in exactly that for UK and UAE businesses, with a free review first and no ranking guarantees. WhatsApp +92 313 0071224 to start.",
    },
    {
      question: "How do I find an SEO consultant near me?",
      answer:
        "Search for your city plus SEO, then check whether the consultant shows local work, reviews and a clear process. We work online with businesses across the UK and UAE — Birmingham, the West Midlands, Tameside, London, Dubai and beyond — so near you means your market, handled town by town.",
    },
    {
      question: "What does the best SEO expert do differently?",
      answer:
        "A good SEO expert fixes the fundamentals in order: Google Business Profile, service and area pages, citations, reviews and internal linking, then reports real movement. No stuffing, no fake reviews, nothing Google could penalise.",
    },
    {
      question: "How do I choose an SEO company in the West Midlands?",
      answer:
        "Look for a clear process, honest reporting and no ranking guarantees: a proper audit first, then Google Business Profile, service and town pages, citations and reviews worked in order. We start with a free review so you can judge the plan before committing.",
      link: { href: "/local-seo-west-midlands", label: "SEO company in the West Midlands" },
    },
    {
      question: "What do local SEO services in Manchester include?",
      answer:
        "They should cover your Google Business Profile, Manchester service and area pages, local citations, review generation and internal linking, with reporting on calls and enquiries rather than vanity traffic. The exact scope depends on your category and competition, which we assess in a free review.",
      link: { href: "/local-seo-manchester", label: "local SEO services in Manchester" },
    },
    {
      question: "How does my business show up for near me SEO searches in Glasgow?",
      answer:
        "Near me results are driven by proximity, relevance and prominence: a complete Google Business Profile in the right category, Glasgow-focused pages, consistent listings and genuine reviews. We build those signals neighbourhood by neighbourhood so nearby customers find you first.",
      link: { href: "/local-seo-glasgow", label: "SEO agency in Glasgow for near me searches" },
    },
    {
      question: "Is there an SEO company for Sutton Coldfield businesses?",
      answer:
        "Yes — Sutton Coldfield is competitive enough to deserve its own local plan rather than being folded into Birmingham. We optimise your profile, town pages and citations specifically for Sutton Coldfield searches, then expand into neighbouring areas once the home town is strong.",
      link: { href: "/local-seo-sutton-coldfield", label: "SEO company in Sutton Coldfield" },
    },
    {
      question: "What does a digital marketing consultant in Tameside do?",
      answer:
        "A consultant audits your Google presence, maps the Tameside searches worth winning, and directs the fixes — profile, pages, citations, reviews and content — whether we run the work or your team does. You get a clear order of priorities and honest progress reporting, with no guaranteed positions.",
      link: { href: "/local-seo-tameside", label: "digital marketing consultant in Tameside" },
    },
  ],
  "google-business-profile-optimization": [
    {
      question: "What is Google Business Profile optimization?",
      answer:
        "It is the process of completing and improving your Google Business Profile — categories, services, description, photos, posts, and Q&A — so Google can match your business to nearby searches and show it in Google Maps and the local 3-pack.",
    },
    {
      question: "Can you help if my Google Business Profile is unverified or suspended?",
      answer:
        "Yes. We handle new profile setup and verification, and we help fix common suspension and edit issues so your listing can start appearing in local results again.",
    },
    {
      question: "How long does it take to rank in Google Maps?",
      answer:
        "Rankings depend on your competition, category, and location, so we don't promise fixed timelines. Most profile improvements are live within days, and ranking gains build over the following weeks as Google re-evaluates your listing.",
    },
    {
      question: "How much does Google Business Profile optimization cost?",
      answer:
        "It depends on your market and the state of your profile. Message us on WhatsApp at +92 313 0071224 for a free review and a clear quote — no obligation.",
    },
    {
      question: "What is on a Google Business Profile optimization checklist?",
      answer:
        "Correct primary and secondary categories, services with real coverage areas, accurate hours and attributes, a keyword-aware description, real photos, regular posts, Q&A, review generation and responses, and consistent name, address and phone details across the web. We work through the full checklist for you.",
    },
    {
      question: "What drives google business profile optimization cost?",
      answer:
        "Your market's competition and your profile's current state. We quote clearly after a free review, before you commit.",
    },
    {
      question: "Can you just audit my profile against the checklist?",
      answer:
        "Yes — a free review first, then you choose managed fixes or consultant direction for your team.",
    },
  ],
  "local-seo-services": [
    {
      question: "What is included in your local SEO services?",
      answer:
        "On-page optimization, a technical SEO audit, keyword research for your city and services, local citation building, and Google Business Profile support — all aimed at ranking you for searches your nearby customers actually make.",
    },
    {
      question: "What is the difference between local SEO and regular SEO?",
      answer:
        "Regular SEO aims to rank a website broadly, while local SEO focuses on searches with local intent, such as 'near me' or a city name, and relies heavily on your Google Business Profile, reviews, and consistent business listings.",
    },
    {
      question: "Do you offer local SEO for small businesses?",
      answer:
        "Yes. We work with small local businesses as well as growing brands, and tailor the plan to your market, budget, and goals.",
    },
    {
      question: "Do you offer local SEO services across the UK?",
      answer:
        "Yes — London, Birmingham, Manchester, Glasgow, Leeds, the West Midlands, Tameside and towns nationwide, all handled online with monthly reporting.",
    },
    {
      question: "Can I hire you as a freelance SEO consultant in the UK?",
      answer:
        "Yes. Alongside full agency programmes, we work consultant-style: audit, keyword and market plan, and direction for your in-house implementation, with direct WhatsApp access.",
    },
    {
      question: "Freelance seo consultant uk or agency — which fits?",
      answer:
        "A consultant directs; an agency runs the work. We offer both models with direct WhatsApp access either way.",
    },
    {
      question: "What do local seo services uk packages include?",
      answer:
        "Profile optimization, local pages, citations, review systems and monthly reporting, scoped to your markets.",
    },
    {
      question: "Who is the best SEO expert near me for local ranking?",
      answer:
        "Look for an SEO expert who can show Maps and city-search work in markets like yours. We run local programmes across the UK and UAE — Birmingham, West Midlands, Tameside, London and Dubai included — starting with a free review on WhatsApp +92 313 0071224.",
    },
    {
      question: "How much does an SEO consultant near me cost?",
      answer:
        "It depends on your market and competition. We quote clearly after a free review of your Google presence, before you commit — no lock-in pitch and no ranking guarantees.",
    },
  ],
  "social-media-marketing": [
    {
      question: "Which social media platforms do you manage?",
      answer:
        "We plan and run campaigns on Meta (Facebook and Instagram), TikTok, Pinterest, and YouTube, and choose the mix that fits where your customers spend their time.",
    },
    {
      question: "Do you create the content as well as run the ads?",
      answer:
        "Yes. We build content calendars, produce on-brand posts, and set up and optimize paid campaigns so organic and paid efforts work together.",
    },
    {
      question: "How do you measure social media results?",
      answer:
        "We track reach, engagement, leads, and sales attributed to each channel, and adjust the strategy monthly based on what is actually performing.",
    },
    {
      question: "Do you work with small businesses as a social media agency?",
      answer:
        "Yes — small businesses are our core clients. We plan content and ads sized to your budget and market, in London, Manchester and across the UK, UAE and beyond.",
    },
    {
      question: "Do you offer social media marketing in London and Manchester?",
      answer:
        "Yes, both are priority markets for us, alongside local SEO so your social and Google presence reinforce each other.",
    },
    {
      question: "What should a social media agency for small businesses deliver?",
      answer:
        "Consistent, service-led content, review highlights and area relevance — measured by enquiries, not just likes.",
    },
    {
      question: "Do you work with London and Manchester businesses?",
      answer:
        "Yes, fully online, alongside clients across the UK, UAE and other markets.",
    },
  ],
  "ecommerce-marketing": [
    {
      question: "What does e-commerce marketing include?",
      answer:
        "Storefront and product page optimization, paid and organic traffic campaigns, retargeting, email and abandoned-cart flows, and reporting focused on sales growth and customer acquisition cost.",
    },
    {
      question: "Which e-commerce platforms do you work with?",
      answer:
        "We focus on the marketing side of your store — traffic, conversion, and retention — so the approach applies across the popular storefront platforms. Contact us with your platform and we'll confirm the fit.",
    },
    {
      question: "How can you lower my customer acquisition cost?",
      answer:
        "By improving conversion rates on your store, tightening ad targeting, and retaining customers through email and retargeting, so each sale costs less to win.",
    },
    {
      question: "What does an ecommerce growth agency actually do?",
      answer:
        "Improves how products are found and chosen: listings, search visibility, content and reputation, reported clearly.",
    },
    {
      question: "Do you promise sales growth?",
      answer:
        "No honest agency can guarantee revenue. We promise clear work, clear reporting and no invented numbers.",
    },
  ],
  "content-marketing-reputation-management": [
    {
      question: "What is online reputation management?",
      answer:
        "It is monitoring and improving how your business appears online — encouraging genuine customer reviews, responding professionally to feedback, and publishing trustworthy content so people see you as a credible choice.",
    },
    {
      question: "Can you remove negative reviews?",
      answer:
        "We can't delete honest reviews. We help you respond well, report reviews that break platform policies, and build a steady stream of genuine positive reviews that reflects your real service.",
    },
    {
      question: "What kind of content do you create?",
      answer:
        "Website copy, blog and service content, case studies, testimonials, FAQs, and social posts — all written to build trust and support your search visibility.",
    },
    {
      question: "What content marketing services help local businesses most?",
      answer:
        "Service and area pages answering real searches, FAQs, and review-led proof — content Google and customers both trust.",
    },
    {
      question: "Can you help with reviews without buying them?",
      answer:
        "Yes — genuine review systems only. Bought reviews risk your profile and your reputation.",
    },
  ],
  "business-growth-strategy": [
    {
      question: "What is a business growth strategy?",
      answer:
        "A data-driven plan that aligns your channels — local SEO, social media, ads, and content — around measurable goals such as leads, bookings, or sales, with a clear roadmap for each stage.",
    },
    {
      question: "Do you help with lead generation?",
      answer:
        "Yes. We design lead generation systems that turn traffic into qualified enquiries, including landing pages, tracking, and follow-up processes.",
    },
    {
      question: "Who is business development and strategy for?",
      answer:
        "Local businesses, online stores, and service providers who already spend on marketing, or plan to, and want every channel working toward one clear goal.",
    },
    {
      question: "How much does a web design agency charge?",
      answer:
        "Web design prices depend on pages, features and whether booking, e-commerce or local SEO landing pages are included. As a digital marketing agency we build websites that are ready to rank locally from day one — message us on WhatsApp at +92 313 0071224 for a free consultation and a clear quote for London, Manchester or wherever you trade.",
    },
    {
      question: "Agency or consultant for growth strategy?",
      answer:
        "We offer both: direction for your team, or managed execution, with direct WhatsApp access either way.",
    },
    {
      question: "How do you decide which market to target first?",
      answer:
        "By real search demand, competition and where you already win work — evidence first, then effort.",
    },
  ],
  "local-seo-london": [
    {
      question: "Do you offer local SEO for businesses in London?",
      answer:
        "Yes. We optimize Google Business Profiles and local search visibility for London businesses, including targeting boroughs, neighbourhoods, and postcodes.",
    },
    {
      question: "Why is local SEO important in London?",
      answer:
        "London has thousands of businesses competing for the same searches, so a well-optimized Google Business Profile and strong local signals are what get you into the Maps 3-pack ahead of competitors.",
    },
    {
      question: "I only serve a few London boroughs — is local SEO still worth it?",
      answer:
        "Yes — in London it is usually the smartest way to start. Ranking in two or three boroughs where you actually work is far more achievable than chasing the whole city, and the calls from a won borough are real customers. Once those areas are established, the same profile and website can be expanded borough by borough.",
    },
    {
      question: "How competitive is the London Maps 3-pack?",
      answer:
        "Very — central London categories like clinics, restaurants and legal services are among the most contested in the UK. Expect profile fixes to help within weeks, but breaking into a central pack usually takes two to three months of consistent reviews, citations and content. We report the movement monthly rather than promising overnight results.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps.",
    },
    {
      question: "How long does local SEO take to show results in London?",
      answer:
        "Most businesses start seeing movement in a few weeks, with stronger Maps and local rankings building over the following months. Competitive London categories take longer, which is why consistent profile activity and reviews matter.",
    },
    {
      question: "Do you work with businesses outside London in the UK?",
      answer:
        "Yes. Everything is done online, so we support businesses across the UK, not only in London.",
    },
    {
      question: "Can a small firm win local seo expert london level visibility?",
      answer:
        "Borough by borough, yes — that is how London results actually work. We start where you trade and where competition is beatable.",
    },
    {
      question: "Why do borough searches like seo wandsworth matter?",
      answer:
        "Customers search near themselves. Services, photos and reviews naming your boroughs help Google place you in those results.",
    },
  ],
  "local-seo-dubai": [
    {
      question: "Do you offer local SEO in Dubai and the UAE?",
      answer:
        "Yes. We help Dubai and UAE businesses rank in Google Maps and local search, with strategy suited to an English and Arabic speaking audience.",
    },
    {
      question: "Can you help with Google Business Profile for a Dubai business?",
      answer:
        "Yes. We set up, verify, and optimize your listing so customers searching in Dubai can find and contact you.",
    },
    {
      question: "Do you also run social media and e-commerce marketing in the UAE?",
      answer:
        "Yes. Alongside local SEO we offer social media marketing, e-commerce growth, and lead generation for UAE brands.",
    },
    {
      question: "How long does it take to rank in Google Maps in Dubai?",
      answer:
        "A new or unoptimized profile usually needs a few weeks of consistent work before rankings move, and competitive Dubai categories build over months. The businesses that win are the ones with complete profiles, regular posts and a steady flow of genuine reviews.",
    },
    {
      question: "Can you help a new business in Dubai get its first customers from Google?",
      answer:
        "Yes. We set up your Google Business Profile correctly from day one, build your local SEO foundation, and promote your services so nearby customers can find and contact you.",
    },
    {
      question: "How do I choose an SEO agency in Dubai?",
      answer:
        "Ask what will be done each month — profile work, area pages, citations, reviews, reporting — and avoid anyone guaranteeing a #1 ranking. We start with a free review and a clear plan on WhatsApp at +92 313 0071224.",
    },
    {
      question: "How do I choose dubai local seo experts?",
      answer:
        "Look for profile-first work, district-level targeting, genuine review systems and clear reporting — and no ranking guarantees nobody can keep.",
    },
    {
      question: "Does local seo in dubai work district by district?",
      answer:
        "Yes. Google answers around the searcher, so services, photos and reviews naming your districts help you appear where customers actually are.",
    },
  ],
  "local-seo-saudi-arabia": [
    {
      question: "Which Saudi cities do you support?",
      answer:
        "We work with businesses in Riyadh, Jeddah, and Dammam, and can support other Saudi cities on request.",
    },
    {
      question: "Do you offer Google Business Profile optimization in Saudi Arabia?",
      answer:
        "Yes. We optimize your listing so customers searching nearby in Google Maps and local search can find your business.",
    },
    {
      question: "Can you manage reviews and reputation for a Saudi business?",
      answer:
        "Yes. We help you collect genuine reviews and respond to feedback so your business builds trust in local search.",
    },
    {
      question: "Do you offer social media marketing for Saudi businesses?",
      answer:
        "Yes. Alongside local SEO we run social media and content marketing tailored to the Saudi audience, so your brand stays visible between searches.",
    },
    {
      question: "How do I get started if my business is in Saudi Arabia?",
      answer:
        "Message us on WhatsApp or book a free consultation. We will review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "Does my Google profile need to be in Arabic for Saudi Arabia?",
      answer:
        "Yes — or at least properly bilingual. Most Saudi customers search in Arabic, and many switch between Arabic and English in the same session. We set up your business name, categories, services and posts to work in both languages, using the words customers in your city actually search with, not machine translation.",
    },
    {
      question: "Is local SEO different in Riyadh compared with Jeddah?",
      answer:
        "Yes. Riyadh searches district by district, in a deliberate, comparison-led way, while Jeddah's market is leisure-led — evenings, weekends and photos matter more there. The Eastern Province around Khobar and Dammam is different again, with a large expat audience. We build each city's signals separately rather than using one Kingdom-wide template.",
    },
    {
      question: "How do Saudi customers pick a business on Google Maps?",
      answer:
        "Mainly by rating, how recent the reviews are, and the photos — and listings are often screenshotted and shared over WhatsApp before anyone calls. That is why we treat review management as a growth channel: genuine reviews requested at the right moment, every review answered, and real photos kept up to date.",
    },
    {
      question: "What SEO services Saudi Arabia businesses need to rank on Google Maps?",
      answer:
        "Three things, done properly in both Arabic and English: a complete Google Business Profile with the right categories and services, a steady flow of genuine reviews that all get answered, and website pages that name the cities and districts you serve — Riyadh, Jeddah, Dammam or Khobar. Zubaida Digital handles all three online, with reporting in plain language.",
    },
    {
      question: "Are you SEO experts for Saudi Arabia (KSA)?",
      answer:
        "Yes. Zubaida Digital works as an SEO expert for businesses across KSA — Riyadh, Jeddah, Dammam and Khobar. We handle Google Business Profile optimization, bilingual Arabic/English local SEO and review management entirely online, and we report in plain language: rankings, calls and enquiries, not jargon. Message us on WhatsApp or book a free consultation and we will review your current presence in the Saudi market first.",
    },
    {
      question: "Why does local seo riyadh need district targeting?",
      answer:
        "Riyadh is too big for one pack. Services, photos and reviews naming your districts help Google place you where searchers are.",
    },
    {
      question: "Arabic or English for Saudi local SEO?",
      answer:
        "Both, properly — matched to how customers in each city actually search, not machine-translated afterthoughts.",
    },
  ],
  "local-seo-pakistan": [
    {
      question: "Do you offer local SEO in Pakistan?",
      answer:
        "Yes. We help businesses across Pakistan — in Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar and many more cities — get found on Google Maps and local search.",
    },
    {
      question: "Is local SEO useful for businesses in smaller cities and towns?",
      answer:
        "Very much. Many local businesses in smaller cities are still missing from Google Maps, so a well-optimized profile can bring in customers your competitors aren't reaching.",
    },
    {
      question: "How do I contact Zubaida Digital in Pakistan?",
      answer:
        "Call or WhatsApp 0313 0071224 or 0370 1167119, or book a free consultation on our booking page.",
    },
    {
      question: "Can you help my business appear on Google Maps if it is not listed yet?",
      answer:
        "Yes. We create and verify your Google Business Profile from scratch, add the right categories, services and photos, and set it up so customers in your city can find and call you.",
    },
    {
      question: "How much does local SEO cost in Pakistan?",
      answer:
        "It depends on your city, your category and how much competition you face. Our packages are built to be affordable for growing local businesses — book a free consultation and we will give you a clear quote for your business.",
    },
  ],
  "local-seo-canada": [
    {
      question: "Do you offer local SEO for businesses in Canada?",
      answer:
        "Yes. We help businesses across Canada, including Toronto, Vancouver, Calgary and Montreal, get found on Google Maps and local search. Everything is done online, so we can work with you wherever in Canada you are based.",
    },
    {
      question: "Can you help with Google Business Profile for a Canadian business?",
      answer:
        "Yes. We set up, verify and optimize your listing with the right categories, services and photos, so customers searching nearby in Canada can find and contact you.",
    },
    {
      question: "Do you work with businesses in smaller Canadian cities and towns?",
      answer:
        "Yes, and smaller markets are often a big opportunity: competition for the Maps 3-pack is lower, so a well-optimized profile can start bringing in customers sooner.",
    },
    {
      question: "Can you support businesses that serve English and French speaking customers?",
      answer:
        "Yes. We tailor local SEO and content strategy for English and French speaking audiences, which matters for businesses serving Quebec and bilingual communities.",
    },
    {
      question: "Do Saudi customers search in Arabic or English?",
      answer:
        "Arabic first for most consumer categories, with English close behind in business and expat-heavy areas. We build profiles and pages that read naturally in both, so a search in either language finds a complete, trustworthy listing.",
    },
    {
      question: "Is Google Maps really how Saudi customers find businesses?",
      answer:
        "Yes — Maps is the default discovery tool for restaurants, clinics, salons and home services across Riyadh, Jeddah and the Eastern Province, and the star rating is usually the deciding factor. That is why review management is built into everything we do for Saudi clients.",
    },
    {
      question: "Does local SEO work in smaller Pakistani cities?",
      answer:
        "Yes — often better than in the big cities. In places like Multan, Sialkot, Gujranwala or Peshawar, very few businesses have a complete Google profile, so a properly built listing with real reviews can reach the top of Maps quickly and start bringing calls within weeks.",
    },
    {
      question: "My customers search in both Urdu and English — does that matter?",
      answer:
        "It does. Many Pakistani customers type services in Roman Urdu or a mix of both languages. We write your profile services and website content around the terms people actually use, so you show up for both kinds of searches instead of only one.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-uk": [
    {
      question: "Do you offer local SEO across the UK, not just London?",
      answer:
        "Yes. We work with businesses across England, Scotland and Wales — including Manchester, Birmingham, Leeds and Glasgow — and everything is done online.",
    },
    {
      question: "Which UK cities do you cover?",
      answer:
        "Any city or town in the UK. London, Manchester, Birmingham, Leeds and Glasgow are common starting points, but our online service covers the whole country, including smaller towns where competition is lower.",
    },
    {
      question: "Can you help if my business is not on Google Maps yet?",
      answer:
        "Yes. We create and verify your Google Business Profile from scratch, add the right categories, services and photos, and set it up so customers in your area can find and call you.",
    },
    {
      question: "How long does local SEO take to show results in the UK?",
      answer:
        "Most businesses start seeing movement within a few weeks, with stronger rankings building over the following months. Competitive cities take longer, which is why consistent profile activity and genuine reviews matter.",
    },
    {
      question: "Can one campaign cover several UK cities?",
      answer:
        "Yes — that is exactly how we run it. Each city gets its own profile setup and local pages, because Google ranks you market by market, but the programme, reporting and review strategy are managed together so you see one clear picture of progress across the UK.",
    },
    {
      question: "Do you work with businesses anywhere in the UK?",
      answer:
        "Yes — England, Scotland, Wales and Northern Ireland, from London boroughs to small towns. Everything is handled online; where you are based changes the competition, not the process. Tell us your areas on WhatsApp and we will assess each one honestly.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps.",
    },
  ],
  "local-seo-usa": [
    {
      question: "Do you offer local SEO for businesses in the USA?",
      answer:
        "Yes. We work with businesses in every US state, fully online — from New York and Los Angeles to Chicago, Houston and smaller cities and towns.",
    },
    {
      question: "Can you help with Google Business Profile for a US business?",
      answer:
        "Yes. We set up, verify and optimize your listing so your business can compete for the Google Maps 3-pack and turn 'near me' searches into calls and bookings.",
    },
    {
      question: "Which US cities do you support?",
      answer:
        "All of them. New York, Los Angeles, Chicago and Houston are examples, not limits — if your customers search for you on Google, we can build your local presence.",
    },
    {
      question: "Do you build citations and manage reviews for US businesses?",
      answer:
        "Yes. We build consistent listings on major US directories and help you collect genuine reviews and respond to feedback, which builds the trust signals local rankings depend on.",
    },
    {
      question: "How do I get started from the USA?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "How does local seo usa work across many cities?",
      answer:
        "One strong profile per real location, city pages where demand justifies them, and reviews naming where work happened.",
    },
    {
      question: "Can an online team handle US local SEO?",
      answer:
        "Yes — profiles, pages, citations and reporting are all online work, with WhatsApp access and monthly movement reports.",
    },
  ],
  "local-seo-karachi": [
    {
      question: "Do you offer local SEO services in Karachi?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Karachi — including Clifton, DHA, Gulshan-e-Iqbal, North Nazimabad, Saddar and PECHS. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Karachi?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Karachi business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Which Karachi businesses benefit most from local SEO?",
      answer:
        "Any business customers look for nearby: restaurants and cafes, dental and medical clinics, salons, car wash and detailing services, real estate, home services and retail shops. In Karachi the businesses in the Maps 3-pack take most of the calls — local SEO is how you get into that pack.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Karachi?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-lahore": [
    {
      question: "Do you offer local SEO services in Lahore?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Lahore — including DHA, Gulberg, Johar Town, Model Town, Bahria Town and Wapda Town. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Lahore?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Lahore business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Why do Lahore businesses need a local SEO expert?",
      answer:
        "Lahore customers compare options on Google first — ratings, photos and how complete your profile looks decide who gets the call. A local SEO expert makes sure your business shows up first and looks like the obvious choice.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Lahore?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-islamabad": [
    {
      question: "Do you offer local SEO services in Islamabad?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Islamabad — including F-6, F-7, F-11, G-9, Blue Area, Bahria Town and DHA Phase 2. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Islamabad?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Islamabad business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can local SEO help a new Islamabad business?",
      answer:
        "Yes — new businesses in Islamabad can compete quickly because local rankings depend on how well your profile is optimized, not just how old your business is. A complete profile with the right categories, services and early genuine reviews can reach the Maps pack fast.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Islamabad?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-rawalpindi": [
    {
      question: "Do you offer local SEO services in Rawalpindi?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Rawalpindi — including Saddar, Commercial Market, Bahria Town, DHA, Satellite Town and Chaklala. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Rawalpindi?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Rawalpindi business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Is local SEO worth it for a Rawalpindi shop or service?",
      answer:
        "Yes — Rawalpindi's online competition is low, so a properly optimized profile can rank quickly and keep bringing calls without paid ads. For many local businesses it is the cheapest customer channel they have.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Rawalpindi?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-faisalabad": [
    {
      question: "Do you offer local SEO services in Faisalabad?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Faisalabad — including Eden Gardens, Madina Town, Gulberg, Peoples Colony and D Ground area. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Faisalabad?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Faisalabad business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can you help Faisalabad manufacturers too?",
      answer:
        "Yes. Alongside local services, we help Faisalabad manufacturers and exporters build a credible Google presence — a complete profile and website signals make it easier for buyers to find and trust your business.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Faisalabad?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-multan": [
    {
      question: "Do you offer local SEO services in Multan?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Multan — including Bosan Road, Gulgasht Colony, Multan Cantt, Old City and Shah Rukn-e-Alam area. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Multan?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Multan business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Is Multan's online competition really low?",
      answer:
        "Compared with Lahore or Karachi, yes — most Multan businesses have incomplete Google profiles. That means a well-optimized business can reach the top local results faster and hold the position.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Multan?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-peshawar": [
    {
      question: "Do you offer local SEO services in Peshawar?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Peshawar — including University Town, Hayatabad, Saddar, Peshawar Cantt and Ring Road. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Peshawar?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Peshawar business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Which Peshawar businesses get the most from local SEO?",
      answer:
        "Clinics and hospitals, academies and education services, restaurants and food outlets, car services and retail shops — any business whose customers are nearby and searching with intent to visit or call.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Peshawar?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-hyderabad-pakistan": [
    {
      question: "Do you offer local SEO services in Hyderabad?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Hyderabad — including Latifabad, Qasimabad, Saddar, Hirabad and Auto Bhan Road. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Hyderabad?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Hyderabad business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can a small Hyderabad business rank on Google Maps?",
      answer:
        "Yes — Maps rankings are local, so a small business with a complete, well-reviewed profile can outrank bigger competitors nearby. Hyderabad's low online competition makes that even more achievable.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Hyderabad?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-sialkot": [
    {
      question: "Do you offer local SEO services in Sialkot?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Sialkot — including Sialkot Cantt, Sambrial, Daska Road, Kashmir Road and the industrial estates. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Sialkot?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Sialkot business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "How does local SEO help a Sialkot exporter?",
      answer:
        "Buyers vet suppliers on Google before making contact. A verified, complete and well-reviewed profile — matched with consistent listings — makes your factory look established and reachable, which supports every export enquiry.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Sialkot?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-gujranwala": [
    {
      question: "Do you offer local SEO services in Gujranwala?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Gujranwala — including Satellite Town, Model City, Wapda Town, G.T. Road and Civil Lines. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Gujranwala?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Gujranwala business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Do Gujranwala manufacturers need Google profiles?",
      answer:
        "Yes — traders and buyers search Google for suppliers by city and product. A complete profile with your categories, photos and reviews puts your business in front of them instead of a competitor's.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Gujranwala?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-quetta": [
    {
      question: "Do you offer local SEO services in Quetta?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Quetta — including Jinnah Road, Satellite Town, Samungli Road, Brewery Road and Quetta Cantt. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Quetta?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Quetta business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Why start local SEO in Quetta now?",
      answer:
        "Because the first businesses to optimize usually hold the top spots for a long time. In Quetta the cost of ranking is low today — that advantage disappears once competitors start.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Quetta?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-bahawalpur": [
    {
      question: "Do you offer local SEO services in Bahawalpur?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Bahawalpur — including Satellite Town, Model Town, Civil Lines, University Chowk and Yazman Road. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Bahawalpur?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Bahawalpur business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Which Bahawalpur businesses should start first?",
      answer:
        "Clinics, academies and schools, restaurants, salons and retail shops gain the fastest — their customers already search locally, and few competitors have optimized profiles yet.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Bahawalpur?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-sukkur": [
    {
      question: "Do you offer local SEO services in Sukkur?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Sukkur — including New Sukkur, Old Sukkur, Rohri, Military Road and Airport Road. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Sukkur?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Sukkur business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can one profile cover Sukkur and Rohri customers?",
      answer:
        "Yes — a well-built profile with the right service areas shows up for searches across the Sukkur–Rohri area, so one strong listing can serve both sides of the river.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Sukkur?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-abbottabad": [
    {
      question: "Do you offer local SEO services in Abbottabad?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Abbottabad — including Main Mansehra Road, Supply, Mandian, Jinnahabad and the Galyat route. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Abbottabad?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Abbottabad business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "How do Abbottabad hotels and guest houses get more bookings from Google?",
      answer:
        "Travellers pick from the top Maps results with good photos and recent reviews. An optimized profile with the right categories and a steady flow of genuine reviews puts your property in that shortlist.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Abbottabad?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-mardan": [
    {
      question: "Do you offer local SEO services in Mardan?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Mardan — including Mardan city center, Sheikh Maltoon Town, Nowshera Road and College Chowk area. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Mardan?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Mardan business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Is Mardan too small for local SEO to matter?",
      answer:
        "No — local SEO works best exactly in markets like Mardan, where customers search on mobile and few businesses have optimized. Rankings come faster and cost less to hold.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Mardan?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-rahim-yar-khan": [
    {
      question: "Do you offer local SEO services in Rahim Yar Khan?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Rahim Yar Khan — including Rahim Yar Khan city, Sadiqabad Road, Khanpur Road and the industrial area. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Rahim Yar Khan?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Rahim Yar Khan business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can local SEO bring customers from outside the city?",
      answer:
        "Yes — service-area settings and the right categories let your profile appear for searches across the district's towns, not just inside Rahim Yar Khan city.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Rahim Yar Khan?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-sheikhupura": [
    {
      question: "Do you offer local SEO services in Sheikhupura?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Sheikhupura — including Sheikhupura city, Civil Lines, Housing Colony, Lahore Road and the industrial estates. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Sheikhupura?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Sheikhupura business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Do Sheikhupura businesses show up in Lahore searches?",
      answer:
        "Businesses near the boundary can — with correct service areas and categories, your profile can appear for relevant searches from both cities, doubling your reach.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Sheikhupura?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-larkana": [
    {
      question: "Do you offer local SEO services in Larkana?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Larkana — including Larkana city, Bakrani Road, VIP Road, Station Road and Empire Road area. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Larkana?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Larkana business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Why is Larkana a good market to start local SEO?",
      answer:
        "Search demand exists — customers use Google daily — but almost no local business has optimized. Early movers rank quickly and tend to stay on top.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Larkana?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-kasur": [
    {
      question: "Do you offer local SEO services in Kasur?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Kasur — including Kasur city, Khara Road, Ferozepur Road and the food street areas. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Kasur?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Kasur business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can Kasur food businesses really get customers from Google?",
      answer:
        "Yes — people travel to Kasur for its food and search Google on the way. The businesses in the Maps pack with strong photos and reviews take most of those visitors.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Kasur?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-dera-ghazi-khan": [
    {
      question: "Do you offer local SEO services in Dera Ghazi Khan?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Dera Ghazi Khan — including Dera Ghazi Khan city, Jampur Road, Multan Road, Block areas and the bypass. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Dera Ghazi Khan?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Dera Ghazi Khan business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Who searches for Dera Ghazi Khan businesses on Google?",
      answer:
        "Local residents, district villagers coming into the city, and travellers passing through — all of them use Maps to choose where to stop, buy or book.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Dera Ghazi Khan?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-australia": [
    {
      question: "Do you offer local SEO services in Australia?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Australia — including Sydney, Melbourne, Brisbane, Perth, Adelaide and regional towns. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Australia?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Australia business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can you work with an Australian business remotely?",
      answer:
        "Completely. Local SEO and Google Business Profile management are done online — we optimize your profile, build citations and manage reviews while you run your business, with updates and reports sent on Australian time.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Australia?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-new-zealand": [
    {
      question: "Do you offer local SEO services in New Zealand?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in New Zealand — including Auckland, Wellington, Christchurch, Hamilton, Tauranga and regional towns. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in New Zealand?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your New Zealand business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Is local SEO worth it for a small New Zealand town?",
      answer:
        "Often even more than in a big city — with few optimized competitors, a complete profile with genuine reviews can put a small-town business at the top of every local search that matters.",
    },
    {
      question: "Do you also work with businesses in smaller areas around New Zealand?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-ireland": [
    {
      question: "Do you offer local SEO services in Ireland?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Ireland — including Dublin, Cork, Galway, Limerick, Waterford and towns across Ireland. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Ireland?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Ireland business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Do you work with Irish trades and service businesses?",
      answer:
        "Yes — plumbers, electricians, builders, clinics, salons and retailers are exactly the businesses local SEO helps most, because their customers search with a town or suburb name plus the service.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Ireland?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "Do you work with businesses outside Dublin?",
      answer:
        "Yes — Cork, Galway, Limerick, Waterford and county towns across Ireland. Outside Dublin the competition for the Maps 3-pack is often lighter, so a complete, well-reviewed profile can start bringing in customers sooner. The work is identical; only the market changes.",
    },
    {
      question: "Does my Irish business need a .ie website to rank locally?",
      answer:
        "No — a .ie domain can help signal an Irish focus, but Google ranks your business mainly on your Business Profile, reviews, citations and local content. A .com or .co.uk site with proper Irish local SEO can and does rank in Irish towns and cities.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-germany": [
    {
      question: "Do you offer local SEO services in Germany?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Germany — including Berlin, Munich, Hamburg, Frankfurt, Cologne and Düsseldorf. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Germany?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Germany business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can you help a business in Germany that serves English-speaking customers?",
      answer:
        "Yes — that is exactly our focus in Germany. We optimize your profile and content for the English searches your international customers actually make, and handle everything with you in English.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Germany?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "Do my Google profile and website need to be in German?",
      answer:
        "For German customers, yes — the profile services, categories and local pages should use the German search terms people actually type on Google.de. An English-only presence misses most local searches. We structure the German keywords and content layout for you as part of the setup.",
    },
    {
      question: "Which German cities do you cover?",
      answer:
        "Any — Berlin, Munich, Hamburg, Frankfurt, Cologne, Stuttgart and smaller towns alike. The work is done online, and smaller German markets often have lighter competition, so a complete profile can reach the Maps pack faster there than in the big cities.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "What matters most for local seo germany visibility?",
      answer:
        "Accuracy and proof: correct categories and hours, consistent details, real photos and a steady flow of genuine reviews.",
    },
    {
      question: "Can you work with German businesses fully online?",
      answer:
        "Yes — profile, pages, citations and reporting are online work, with direct WhatsApp access throughout.",
    },
  ],
  "local-seo-netherlands": [
    {
      question: "Do you offer local SEO services in Netherlands?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Netherlands — including Amsterdam, Rotterdam, Utrecht, Eindhoven and The Hague. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Netherlands?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Netherlands business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Do Dutch customers really search in English?",
      answer:
        "Many do — especially in Amsterdam and the international business community. Businesses that optimize for both English and local searches capture demand their competitors miss.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Netherlands?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-singapore": [
    {
      question: "Do you offer local SEO services in Singapore?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Singapore — including Orchard, Tampines, Jurong, Woodlands, Ang Mo Kio and island-wide. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Singapore?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Singapore business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "How competitive is local SEO in Singapore?",
      answer:
        "Very — which is exactly why it pays. In a dense city-state, the businesses in the Maps 3-pack are visible to the whole island; a fully optimized profile is the difference between being found and being invisible.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Singapore?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "Do Singapore customers really search on Google Maps that much?",
      answer:
        "Yes — Singapore is one of the most mobile-first markets in the world, and \"near me\" and neighbourhood searches on Google are how most people pick a nearby business. If your business is not in the Maps 3-pack for your area, most of those customers never see you at all.",
    },
    {
      question: "My business serves the whole island — how does local SEO work then?",
      answer:
        "Your profile's service areas and your website need to state that coverage properly, district by district, so Google can connect you with searches across Singapore instead of treating you as a single-location business. We set that structure up and support it with area-level content and reviews.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-uae": [
    {
      question: "Do you offer local SEO services in United Arab Emirates?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in United Arab Emirates — including Dubai, Abu Dhabi, Sharjah, Ajman and the Northern Emirates. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in United Arab Emirates?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your United Arab Emirates business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Do you already work with businesses in the UAE?",
      answer:
        "Yes — we support UAE companies in car lift and transport services, tourism and local services with Google Business Profile management and daily branded posting. That hands-on UAE experience goes into every new client's strategy.",
    },
    {
      question: "Do you also work with businesses in smaller areas around United Arab Emirates?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "Should my UAE Google profile be in Arabic or English?",
      answer:
        "Both. UAE customers search in English and Arabic, and Google shows your business in the searcher's language where it can. We set your name, services and posts up bilingually so you are visible and trustworthy to local and expat customers alike.",
    },
    {
      question: "Can one profile cover Dubai, Abu Dhabi and Sharjah?",
      answer:
        "One profile can list service areas across all three emirates, but rankings are strongest near your base. Businesses with real operations in more than one emirate usually do better with a properly structured presence for each — we will tell you honestly which setup fits how you actually operate.",
    },
    {
      question: "Do you offer local SEO in Sharjah and Abu Dhabi as well as Dubai?",
      answer:
        "Yes. Dubai is only one of the UAE's local markets. We run dedicated local SEO for Sharjah — Al Majaz, Al Qasimia, Al Nahda, Rolla — and for Abu Dhabi — Corniche Road, Khalifa City, Yas Island and the other island districts — as well as Dubai itself. Each emirate gets its own profiles and pages, because customers in Sharjah and Abu Dhabi search by their own areas and Google answers with businesses that name them.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "Can one programme cover Dubai, Abu Dhabi and Sharjah?",
      answer:
        "Yes, built emirate by emirate with honest service areas and pages for each market, rather than duplicate listings that risk suspension.",
    },
    {
      question: "Can one profile cover local seo uae searches everywhere?",
      answer:
        "One profile per real location, with honest service areas. Duplicate listings risk suspension; separate locations get separate profiles.",
    },
    {
      question: "Consultant or provider for UAE local SEO?",
      answer:
        "A consultant directs your team; a provider runs the work. We offer both and recommend after reviewing your current presence.",
    },
  ],
  "local-seo-sharjah": [
    {
      question: "Do you offer local SEO services in Sharjah?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses across Sharjah — including Al Majaz, Al Qasimia, Al Nahda, Rolla, Al Khan, Al Taawun, Bu Tina and University City. We optimize your Google Business Profile and local SEO so customers searching in your area find and contact you. Everything is done online, so getting started is simple wherever in the emirate you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Sharjah?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Sharjah business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Is Sharjah a separate market from Dubai for local SEO?",
      answer:
        "Yes. Google ranks local results by how close your business is to the searcher, so someone searching in Al Majaz or Rolla sees Sharjah businesses first — Dubai listings rarely appear. Even if you also serve Dubai, your business needs its own Sharjah signals: a profile and pages that name the areas you cover.",
    },
    {
      question: "Why is local SEO easier to win in Sharjah than in Dubai?",
      answer:
        "Because far fewer Sharjah businesses have optimized their Google presence. Most still rely on word of mouth, so a complete profile with the right category and a steady flow of genuine reviews can reach the Maps 3-pack faster here. Al Majaz and Al Qasimia are the most competitive parts; smaller pockets like Bu Tina and the industrial areas are lighter still.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-abu-dhabi": [
    {
      question: "Do you offer local SEO services in Abu Dhabi?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses across Abu Dhabi — including Corniche Road, Al Khalidiyah, Al Mushrif, Khalifa City, Yas Island, Al Reem Island, Saadiyat Island and Mussafah. We optimize your Google Business Profile and local SEO so customers searching in your area find and contact you. Everything is done online, so getting started is simple wherever in the capital you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Abu Dhabi?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Abu Dhabi business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Is Abu Dhabi a separate market from Dubai for local SEO?",
      answer:
        "Yes. Google ranks local results by how close your business is to the searcher, so someone searching in Khalifa City or on Al Reem Island sees Abu Dhabi businesses first — Dubai listings rarely appear. Even if you also serve Dubai, your business needs its own Abu Dhabi signals: a profile and pages that name the areas you cover.",
    },
    {
      question: "Why is local SEO easier to win in Abu Dhabi than in Dubai?",
      answer:
        "Because in many categories far fewer Abu Dhabi businesses have optimized their Google presence. Government, tourism and hospitality take the headlines, but most local clinics, salons, cafés, trades and service companies still rely on word of mouth, so a complete profile with the right category and a steady flow of genuine reviews can reach the Maps 3-pack faster here. Corniche Road and Al Khalidiyah are the most competitive parts; the island districts and Mussafah are lighter still.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "What does an seo expert in abu dhabi actually do first?",
      answer:
        "Audit the profile: categories, services, areas, photos, reviews and consistency — then fix in the order that moves visibility fastest.",
    },
    {
      question: "Which Abu Dhabi areas should I target?",
      answer:
        "Where you already win work and where your customers search. We map areas with you rather than claiming the whole emirate thinly.",
    },
  ],
  "local-seo-manchester": [
    {
      question: "Do you offer local SEO services in Manchester?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Manchester — including Manchester city center, Salford, Didsbury, Chorlton, Altrincham and Stockport. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Manchester?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Manchester business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can a Manchester business outrank bigger competitors locally?",
      answer:
        "Yes — Maps rankings are earned street by street. A complete profile with the right categories, photos and a steady flow of genuine reviews regularly beats larger competitors in the same area.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Manchester?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "Should we target central Manchester or the suburbs first?",
      answer:
        "Usually the suburbs first. Areas like Didsbury, Sale, Altrincham and Stockport have strong demand with far less competition than the Northern Quarter or Spinningfields, so wins come faster — and the authority you build there helps your central rankings too.",
    },
    {
      question: "How does the student market change local SEO in Manchester?",
      answer:
        "Demand in student areas like Fallowfield and Rusholme surges at term starts and drops in summer. We time review pushes and content around the academic calendar so your profile is at its strongest exactly when new students are searching.",
    },
    {
      question: "Is Salford separate from Manchester for local SEO?",
      answer:
        "Yes. Salford runs its own Maps packs — a searcher in MediaCityUK, Salford Quays or Eccles sees Salford businesses first, and a city-centre Manchester listing will not automatically appear. If your business is based in Salford, your profile and website pages should lead with Salford; you can still pick up Manchester searches where distance and relevance allow.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "What does an SEO consultant Manchester businesses hire actually do each month?",
      answer:
        "The steady work that wins the Maps pack: keeping your Google Business Profile complete and accurate, adding fresh photos and posts, requesting and answering reviews, fixing citations, and strengthening the pages for the areas you serve — Salford, Didsbury, Stockport or wherever your customers are. You see all of it in a monthly report, and you deal with us directly on WhatsApp.",
    },
    {
      question: "What do your local SEO services in Manchester include?",
      answer:
        "Google Business Profile optimization, borough and town pages, citation building, review management and monthly reporting — aimed at calls from Manchester, Salford, Stockport and the areas you serve.",
    },
    {
      question: "What should local seo services manchester include?",
      answer:
        "Google Business Profile optimization, area-level pages, citations, review generation and monthly reporting — tied to the towns and neighbourhoods you actually serve.",
    },
    {
      question: "How much do local SEO services in Manchester cost?",
      answer:
        "It depends on your market, competition and how much work your presence needs — city-centre packs take more than quieter suburb ones. We review your current Google presence free first, then give a clear quote before you commit to anything. WhatsApp +92 313 0071224 to start.",
    },
    {
      question: "Can a Manchester firm also win seo tameside searches?",
      answer:
        "Yes, with honest service areas and town-level signals. Tameside has its own local pack, so we treat it as its own market rather than an afterthought.",
    },
  ],
  "local-seo-birmingham": [
    {
      question: "Do you offer local SEO services in Birmingham?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Birmingham — including Birmingham city center, Jewellery Quarter, Digbeth, Edgbaston, Solihull and Sutton Coldfield. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Birmingham?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Birmingham business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Which Birmingham businesses benefit most from local SEO?",
      answer:
        "Trades, restaurants and takeaways, clinics, salons, car services and professional firms — any business whose customers search with a Birmingham area name plus the service they need.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Birmingham?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How long does it take to rank in the Birmingham Maps 3-pack?",
      answer:
        "Profile fixes — categories, services, photos — can lift visibility within a few weeks. Competitive areas like the city centre and Solihull usually take two to three months of consistent reviews and citations to break into the pack, and we show you the movement in monthly reports rather than asking you to take it on trust.",
    },
    {
      question: "I serve the whole West Midlands, not just Birmingham — can one profile cover that?",
      answer:
        "Yes, if it is set up correctly. Your profile's service areas can cover Birmingham, Solihull, Sutton Coldfield, West Bromwich, Dudley and Walsall, and your website should name those areas too, so Google connects you with searches across the West Midlands instead of a single postcode.",
    },
    {
      question: "Searches like 'SEO West Midlands' are growing — should I target the region or just Birmingham?",
      answer:
        "Both, in the right order. Google ranks Maps results around the searcher's location, so the foundation is a complete profile for your actual base, with reviews and photos that prove it. Service areas and town-level website pages then extend that presence across the West Midlands. Region-wide wording on its own wins nothing — it is the town-by-town proof underneath it that Google rewards.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "Why hire an SEO consultant Birmingham businesses can deal with directly?",
      answer:
        "Because local SEO is ongoing work, not a one-off fix — profiles, reviews and citations need attention every month. With Zubaida Digital you deal directly with the consultant doing the work, not an account manager: your Google Business Profile, review flow and area pages are worked on monthly, and you get a clear report on what changed across Birmingham and the West Midlands, in plain language and honest timelines.",
    },
    {
      question: "How much does local SEO in Birmingham cost?",
      answer:
        "It depends on your market, competition and how much work your Google presence needs. Message us on WhatsApp at +92 313 0071224 for a free review and a clear quote before you commit — we do not publish one-size prices because Birmingham city centre and a smaller West Midlands town are very different markets.",
    },
    {
      question: "Do you work as an SEO consultant in the West Midlands?",
      answer:
        "Yes. We run full local SEO programmes as an agency, and we also work consultant-style: audit, plan and direction for businesses that want to implement with their own team.",
    },
    {
      question: "How do I choose help for local seo birmingham searches?",
      answer:
        "Compare proof, not promises: a complete Google Business Profile, genuine recent reviews, town-level pages and clear monthly reporting. We start with a free review of your current presence and tell you honestly what your market will take.",
    },
    {
      question: "Can one profile support seo west midlands visibility too?",
      answer:
        "Yes — honest service areas, consistent citations and reviews naming the towns you serve let one strong profile support searches across Birmingham, Sutton Coldfield, Walsall and Wolverhampton.",
    },
  ],
  "local-seo-leeds": [
    {
      question: "Do you offer local SEO services in Leeds?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Leeds — including Leeds city center, Headingley, Horsforth, Roundhay, Chapel Allerton and Morley. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Leeds?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Leeds business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "How fast can a Leeds business see results from local SEO?",
      answer:
        "Profile improvements show in local visibility within weeks in most Leeds areas, with stronger gains as reviews and citations build. We report progress clearly so you can see rankings and calls moving.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Leeds?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "Do reviews really change Leeds local rankings?",
      answer:
        "Yes — rating and review count are among the strongest Maps ranking signals, and in Leeds they are usually the difference between the three businesses a customer compares. A steady system for asking happy customers at the right moment matters more than a one-off push.",
    },
    {
      question: "We have two locations in Leeds — do we need two Google profiles?",
      answer:
        "Yes. Google allows one profile per real location, and each should be optimized for its own area — a Headingley profile and a Morley profile, for example. Two well-run profiles cover far more of the Leeds map than one profile trying to stretch.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "Does the student market in Headingley affect local SEO?",
      answer:
        "Yes. Demand in Headingley follows the academic calendar — surges at term starts and around the summer letting changeover, quieter in the holidays. We time review pushes to the busy weeks and keep your hours and services accurate year-round, so your profile is at its strongest exactly when Headingley is spending.",
    },
    {
      question: "When should I hire an SEO consultant Leeds businesses can work with online?",
      answer:
        "When your competitors are sitting in the Maps 3-pack and you are not — or when your reviews have stalled and your profile has not been touched in months. Everything is handled online: profile optimization, citation building, a review system and area pages for the centre, Headingley, Horsforth and the outer towns, with plain-language reporting so you can see rankings, calls and enquiries moving.",
    },
    {
      question: "What do seo services leeds packages usually include?",
      answer:
        "Profile optimization, local pages, citations and review management, reported monthly. We tailor scope to your market instead of selling a fixed bundle.",
    },
    {
      question: "Consultant or agency for Leeds local SEO?",
      answer:
        "A consultant suits firms with in-house help; a managed service suits owners who want it handled. We offer both and recommend honestly after a free review.",
    },
  ],
  "local-seo-glasgow": [
    {
      question: "Do you offer local SEO services in Glasgow?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Glasgow — including Glasgow City Centre, West End, Southside, East End, Paisley and Clydebank. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Glasgow?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Glasgow business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Do you work with businesses elsewhere in Scotland too?",
      answer:
        "Yes — Glasgow is the largest market, but we support businesses across Scotland, including Edinburgh, Aberdeen and Dundee, all handled online.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Glasgow?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "Does my exact area of Glasgow matter for local SEO?",
      answer:
        "Yes. Google ranks you most strongly near your location, so a West End business and a Southside business effectively compete in different packs. We build your profile and pages around the neighbourhoods you actually serve — Partick, Shawlands, Finnieston, the city centre — so you are strong where your customers are.",
    },
    {
      question: "Can you help a Glasgow business get found across Scotland?",
      answer:
        "Yes. Glasgow is the natural base for Scotland-wide demand — searches like \"local seo scotland\" start here. We strengthen your Glasgow presence first, then build the signals that help you appear for wider Scottish searches in your category.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "Do I need a Glasgow address to rank in Glasgow?",
      answer:
        "You need a genuine Glasgow base. Google ranks businesses most strongly around their real location, so a real shop, office or studio in the city works — but a borrowed or virtual address risks suspension and rarely ranks well. Businesses that visit customers, like trades and mobile services, can hide their address and rank by service area instead; we set that up correctly.",
    },
    {
      question: "How do I choose an SEO consultant Glasgow businesses can rely on?",
      answer:
        "Look for three things: they talk about your neighbourhoods, not just Glasgow in general; they report on rankings, calls and reviews rather than making promises; and you can reach them directly. Zubaida Digital works online with direct WhatsApp contact, builds your presence neighbourhood by neighbourhood — West End, Southside, East End — and reports honestly on what is moving.",
    },
    {
      question: "How do I rank for \"near me\" searches in Glasgow?",
      answer:
        "A complete Google Business Profile with the right categories, services naming your areas, fresh photos and steady genuine reviews. Proximity matters, but completeness and proof decide between nearby competitors.",
    },
    {
      question: "How do near me seo glasgow searches get decided?",
      answer:
        "Proximity, relevance and prominence: your real location, categories and services that match the search, and reviews and citations that prove you. We strengthen the parts you control.",
    },
    {
      question: "Are Bearsden and Milngavie worth targeting separately?",
      answer:
        "Often yes — suburb packs usually have lighter competition than the city centre, so a complete profile can win enquiries there while city visibility builds.",
    },
  ],
  "local-seo-tameside": [
    {
      question: "Where can I find SEO services in Tameside?",
      answer:
        "Zubaida Digital provides SEO services in Tameside for small and local businesses — Google Business Profile optimization, local SEO, review building and town-level pages for Ashton-under-Lyne, Denton, Hyde, Stalybridge and the rest of the borough. Message us on WhatsApp at +92 313 0071224 or book a free consultation and we will tell you honestly what your business needs first.",
    },
    {
      question: "Do you offer local SEO services in Tameside?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses across Tameside — including Ashton-under-Lyne, Denton, Hyde, Stalybridge, Dukinfield, Audenshaw, Droylsden and Mossley. We optimize your Google Business Profile and local SEO so customers searching in your town find and contact you. Everything is done online, so getting started is simple wherever in the borough you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Tameside?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Tameside business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Is Tameside a separate market from Manchester for local SEO?",
      answer:
        "Yes. Google ranks local results by how close your business is to the searcher, so someone searching in Hyde or Stalybridge sees Tameside businesses first — city-centre Manchester listings rarely appear. Even if you also serve Manchester, your business needs its own Tameside signals: a profile and pages that name the towns you cover.",
    },
    {
      question: "Why is local SEO easier to win in Tameside than in central Manchester?",
      answer:
        "Because far fewer Tameside businesses have optimized their Google presence. Most still rely on word of mouth, so a complete profile with the right category and a steady flow of genuine reviews can reach the Maps 3-pack faster here. Ashton-under-Lyne, the borough's biggest town, is the most competitive part; smaller towns like Mossley and Dukinfield are lighter still.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
    {
      question: "Which Tameside town should I target first?",
      answer:
        "Your own. Google ranks you most strongly around your real location, so the town your business is actually in — Denton, Hyde, Stalybridge or any other — is always the fastest pack to win. Ashton-under-Lyne is the borough's biggest and most competitive market; the smaller towns are usually quicker wins, and authority earned there carries across the borough.",
    },
    {
      question: "Do my reviews need to mention my town?",
      answer:
        "It helps. Reviews that name the town and the service — a completed job in Hyde, a happy customer in Ashton-under-Lyne — reinforce exactly the searches you want to win. We build a simple system for asking customers at the right moment, so the reviews sound like your customers, not like a script.",
    },
    {
      question: "I serve Manchester as well — do I need a second Google profile?",
      answer:
        "Only if you have a second real location. Google's rule is one profile per genuine address; a Tameside business can cover east Manchester through properly set service areas on its single profile. Never create a profile at an address you do not occupy — it risks suspension and usually ranks in neither market.",
    },
    {
      question: "What does an SEO consultant in Tameside actually do?",
      answer:
        "Audit your Google presence town by town — Ashton, Hyde, Stalybridge, Denton and beyond — then fix the profile, pages, citations and reviews that decide who appears in each local pack, with clear monthly reporting.",
    },
    {
      question: "Why hire an seo consultant tameside businesses can reach directly?",
      answer:
        "You get audit, direction and honest reporting without agency layers — and managed help if you would rather hand the work over.",
    },
    {
      question: "What does a digital marketing consultant in Tameside do?",
      answer:
        "Connects the pieces in the right order: Google Business Profile and town-level local SEO first, then social content and a clear booking path, with monthly reporting on rankings, calls and enquiries across Ashton-under-Lyne, Hyde, Stalybridge, Denton and the rest of the borough.",
    },
    {
      question: "Which Tameside towns should I target first?",
      answer:
        "The towns where you already win work and where competition is lightest. We map that with you before building pages or citations.",
    },
  ],
  "local-seo-west-midlands": [
    {
      question: "Do you offer SEO services in the West Midlands?",
      answer:
        "Yes. Zubaida Digital provides SEO services across the West Midlands — Birmingham, Wolverhampton, Coventry, Dudley, Walsall, West Bromwich, Solihull and Sutton Coldfield. We optimize your Google Business Profile and build town-level local SEO so customers searching in your town find and contact you. Everything is done online, so getting started is simple wherever in the region you are based.",
    },
    {
      question: "What does an SEO consultant in the West Midlands do?",
      answer:
        "An SEO consultant for the West Midlands builds the signals Google uses to rank local businesses town by town: a complete Google Business Profile with honest service areas, website pages that name the towns you serve, consistent citations in UK directories, and a steady flow of genuine reviews. Because every West Midlands town runs its own Maps 3-pack, the work is about claiming each of your towns properly — not one generic regional listing.",
    },
    {
      question: "Which West Midlands towns do you cover?",
      answer:
        "Birmingham, Wolverhampton, Coventry, Dudley, Walsall, West Bromwich, Solihull, Sutton Coldfield and the towns between them. If your business serves several towns, we build the strongest one first — usually your home town, where competition is lightest and reviews are easiest to earn — and let that authority carry into the neighbouring packs.",
    },
    {
      question: "Is one Google profile enough for the whole West Midlands?",
      answer:
        "Usually, yes — if your business genuinely operates from one base. One strong profile with properly set service areas can appear in several towns' results. What you must never do is create extra profiles at addresses you do not occupy: Google suspends those, and they usually rank in neither market. Businesses with real premises in more than one town can run a profile for each genuine location.",
    },
    {
      question: "Can you optimize my Google Business Profile in the West Midlands?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right primary category, a complete services list written for the towns you cover, accurate hours, real photos and posts — so your business can compete for the Google Maps 3-pack in each of your West Midlands towns.",
    },
    {
      question: "How is SEO in the West Midlands different from Birmingham-only SEO?",
      answer:
        "Birmingham is the region's biggest and hardest market, but it is only one of its packs. A profile aimed purely at the city centre rarely appears in Dudley, Walsall or Wolverhampton searches. West Midlands SEO claims the region town by town: Birmingham as the hub where relevant, and honest town-level signals — pages, service areas and reviews — for everywhere else you work.",
    },
    {
      question: "How long does SEO take to work in the West Midlands?",
      answer:
        "Profile improvements are live within days, and ranking gains build over the following weeks as Google re-evaluates your listing. The outer towns — Walsall, Dudley, West Bromwich — usually move first because competition is lighter; central Birmingham takes longer. We report rankings, calls and enquiries in plain language so you can see the movement town by town.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp at 0313 0071224 or book a free consultation. We'll review your current Google presence across the West Midlands and recommend which towns to win first.",
    },
    {
      question: "SEO company or seo consultant west midlands — which do I need?",
      answer:
        "If nobody in-house can do the work, a managed service fits. If you have staff but need direction, a consultant-style audit and plan is enough. We offer both and will say which suits you after a free review.",
    },
    {
      question: "How do I choose an SEO company in the West Midlands?",
      answer:
        "Ask whether they work town by town, what happens each month, and whether they guarantee rankings — an honest provider explains the work and the reporting, and never promises a position or a date. Zubaida Digital starts with a free review of your current Google presence across your West Midlands towns.",
    },
    {
      question: "Do town searches like seo tamworth need separate pages?",
      answer:
        "Where a town brings real enquiries, a dedicated page and honest service areas help Google connect you to that town. We prioritise towns by demand, not by volume of pages.",
    },
  ],
  "local-seo-sutton-coldfield": [
    {
      question: "Are you an SEO agency in Sutton Coldfield?",
      answer:
        "Yes. Zubaida Digital works as an SEO agency for businesses across Sutton Coldfield — Four Oaks, Mere Green, Boldmere, Wylde Green, Streetly and Walmley. We optimize your Google Business Profile and local SEO so customers searching in the town find and contact you. Everything is done online, so getting started is simple wherever in Sutton Coldfield you are based.",
    },
    {
      question: "What does an SEO company in Sutton Coldfield do?",
      answer:
        "An SEO company working in Sutton Coldfield builds the local signals Google ranks on: a complete Google Business Profile pinned to your real location in the town, services and website pages that name Sutton Coldfield and the neighbourhoods you cover, consistent citations, and a steady flow of genuine reviews that mention the area. Sutton Coldfield runs its own Maps 3-pack, separate from central Birmingham's, and that is the pack the work targets.",
    },
    {
      question: "Do you offer SEO in Sutton Coldfield for small businesses?",
      answer:
        "Yes — small and independent businesses are exactly who town-level SEO suits. Sutton Coldfield's packs are far less crowded than Birmingham city centre's, so a complete profile with strong reviews can put a small clinic, salon, shop or trade business in the top three without a city-centre budget.",
    },
    {
      question: "Which parts of Sutton Coldfield do you cover?",
      answer:
        "All of them — Four Oaks, Mere Green, Boldmere, Wylde Green, Streetly, Walmley, Hill Hook and the town centre, plus the Sutton Park side of town. We write your services and pages for the neighbourhoods you actually serve, because customers in Four Oaks and customers in Boldmere are often searching different packs.",
    },
    {
      question: "Is Sutton Coldfield a separate market from Birmingham for SEO?",
      answer:
        "Yes. Although Sutton Coldfield is administratively part of Birmingham, Google ranks by distance and local signals. Someone searching in Sutton Coldfield sees businesses whose profiles claim Sutton Coldfield; a listing aimed at the city centre competes in the region's hardest pack and usually appears in neither. The winning setup wins the town first, then lets that authority support Birmingham visibility.",
    },
    {
      question: "Can you optimize my Google Business Profile in Sutton Coldfield?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right category, services written for Sutton Coldfield searches, accurate hours, real photos and posts — so your business shows up in Google Maps and the local 3-pack when customers in the town search for what you offer.",
    },
    {
      question: "How long does SEO take to work in Sutton Coldfield?",
      answer:
        "Profile improvements are live within days, and rankings build over the following weeks. Sutton Coldfield usually moves faster than central Birmingham because fewer businesses here have optimized their presence — but the town's customers expect a professional standard, so completeness and review quality matter more than speed. We report progress in plain language: rankings, calls and enquiries.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp at 0313 0071224 or book a free consultation. We'll review your current Google presence in Sutton Coldfield and recommend the next steps for your business and category.",
    },
    {
      question: "Is Sutton Coldfield separate from Birmingham in local search?",
      answer:
        "Yes — Google answers around the searcher, so the town has its own pack. A profile pinned to Sutton Coldfield with local proof competes there directly.",
    },
    {
      question: "Do you offer local SEO services in Sutton Coldfield?",
      answer:
        "Yes — Google Business Profile optimization, town-level pages for Four Oaks, Mere Green, Boldmere and Wylde Green, citations and review management, reported monthly. Message us on WhatsApp at +92 313 0071224 for a free review of your current listing.",
    },
    {
      question: "What does an seo agency sutton coldfield engagement include?",
      answer:
        "Profile optimization, town-level pages, citations and review management, with monthly reporting on movement in the town's results.",
    },
  ],
  "local-seo-walsall": [
    {
      question: "Do you offer Walsall SEO services?",
      answer:
        "Yes. Zubaida Digital provides Walsall SEO for businesses across the borough — Walsall town centre, Bloxwich, Aldridge, Brownhills, Willenhall, Darlaston and Pelsall. We optimize your Google Business Profile and build town-level local SEO so customers searching in your town find and contact you. Everything is done online, so getting started is simple wherever in Walsall you are based.",
    },
    {
      question: "What does Walsall SEO include?",
      answer:
        "A complete Google Business Profile with the right category and a services list written for Walsall searches, website pages that name the towns and areas you serve, consistent citations in UK and Black Country directories, and a review system that keeps genuine reviews coming in and answered. Walsall runs its own Maps 3-pack for every trade and service — that pack is what the work targets.",
    },
    {
      question: "Which areas around Walsall do you cover?",
      answer:
        "The whole borough and its borders: Bloxwich, Aldridge, Brownhills, Willenhall, Darlaston, Pelsall, Rushall and Streetly side, plus work that reaches into Wolverhampton, Wednesbury and Birmingham. We build your home town first — it is the fastest pack to win — and layer the neighbouring towns on through honest service areas and reviews.",
    },
    {
      question: "Can you optimize my Google Business Profile in Walsall?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — categories, services, photos, hours and posts — so your Walsall business shows up in Google Maps and the local 3-pack when customers search for what you offer in the town.",
    },
    {
      question: "Is Walsall a separate market from Birmingham and Wolverhampton?",
      answer:
        "Yes. Google ranks local results by how close your business is to the searcher, so someone searching in Walsall sees Walsall businesses first. A Birmingham- or Wolverhampton-focused listing rarely appears. Your business needs its own Walsall signals — a profile and pages that name the town — even if you also serve the wider West Midlands.",
    },
    {
      question: "Why is local SEO easier to win in Walsall?",
      answer:
        "Because far fewer Walsall businesses have optimized their Google presence. Many established firms in the town still rely on word of mouth with a half-finished profile, so the complete basics — right category, full services, steady genuine reviews, real photos — can reach the Maps 3-pack faster here than in Birmingham or Wolverhampton, and Walsall customers' loyalty helps you hold the position.",
    },
    {
      question: "How long does SEO take to work in Walsall?",
      answer:
        "Profile improvements are live within days, and ranking gains build over the following weeks as Google re-evaluates your listing. Walsall's lighter competition means movement usually shows sooner than in the bigger West Midlands cities. We report rankings, calls and enquiries in plain language, town by town.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp at 0313 0071224 or book a free consultation. We'll review your current Google presence in Walsall and recommend the next steps for your town and category.",
    },
    {
      question: "What should walsall seo services include?",
      answer:
        "Google Business Profile optimization, local pages, citations, reviews and reporting — scoped to the towns you serve.",
    },
    {
      question: "Can Walsall businesses also appear in Birmingham results?",
      answer:
        "Where you genuinely serve Birmingham customers, service areas and reviews naming that work help Google connect you there too.",
    },
  ],
  "local-seo-new-york": [
    {
      question: "Do you offer local SEO services in New York?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in New York — including Manhattan, Brooklyn, Queens, the Bronx, Staten Island and Long Island. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in New York?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your New York business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "How does a small New York business compete in local search?",
      answer:
        "By winning its own neighbourhood first. Maps results are hyper-local, so a fully optimized profile with strong reviews can top the results on your own blocks — no citywide budget required.",
    },
    {
      question: "Do you also work with businesses in smaller areas around New York?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-los-angeles": [
    {
      question: "Do you offer local SEO services in Los Angeles?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Los Angeles — including Downtown LA, Hollywood, Santa Monica, Pasadena, Glendale and the San Fernando Valley. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Los Angeles?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Los Angeles business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Why does LA need neighbourhood-level SEO?",
      answer:
        "Nobody crosses LA for a routine service — customers pick what's near them. Targeting the neighbourhoods you serve puts your business in front of the searches that actually convert.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Los Angeles?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-chicago": [
    {
      question: "Do you offer local SEO services in Chicago?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Chicago — including The Loop, River North, Logan Square, Pilsen, Evanston and Oak Park. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Chicago?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Chicago business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can you help suburban Chicago businesses too?",
      answer:
        "Yes — suburbs are often the best opportunity in Chicagoland local SEO, with strong search demand and less optimized competition than downtown.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Chicago?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-houston": [
    {
      question: "Do you offer local SEO services in Houston?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Houston — including Downtown Houston, the Heights, Katy, Sugar Land, Pearland and Pasadena. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Houston?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Houston business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Which Houston businesses gain most from local SEO?",
      answer:
        "Home services, medical and dental clinics, restaurants, car services and retailers — any business Houstonians search for by neighbourhood plus service.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Houston?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-toronto": [
    {
      question: "Do you offer local SEO services in Toronto?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Toronto — including Downtown Toronto, North York, Scarborough, Etobicoke, Mississauga and Vaughan. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Toronto?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Toronto business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Do you cover the wider GTA, not just downtown Toronto?",
      answer:
        "Yes — Mississauga, Brampton, Vaughan, Markham and Scarborough are core parts of our Toronto-area targeting, each with its own local search behaviour.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Toronto?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-vancouver": [
    {
      question: "Do you offer local SEO services in Vancouver?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Vancouver — including Downtown Vancouver, Kitsilano, Burnaby, Richmond, Surrey and North Vancouver. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Vancouver?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Vancouver business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Can one strategy cover Vancouver and the suburbs?",
      answer:
        "Yes — we structure profiles and service areas so your business appears across the Metro Vancouver communities you serve, not just your exact address area.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Vancouver?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
  "local-seo-sydney": [
    {
      question: "Do you offer local SEO services in Sydney?",
      answer:
        "Yes. Zubaida Digital works as a local SEO expert for businesses in Sydney — including Sydney CBD, Inner West, Parramatta, North Shore, Sutherland Shire and the Hills District. We optimize your Google Business Profile and local SEO so customers searching nearby find and contact you. Everything is done online, so getting started is simple wherever you are based.",
    },
    {
      question: "Can you optimize my Google Business Profile in Sydney?",
      answer:
        "Yes. We set up, verify and fully optimize your listing — the right categories, services, photos and details — so your Sydney business shows up in Google Maps and the local 3-pack when customers search for what you offer.",
    },
    {
      question: "Why is suburb-level targeting so important in Sydney?",
      answer:
        "Sydneysiders search by suburb, not by city — 'dentist Parramatta' or 'cafe Newtown'. Businesses optimized for the suburbs they serve capture that demand; generic city pages miss it.",
    },
    {
      question: "Do you also work with businesses in smaller areas around Sydney?",
      answer:
        "Yes — and smaller areas are often the biggest opportunity, because competition for the Maps 3-pack is lower. A well-optimized profile in a smaller market can start bringing in customers sooner, and the same work strengthens your presence across the whole region.",
    },
    {
      question: "How do I get started?",
      answer:
        "Message us on WhatsApp or book a free consultation. We'll review your current Google presence and recommend the next steps for your city and category.",
    },
  ],
};

export function getFaqs(slug: string): Faq[] {
  return faqs[slug] ?? [];
}
