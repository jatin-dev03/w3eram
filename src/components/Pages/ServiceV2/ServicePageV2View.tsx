import React from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2 } from "lucide-react";
import "./serviceV2.css";
import ServiceHeroV2 from "./ServiceHeroV2";
import ClientTrustV2 from "@/components/v2/ClientTrustV2";
import TestimonialsV2 from "@/components/v2/TestimonialsV2";
import ServiceOverviewAndCapabilitiesV2 from "./ServiceOverviewAndCapabilitiesV2";
import ServicePricingV2 from "./ServicePricingV2";
import ServiceProofAndContentV2 from "./ServiceProofAndContentV2";
import ServiceStageStory, { type ServiceStoryVariant } from "./ServiceStageStory";
import ServiceVideoShowcaseV2 from "./ServiceVideoShowcaseV2";

interface ServicePageV2ViewProps {
  type?: string;
  data: any;
  currency?: string;
  cluth?: any;
  quicklinks?: any;
  slug: string;
  headings?: any[];
  locationData?: any;
  locations?: any[];
}

interface ServiceProfile {
  badge: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  showWranker: boolean;
  storyVariant?: ServiceStoryVariant;
  trustPoints: string[];
  ctaEyebrow?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
}

const PROFILE_CTA_COPY: Record<
  string,
  { eyebrow: string; title: string; subtitle: string }
> = {
  package: {
    eyebrow: "Transparent Growth Investment",
    title: "Need a Custom Plan Tailored to Your Market & Goals?",
    subtitle:
      "Share your website and target growth KPIs—our strategists will recommend the right monthly scope without lock-in.",
  },
  technical: {
    eyebrow: "Technical SEO & Core Web Vitals",
    title: "Ready to Eliminate Crawl, Speed & Indexation Bottlenecks?",
    subtitle:
      "Get a prioritized technical roadmap covering Core Web Vitals, canonicals, schema, and site architecture.",
  },
  local: {
    eyebrow: "Local Search & Map Pack Growth",
    title: "Ready to Capture High-Intent Local Calls & Store Visits?",
    subtitle:
      "Strengthen your Google Business Profile, regional citations, and location landing pages with measurable tracking.",
  },
  ecommerce: {
    eyebrow: "E-Commerce Organic Revenue",
    title: "Ready to Scale Category & Product Page Revenue?",
    subtitle:
      "Turn commercial buyer searches into qualified orders with clean faceted crawl control and rich product schema.",
  },
  sem: {
    eyebrow: "Paid Search & Performance Marketing",
    title: "Ready to Lower Your CPA & Scale Qualified Conversions?",
    subtitle:
      "Our certified PPC specialists audit wasted ad spend, tighten keyword intent, and align landing pages for higher ROAS.",
  },
  "off-page": {
    eyebrow: "White-Hat Authority & Digital PR",
    title: "Ready to Build Trusted Editorial Links & Domain Authority?",
    subtitle:
      "Strengthen rankings safely with manual niche outreach, brand mentions, and live placement verification.",
  },
  "on-page": {
    eyebrow: "Search Intent & Page Architecture",
    title: "Ready to Turn Priority Pages into High-Ranking Assets?",
    subtitle:
      "Align search intent, semantic headings, internal linking, and conversion copy across your key landing pages.",
  },
  web: {
    eyebrow: "SEO-Ready Web Engineering",
    title: "Ready to Launch a Fast, Conversion-Focused Website?",
    subtitle:
      "Build clean, responsive, Core Web Vitals-friendly web experiences engineered for search visibility and leads.",
  },
};

