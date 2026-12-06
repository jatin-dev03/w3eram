// Verified W3Era V2 data derived strictly from W3Era's production APIs, src/Data/*, and wranker.com.

export const W3ERA_MEETING_URL =
  "https://meetings.hubspot.com/sakshi-jass?uuid=ae684c90-b22d-4aed-a972-4de20bef7f87";

export const W3ERA_HERO_METRICS = [
  {
    value: "15+",
    label: "Years of SEM Excellence",
    detail: "Proven search strategy since 2008",
    tone: "blue" as const,
  },
  {
    value: "10,000+",
    label: "Global Clients Served",
    detail: "Across 30+ countries worldwide",
    tone: "pink" as const,
  },
  {
    value: "3,500+",
    label: "Active Campaigns",
    detail: "Live SEO & paid media programs",
    tone: "blue" as const,
  },
  {
    value: "3X",
    label: "Average Campaign ROI",
    detail: "Backed by $100M+ ad spend managed",
    tone: "pink" as const,
  },
];

export const W3ERA_TRUST_BADGES = [
  {
    name: "Google Partner",
    src: "https://www.w3era.com/media/images/Frame_1116607560.svg",
    alt: "Google Partner Certification",
  },
  {
    name: "GoodFirms",
    src: "https://www.w3era.com/media/images/Frame_1116607559.svg",
    alt: "GoodFirms Top Agency",
  },
  {
    name: "HubSpot",
    src: "https://www.w3era.com/media/images/Frame_1116607556.svg",
    alt: "HubSpot Certified Agency",
  },
  {
    name: "Moz",
    src: "https://www.w3era.com/media/images/Frame_1116607561.svg",
    alt: "Moz Recommended Agency",
  },
];

export const W3ERA_CLIENT_LOGOS = [
  { src: "/clients/w3era-client-mp-birla-group.avif", alt: "MP Birla Group" },
  { src: "/clients/w3era-clients-bajaj.avif", alt: "Bajaj" },
  { src: "/clients/w3era-client-asian-paints.avif", alt: "Asian Paints" },
  { src: "/clients/w3era-client-ashiana.avif", alt: "Ashiana" },
  { src: "/clients/w3era-client-voltas.avif", alt: "Voltas" },
  { src: "/clients/w3era-client-pidilite.avif", alt: "Pidilite" },
  { src: "/clients/w3era-client-vodafone-idea.avif", alt: "Vodafone Idea" },
  { src: "/clients/w3era-client-brake-world.avif", alt: "Brake World" },
  { src: "/clients/w3era-client-kristina-derby-consulting.avif", alt: "Kristina Derby Consulting" },
  { src: "/clients/w3era-client-s.avif", alt: "S.P. Apparels Ltd." },
];

export const W3ERA_AWARDS_CAROUSEL = [
  {
    image: "/awards/W3era-clutch-award.webp",
    tag: "Clutch · 2024",
    title: "Best SEO Agency of the Year – 2024",
    body: "Recognized for result-driven SEO strategies, high-quality content marketing, and data-backed link-building tactics.",
  },
  {
    image: "/awards/W3era-google-partner-award.webp",
    tag: "Google Premier Partners · 2023",
    title: "Top Google Ads Agency – 2023",
    body: "Awarded for ROI-focused Google Ads management, paid media strategy, and advanced conversion analytics.",
  },
  {
    image: "/awards/W3era-goodfirms-award.webp",
    tag: "GoodFirms · 2022",
    title: "Fastest-Growing Digital Marketing Agency – 2022",
    body: "Positioned among the fastest-growing agencies driven by full-funnel search marketing and automation.",
  },
  {
    image: "/awards/W3era-trustpilot-award.webp",
    tag: "Trustpilot · 2021",
    title: "Best Local SEO Company – 2021",
    body: "Honored for Google Business Profile optimization, geo-targeted SEO, and measurable local search visibility.",
  },
  {
    image: "/awards/W3era-g2-award.webp",
    tag: "G2 · 2019",
    title: "Best Social Media Marketing Agency – 2019",
    body: "Recognized for engaging, ROI-driven social media campaigns and creative content marketing across major channels.",
  },
  {
    image: "/awards/W3era-MSME-award.webp",
    tag: "MSME Excellence",
    title: "Award for Quality Excellence",
    body: "Recognized by MSME for consistent service quality, client transparency, and measurable business delivery.",
  },
];

export const W3ERA_RECOGNITION_GRID = [
  {
    name: "Forbes India",
    badge: "/awards/W3era-forbes-magazine-news.webp",
    subtitle: "The Future of SEO: How W3era is Leading the Industry",
  },
  {
    name: "Entrepreneur",
    badge: "/awards/W3era-entrepreneur-magazine-news.webp",
    subtitle: "Top 10 Digital Marketing Agencies in 2024",
  },
  {
    name: "TechCrunch",
    badge: "/awards/W3era-tech-crunch-news.webp",
    subtitle: "How W3era is Redefining PPC Management",
  },
  {
    name: "SEMrush",
    badge: "/awards/W3era-semrush-certification.webp",
    subtitle: "SEMrush Certified Agency Partner",
  },
  {
    name: "Google Partner",
    badge: "/awards/W3era-google-partner-certifications.webp",
    subtitle: "Google Premier Partner Certification",
  },
  {
    name: "Clutch",
    badge: "/awards/W3era-clutch-certification.webp",
    subtitle: "Clutch Leader in Search Marketing",
  },
  {
    name: "HubSpot",
    badge: "/awards/W3era-hubspot-certification.webp",
    subtitle: "Certified HubSpot Partner",
  },
  {
    name: "Microsoft Advertising",
    badge: "/awards/W3era-microsoft-advertising-partner-certification.webp",
    subtitle: "Microsoft Advertising Partner",
  },
];

export interface StrategyPillar {
  id: string;
  step: string;
  label: string;
  headline: string;
  purpose: string;
  points: string[];
  services: { label: string; href: string }[];
  proofLabel: string;
  proofValue: string;
  ctaLabel: string;
  ctaHref: string;
}

export const W3ERA_STRATEGY_PILLARS: StrategyPillar[] = [
  {
    id: "research",
    step: "01",
    label: "Strategic Research & Planning",
    headline: "Gather & Research Before Any Spend Begins",
    purpose:
      "Every campaign begins with deep market intelligence, competitor gap mapping, and search-intent analysis so your budget targets buyers, not vanity clicks.",
    points: [
      "Technical crawl diagnostics and site architecture benchmarking across your top competitors.",
      "High-intent keyword opportunity mapping across organic search, local packs, and AI answers.",
      "Custom G.R.O.W.T.H. roadmap aligning SEO, Google Ads, and landing page conversion priorities.",
    ],
    services: [
      { label: "SEO Consulting", href: "/seo/services/seo-consulting/" },
      { label: "SEO Audit Services", href: "/seo/services/seo-audit/" },
      { label: "Keyword Research Tool", href: "/seo-tools/keywords-research-tool/" },
    ],
    proofLabel: "Discovery Foundation",
    proofValue: "100K+ Pages Optimized",
    ctaLabel: "Explore Case Studies",
    ctaHref: "/case-studies/",
  },
  {
    id: "execution",
    step: "02",
    label: "SEO & Performance Execution",
    headline: "Full-Funnel Search & Paid Media Precision",
    purpose:
      "Our in-house specialists execute technical SEO fixes, authority link building, content marketing, and ROI-focused Google Ads together under one unified plan.",
    points: [
      "On-page, Core Web Vitals, and schema implementation engineered for organic and AI search visibility.",
      "Authority guest posting, digital PR, and ethical white-hat link acquisition.",
      "Precision Google Search, Shopping, and Meta Ads structured for lower cost-per-acquisition.",
    ],
    services: [
      { label: "SEO Services", href: "/seo/services/" },
      { label: "Google Ads (PPC)", href: "/sem/services/google-ads-services/" },
      { label: "Link Building", href: "/seo/services/link-building/" },
    ],
    proofLabel: "Campaign Scale",
    proofValue: "3,500+ Active Campaigns",
    ctaLabel: "Explore Our Services",
    ctaHref: "/seo/services/",
  },
  {
    id: "measurement",
    step: "03",
    label: "Measurement & Continuous Optimization",
    headline: "Transparent WRanker Reporting & Compounding ROI",
    purpose:
      "You never guess where your budget goes. Every client gets real-time visibility through WRanker alongside monthly strategist reviews to double down on what converts.",
    points: [
      "Live GSC + GA4 performance tracking, keyword movement, and backlink monitoring in WRanker.",
      "AI visibility tracking across Google AI Overviews, ChatGPT, Gemini, and Perplexity.",
      "Ongoing CRO testing, bid refinement, and content updates that compound pipeline month over month.",
    ],
    services: [
      { label: "WRanker Platform", href: "https://wranker.com/" },
      { label: "Conversion Optimization", href: "/cro-packages/" },
      { label: "Website SEO Analyzer", href: "/seo-tools/website-seo-analyzer/" },
    ],
    proofLabel: "Verified Client Impact",
    proofValue: "1M+ Leads Generated",
    ctaLabel: "Explore WRanker",
    ctaHref: "https://wranker.com/",
  },
];