function getServiceProfile(slug: string, type?: string): ServiceProfile {
  const s = slug.toLowerCase();
  if (type === "package" || s.includes("pricing") || s.includes("packages") || s.includes("package")) {
    return {
      badge: "Transparent Pricing · Flexible Monthly Plans",
      primaryLabel: "Get a Custom Quote",
      primaryHref: "#service-pricing",
      secondaryLabel: "Request Free Proposal",
      secondaryHref: "#service-proposal-form",
      showWranker: s.includes("seo") || s.includes("cro"),
      trustPoints: [
        "No Hidden Fees or Lock-In",
        "Dedicated Account Strategist",
        "Live Monthly Reporting",
      ],
    };
  }
  if (s.includes("technical-seo") || s.includes("speed-optimization") || s.includes("seo-audit")) {
    return {
      badge: "Technical SEO & Core Web Vitals Engineering",
      primaryLabel: "Request Technical Audit",
      primaryHref: "#service-proposal-form",
      secondaryLabel: "Try Free SEO Analyzer",
      secondaryHref: "/seo-tools/website-seo-analyzer/",
      showWranker: true,
      storyVariant: "technical",
      trustPoints: [
        "Crawlability & Indexation Fixes",
        "Core Web Vitals (LCP / INP / CLS)",
        "Schema & Architecture Optimization",
      ],
    };
  }
  if (s.includes("local-seo") || s.includes("gmb-management")) {
    return {
      badge: "Local Search & Google Business Profile Specialists",
      primaryLabel: "Grow Local Visibility",
      primaryHref: "#service-proposal-form",
      secondaryLabel: "View Local SEO Plans",
      secondaryHref: "/seo/pricing/local-seo-packages/",
      showWranker: true,
      storyVariant: "local",
      trustPoints: [
        "Google Maps & Local Pack Growth",
        "Verified Citation Management",
        "Multi-Location Ready",
      ],
    };
  }
  if (s.includes("ecommerce")) {
    return {
      badge: "E-Commerce SEO · Revenue & Product Discovery",
      primaryLabel: "Scale Organic Revenue",
      primaryHref: "#service-proposal-form",
      secondaryLabel: "Explore Case Studies",
      secondaryHref: "/case-studies/",
      showWranker: true,
      storyVariant: "ecommerce",
      trustPoints: [
        "Category & Product Page SEO",
        "Merchant & Schema Alignment",
        "250%+ Proven Traffic Growth",
      ],
    };
  }
  if (s.includes("sem") || s.includes("google-ads") || s.includes("performance-marketing")) {
    return {
      badge: "Certified Google Partner · Paid Search & ROI",
      primaryLabel: "Get a Free PPC Audit",
      primaryHref: "#service-proposal-form",
      secondaryLabel: "View PPC Packages",
      secondaryHref: "/sem/packages/",
      showWranker: false,
      trustPoints: [
        "$100M+ Ad Spend Managed",
        "Lower CPA & Higher ROAS",
        "Conversion Tracking & CRO",
      ],
    };
  }
  if (s.includes("link-building") || s.includes("guest-posting") || s.includes("off-page")) {
    return {
      badge: "Ethical White-Hat Link Building & Digital PR",
      primaryLabel: "Build Domain Authority",
      primaryHref: "#service-proposal-form",
      secondaryLabel: "View SEO Plans",
      secondaryHref: "/seo/pricing/seo-packages/",
      showWranker: true,
      storyVariant: "off-page",
      trustPoints: [
        "100% Manual Editorial Outreach",
        "High-Authority Niche Placements",
        "Transparent Live Link Tracking",
      ],
    };
  }
  if (s.includes("on-page")) {
    return {
      badge: "Search Intent & On-Page Architecture",
      primaryLabel: "Optimize Your Pages",
      primaryHref: "#service-proposal-form",
      secondaryLabel: "View SEO Plans",
      secondaryHref: "/seo/pricing/seo-packages/",
      showWranker: true,
      storyVariant: "on-page",
      trustPoints: [
        "Intent-Driven Content & Meta",
        "Semantic Heading Hierarchy",
        "Strategic Internal Linking",
      ],
    };
  }
  if (
    s.includes("web-") ||
    s.includes("wordpress") ||
    s.includes("laravel") ||
    s.includes("magento") ||
    s.includes("php") ||
    s.includes("asp-dot-net") ||
    s.includes("logo-design")
  ) {
    return {
      badge: "SEO-Ready Web Engineering & UX Design",
      primaryLabel: "Discuss Your Project",
      primaryHref: "#service-proposal-form",
      secondaryLabel: "View Dev Packages",
      secondaryHref: "/web-development-package/",
      showWranker: false,
      trustPoints: [
        "Core Web Vitals Speed First",
        "Mobile-Responsive Architecture",
        "Conversion-Focused UI/UX",
      ],
    };
  }
  return {
    badge: "Certified Google Partner · 15+ Years Search Expertise",
    primaryLabel: "Get a Free Proposal",
    primaryHref: "#service-proposal-form",
    secondaryLabel: "Explore SEO Packages",
    secondaryHref: "/seo/pricing/seo-packages/",
    showWranker: s.includes("seo"),
    trustPoints: [
      "10,000+ Businesses Served",
      "50+ Countries Globally",
      "3X Average Client ROI",
    ],
  };
}

export default function ServicePageV2View({
  type,
  data,
  currency,
  cluth,
  quicklinks,
  slug,
  headings = [],
  locationData,
  locations = [],
}: ServicePageV2ViewProps) {
  const profile = getServiceProfile(slug, type);
  const isPackagePage =
    type === "package" ||
    slug.toLowerCase().includes("pricing") ||
    slug.toLowerCase().includes("packages");

  const caseStudiesData = Array.isArray(data?.CaseStudies)
    ? data.CaseStudies[0]
    : data?.CaseStudies;

  const breadcrumbParts = slug.split("/").filter(Boolean);
  const breadcrumb = (
    <>
      <Link href="/" className="text-[#1090D0] hover:underline font-medium">
        Home
      </Link>
      {breadcrumbParts.map((part, idx) => {
        const path = breadcrumbParts.slice(0, idx + 1).join("/");
        const isLast = idx === breadcrumbParts.length - 1;
        const label = part.replace(/-/g, " ");
        const ctaCopy =
    PROFILE_CTA_COPY[profile.storyVariant || ""] ||
    (isPackagePage
      ? PROFILE_CTA_COPY.package
      : slug.toLowerCase().includes("sem") || slug.toLowerCase().includes("google-ads") || slug.toLowerCase().includes("performance-marketing")
      ? PROFILE_CTA_COPY.sem
      : slug.toLowerCase().includes("web-") || slug.toLowerCase().includes("wordpress") || slug.toLowerCase().includes("laravel") || slug.toLowerCase().includes("magento") || slug.toLowerCase().includes("php")
      ? PROFILE_CTA_COPY.web
      : {
          eyebrow: "Measurable Search & Revenue Growth",
          title: "Ready to Accelerate Your Search Rankings & Pipeline?",
          subtitle:
            "Get a tailored roadmap built by W3Era’s senior strategists—backed by 15+ years of proven execution and transparent WRanker reporting.",
        });

  return (
          <React.Fragment key={path}>
            <span aria-hidden="true" className="text-slate-400">
              /
            </span>
            {isLast ? (
              <span className="capitalize text-[#333333] font-medium">{label}</span>
            ) : (
              <Link href={`/${path}/`} className="capitalize text-[#1090D0] hover:underline">
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </>
  );

  const contentSections = [
    {
      key: "contentsection1",
      title: data?.contentsection1?.title,
      description: data?.contentsection1?.description,
    },
    {
      key: "contentsection2",
      title: data?.contentsection2?.title,
      description: data?.contentsection2?.description,
    },
    {
      key: "contentsection3",
      title: data?.contentsection3?.title,
      description: data?.contentsection3?.description,
    },
  ];

  const apiClients = Array.isArray(data?.clients?.card)
    ? data.clients.card.map((c: any) => ({
        image: c.image,
        image_alt: c.image_alt || c.title || "W3Era Client",
      }))
    : undefined;

  const videoStories = Array.isArray(data?.clients_say)
    ? data.clients_say[0]?.cards ?? data.clients_say[0]?.card
    : data?.clients_say?.cards ?? data?.clients_say?.card;

  const ctaCopy =
    PROFILE_CTA_COPY[profile.storyVariant || ""] ||
    (isPackagePage
      ? PROFILE_CTA_COPY.package
      : slug.toLowerCase().includes("sem") || slug.toLowerCase().includes("google-ads") || slug.toLowerCase().includes("performance-marketing")
      ? PROFILE_CTA_COPY.sem
      : slug.toLowerCase().includes("web-") || slug.toLowerCase().includes("wordpress") || slug.toLowerCase().includes("laravel") || slug.toLowerCase().includes("magento") || slug.toLowerCase().includes("php")
      ? PROFILE_CTA_COPY.web
      : {
          eyebrow: "Measurable Search & Revenue Growth",
          title: "Ready to Accelerate Your Search Rankings & Pipeline?",
          subtitle:
            "Get a tailored roadmap built by W3Era’s senior strategists—backed by 15+ years of proven execution and transparent WRanker reporting.",
        });

  return (
    <div className="w3-svc-root">
      <ServiceHeroV2
        title={data?.title || "Search Marketing & Growth Services"}
        description={data?.description}
        badgeText={profile.badge}
        primaryCtaLabel={profile.primaryLabel}
        primaryCtaHref={profile.primaryHref}
        secondaryCtaLabel={data?.link_text || profile.secondaryLabel}
        secondaryCtaHref={data?.link_url || profile.secondaryHref}
        trustPoints={profile.trustPoints}
        breadcrumb={breadcrumb}
        variant={isPackagePage ? "pricing" : "split"}
      />

      <ClientTrustV2 apiClients={apiClients} />

      {/* Package pages prioritize pricing right after trust */}
      {isPackagePage && (
        <ServicePricingV2
          pricingPackages={data?.pricing_packages}
          legacyPackagesData={data}
          isPackagePage
          currency={currency}
        />
      )}

      <ServiceOverviewAndCapabilitiesV2
        aboutservice={data?.aboutservice}
        serviceTypes={data?.service_type}
        serviceCard3={data?.service_card3}
        tableData={data?.table}
      />

      {/* Strategy Walkthrough Video when provided by endpoint */}
      <ServiceVideoShowcaseV2 videocontent={data?.videocontent} />

      {/* Non-package pages show pricing after capabilities when available */}
      {!isPackagePage && (
        <ServicePricingV2
          pricingPackages={data?.pricing_packages}
          legacyPackagesData={data}
          isPackagePage={false}
          currency={currency}
        />
      )}

      {/* High-Contrast W3Era Brand Blue Mid-Page Conversion Band */}
      <section className="bg-[#1090D0] text-white py-12 sm:py-14">
        <div className="w3-svc-container flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-white/85">
              {ctaCopy.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {ctaCopy.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/90 leading-relaxed">
              {ctaCopy.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/get-a-free-quote/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/seo-tools/website-seo-analyzer/"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white text-[#045E8B] hover:bg-[#F1F8FC] font-semibold text-sm sm:text-base transition-colors"
            >
              <span>Free Website Audit</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Authentic Client Video Testimonials (clients_say) */}
      {Array.isArray(videoStories) && videoStories.length > 0 && (
        <TestimonialsV2 videoStories={videoStories} variant="carousel" />
      )}

      {/* Purposeful StageShow workflow for core SEO disciplines, or WRanker callout for general SEO */}
      {profile.storyVariant ? (
        <ServiceStageStory variant={profile.storyVariant} />
      ) : profile.showWranker ? (
        <section className="bg-[#F1F8FC]/70 py-12 sm:py-14 border-b border-slate-200/80">
          <div className="w3-svc-container">
            <div className="rounded-2xl border border-[#1090D0]/20 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_10px_30px_rgba(16,14,46,0.04)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1F8FC] text-[#045E8B] text-xs font-semibold uppercase tracking-wide">
                  <BarChart3 className="w-3.5 h-3.5 text-[#1090D0]" aria-hidden="true" />
                  <span>Powered by WRanker — W3Era’s Proprietary SEO Platform</span>
                </div>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight">
                  Live Diagnostics, Keyword Tracking &amp; Transparent Reporting
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#535353] leading-relaxed max-w-2xl">
                  Every W3Era campaign is backed by WRanker—giving you real-time visibility into
                  technical crawl health, GSC + GA4 performance, backlink velocity, and AI search
                  visibility.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#333333]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                    Automated Site Audits
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                    Live Rank &amp; Traffic Tracking
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                    AI Overview Visibility
                  </span>
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <a
                  href="https://wranker.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1090D0] hover:bg-[#045E8B] text-white font-semibold text-sm transition-colors"
                >
                  <span>Explore WRanker</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/seo-tools/"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] font-semibold text-sm transition-colors"
                >
                  <span>Free SEO Tools</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <ServiceProofAndContentV2
        caseStudiesData={caseStudiesData}
        cluth={cluth}
        contentSections={contentSections}
        headings={headings}
        tags={data?.tags}
        quicklinks={quicklinks}
        faqData={data?.service_packages_faq}
        locationData={locationData}
        locations={locations}
        slug={slug}
      />
    </div>
  );
}