export const W3ERA_PRICING_PACKAGES = [
  {
    name: "SEO Packages",
    price: "$499",
    period: "/ month",
    startingLabel: "Starting from",
    badge: "Most Popular",
    recommended: true,
    description:
      "Comprehensive organic growth combining technical audits, on-page optimization, content, and ethical link building.",
    features: [
      "Complete Technical & On-Page SEO",
      "High-Intent Keyword & Competitor Strategy",
      "Authority Backlinks & Content Optimization",
      "Monthly WRanker Live Reporting",
    ],
    planHref: "/seo/pricing/seo-packages/",
    planLabel: "View SEO Plans",
    contactHref: "/get-a-free-quote/",
  },
  {
    name: "Google Ads Packages",
    price: "$499",
    period: "/ month",
    startingLabel: "Starting from",
    badge: null,
    recommended: false,
    description:
      "ROI-focused search, display, and Shopping campaigns engineered to lower CPA and scale qualified leads.",
    features: [
      "Search, Shopping & Display Campaign Setup",
      "Conversion Tracking & Landing Page CRO",
      "Negative Keyword & Bid Optimization",
      "Transparent Ad Spend & ROAS Reporting",
    ],
    planHref: "/sem/packages/",
    planLabel: "View PPC Plans",
    contactHref: "/get-a-free-quote/",
  },
  {
    name: "Local SEO Packages",
    price: "$399",
    period: "/ month",
    startingLabel: "Starting from",
    badge: null,
    recommended: false,
    description:
      "Dominate Google Maps, local pack rankings, and high-intent nearby customer searches across your service areas.",
    features: [
      "Google Business Profile Optimization",
      "Local Citation Building & NAP Consistency",
      "Geo-Targeted Landing Page SEO",
      "Local Review & Map Ranking Tracking",
    ],
    planHref: "/seo/pricing/local-seo-packages/",
    planLabel: "View Local SEO Plans",
    contactHref: "/get-a-free-quote/",
  },
  {
    name: "Website Development",
    price: "Request Custom Pricing",
    period: "",
    startingLabel: "Tailored Scope",
    badge: null,
    recommended: false,
    description:
      "Fast, mobile-responsive, SEO-ready websites built with clean architecture and conversion-first UX.",
    features: [
      "Custom SEO-Friendly UI/UX Architecture",
      "Core Web Vitals & Speed Optimization",
      "WordPress, Custom & E-Commerce Builds",
      "CRM, Analytics & Tracking Integration",
    ],
    planHref: "/web-development-package/",
    planLabel: "View Dev Packages",
    contactHref: "/get-a-free-quote/",
  },
];

export const W3ERA_PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand the Business",
    description:
      "Audit your current search footprint, revenue goals, customer journey, and unit economics.",
  },
  {
    step: "02",
    title: "Research & Strategy",
    description:
      "Map high-intent keywords, competitor gaps, and channel priorities across SEO and Google Ads.",
  },
  {
    step: "03",
    title: "Implementation",
    description:
      "Execute technical fixes, content, authority links, and high-converting ad campaigns.",
  },
  {
    step: "04",
    title: "Tracking & Reporting",
    description:
      "Monitor live rankings, crawl health, AI visibility, and conversions inside WRanker.",
  },
  {
    step: "05",
    title: "Continuous Optimization",
    description:
      "Refine bids, expand winning keywords, and iterate landing pages to compound ROI.",
  },
];

export function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}
