"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Lock,
  TrendingUp,
  X,
} from "lucide-react";
import { stripHtml } from "./v2Data";

interface ProvenResultItem {
  id: number;
  slug: string;
  title: string;
  subtitle?: string | null;
  description: string;
  image: string;
  image_alt?: string | null;
  app_download?: string;
  new_users?: string;
}

interface CaseStudiesV2Props {
  provenResults?: ProvenResultItem[];
}

type CategoryFilter = "all" | "ecommerce" | "automotive";
type CaseStudyId = "chatto" | "brake-world";

interface DrawerCaseStudy {
  id: CaseStudyId;
  badge: string;
  timeline: string;
  title: string;
  subtitle: string;
  href: string;
  ctaLabel: string;
  metrics: Array<{ value: string; label: string; color: string }>;
  challenge: string;
  strategy: string[];
  results: string;
}

function normalizeCaseStudyHref(slug: string | undefined, fallback: string): string {
  if (!slug) return fallback;
  const cleaned = slug.replace(/^\/+|\/+$/g, "");
  if (cleaned === "blog/case-studies/chatto-2") return "/case-studies/chatto/";
  if (cleaned.startsWith("blog/case-studies/")) {
    return `/case-studies/${cleaned.slice("blog/case-studies/".length)}/`;
  }
  return `/${cleaned}/`;
}

export default function CaseStudiesV2({ provenResults }: CaseStudiesV2Props) {
  const first = provenResults?.[0];
  const second = provenResults?.[1];

  const primarySlug = normalizeCaseStudyHref(first?.slug, "/case-studies/chatto/");
  const secondarySlug = normalizeCaseStudyHref(second?.slug, "/case-studies/brake-wor/");

  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [drawerStudyId, setDrawerStudyId] = useState<CaseStudyId | null>(null);

  useEffect(() => {
    if (!drawerStudyId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerStudyId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerStudyId]);

  const drawerMap: Record<CaseStudyId, DrawerCaseStudy> = {
    chatto: {
      id: "chatto",
      badge: "D2C Wellness · Featured",
      timeline: "Technical SEO & Authority Links",
      title: `${first?.title || "Chatto"} — 4X Boost in Organic Traffic`,
      subtitle:
        "Restructured ecommerce taxonomy, product schema, and authority link acquisition to scale non-branded organic discovery across core haircare lines.",
      href: primarySlug,
      ctaLabel: "Open Full Case Study",
      metrics: [
        { value: "4X", label: "Boost Traffic Rate", color: "text-[#0284C7]" },
        { value: "500+", label: "Backlinks Created", color: "text-[#E11D48]" },
        { value: "D2C", label: "Organic Growth", color: "text-emerald-700" },
      ],
      challenge:
        "Strengthening non-branded organic discovery across competitive natural haircare searches required clean collection taxonomy, structured product markup, and authoritative editorial links.",
      strategy: [
        "Re-architected ecommerce collection hierarchy around haircare regimen and search intent.",
        "Optimized on-page metadata, internal linking, and product schema across core landing pages.",
        "Executed targeted authority link building resulting in 500+ quality backlink placements.",
      ],
      results:
        "Chatto achieved a 4X boost in traffic rate alongside 500+ authoritative backlinks created, driving sustained qualified lead and storefront growth.",
    },
    "brake-world": {
      id: "brake-world",
      badge: "Automotive · Internet Marketing",
      timeline: "Search & Authority",
      title: `${second?.title || "Brake World"} — 16,000 Organic Traffic`,
      subtitle:
        second?.subtitle ||
        "When Automobiles Met Digital Excellence — structured search marketing across commercial automotive categories.",
      href: secondarySlug,
      ctaLabel: "Open Full Case Study",
      metrics: [
        { value: "16,000", label: "Organic Traffic", color: "text-[#0284C7]" },
        { value: "5.6K", label: "Backlinks Created", color: "text-[#E11D48]" },
        { value: "Auto", label: "National SEO", color: "text-slate-900" },
      ],
      challenge:
        "Capturing high-intent aftermarket automotive searches against large national aggregators required structured category architecture and strong domain authority.",
      strategy: [
        "Built structured commercial landing pages targeting high-intent automotive product terms.",
        "Resolved technical crawl and indexation bottlenecks across catalog pages.",
        "Acquired 5.6K authoritative automotive and industry backlinks.",
      ],
      results:
        "Expanded organic traffic to 16,000 visits and established 5.6K authoritative backlinks supporting long-term keyword visibility.",
    },
  };

  const activeDrawer = drawerStudyId ? drawerMap[drawerStudyId] : null;
  const showChatto = activeFilter === "all" || activeFilter === "ecommerce";
  const showBrakeWorld = activeFilter === "automotive";

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative bg-white py-16 sm:py-24 border-b border-slate-100 overflow-hidden"
    >
   

      <div className="relative w3-v2-container">
        {/* 1. SECTION HEADER & FILTER CONTROLS */}
        <div className="flex flex-col gap-6">
          <div className="max-w-3xl">
            <h2
              id="case-studies-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-slate-900 leading-[1.14]"
            >
              Real Strategies. Real Businesses.{" "}
              <span className="relative inline-block text-[#E11D48]">
                Measurable Results.
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 w-full h-2 text-rose-500/25"
                  viewBox="0 0 300 10"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7.5C75 2.5 225 2.5 298 7.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Verified client outcomes across eCommerce, automotive, and high-growth B2B brands.
            </p>
          </div>

          {/* Interactive Category Filter Bar & Primary Outlined CTA */}
          <div className="pt-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200/80 pb-6">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Case study categories"
            >
              {(
                [
                  { id: "all", label: "All Outcomes", count: 2 },
                  { id: "ecommerce", label: "D2C & eCommerce", count: 1 },
                  { id: "automotive", label: "Automotive", count: 1 },
                ] as const
              ).map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 ${
                      isActive
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`ml-1.5 text-[11px] px-1.5 py-0.5 rounded-full ${
                        isActive ? "bg-white/15 text-white" : "bg-white text-slate-600"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/case-studies/"
              className="group inline-flex items-center justify-center self-start md:self-auto gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:border-[#0284C7] hover:text-[#0284C7] hover:bg-sky-50/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
            >
              <span>View All Case Studies</span>
              <ArrowRight
                className="w-4 h-4 text-slate-500 group-hover:text-[#0284C7] group-hover:translate-x-1 transition-transform duration-200 motion-reduce:transition-none motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* 2. HERO FEATURED CASE STUDY CARD ('Chatto') */}
        {showChatto && (
          <article className="group mt-8 rounded-3xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-4px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(2,132,199,0.12),0_4px_16px_-2px_rgba(15,23,42,0.06)] hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Visual Showcase: Interactive Browser Mockup (7 cols) */}
              <div className="lg:col-span-7 bg-gradient-to-br from-slate-100/90 via-slate-50 to-sky-50/50 p-5 sm:p-8 lg:p-10 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200/80 relative">
                <div
                  aria-hidden="true"
                  className="absolute top-4 left-4 w-20 h-20 opacity-30 bg-[radial-gradient(#94a3b8_1.5px,transparent_1.5px)] [background-size:10px_10px]"
                />

                {/* Browser Window Frame */}
                <div className="w-full max-w-2xl rounded-2xl bg-white shadow-[0_20px_35px_-10px_rgba(15,23,42,0.14),0_0_0_1px_rgba(15,23,42,0.06)] border border-slate-200/90 overflow-hidden transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:transform-none">
                  {/* Browser Top Chrome */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50/95 border-b border-slate-200/80">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-slate-200/80 text-[11px] font-medium text-slate-600">
                      <Lock className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                      <span>chatto.com</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-semibold text-emerald-700 tracking-tight">
                        Live Storefront
                      </span>
                    </div>
                  </div>

                  {/* Authentic Chatto Website Screenshot */}
                  <div className="relative aspect-[16/10] w-full bg-white overflow-hidden">
                    <Image
                      src={first?.image || "https://www.w3era.com/media/images/chatu.png"}
                      alt={
                        first?.image_alt ||
                        "Chatto ecommerce website homepage showcase featuring haircare collection"
                      }
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </div>

                  {/* Verification Footer inside Browser Frame */}
                  <div className="px-4 py-2.5 bg-white/95 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-emerald-50/90 border border-emerald-200/80">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span className="text-xs font-bold text-emerald-800">
                        4X Traffic &amp; 500+ Backlinks
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      SEO &amp; Authority Architecture
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Content Panel (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-white">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.08em] uppercase text-[#0369A1]">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      Featured Client Case Study
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                      D2C Wellness
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {first?.title || "Chatto"}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    Restructured ecommerce taxonomy, product schema, and authority link acquisition
                    to scale non-branded organic discovery across core haircare lines.
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-8 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">
                    Technical SEO &amp; Authority Links
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setDrawerStudyId("chatto")}
                      className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#DA103F] hover:bg-[#BE123C] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DA103F] focus-visible:ring-offset-2"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight
                        className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform motion-reduce:transition-none motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 3. SUPPORTING CASE STUDY: Brake World (Automotive) */}
        {showBrakeWorld && (
          <article className="group mt-7 rounded-3xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-4px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(2,132,199,0.12),0_4px_16px_-2px_rgba(15,23,42,0.06)] hover:-translate-y-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[280px] bg-slate-950 overflow-hidden">
                <Image
                  src={second?.image || "/clients/w3era-client-brake-world.avif"}
                  alt={second?.image_alt || "Brake World automotive SEO case study"}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-top opacity-95 group-hover:scale-105 transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-white/15 text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-[#E11D48]" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-tight">16,000 Organic Traffic</span>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold tracking-[0.06em] uppercase text-[#DA103F]">
                      Automotive · Internet Marketing
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                      National SEO
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#0284C7] transition-colors">
                    {second?.title || "Brake World"}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed line-clamp-2">
                    {second?.subtitle ||
                      stripHtml(second?.description) ||
                      "When Automobiles Met Digital Excellence — structured search marketing across commercial automotive categories."}
                  </p>

                  <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 divide-x divide-slate-200">
                    <div className="pr-4">
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#0284C7] tracking-tight tabular-nums">
                        16,000
                      </div>
                      <div className="mt-1 text-xs font-semibold text-slate-500">
                        Organic Traffic
                      </div>
                    </div>
                    <div className="pl-5">
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#E11D48] tracking-tight tabular-nums">
                        5.6K
                      </div>
                      <div className="mt-1 text-xs font-semibold text-slate-500">Backlinks</div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 bg-slate-50/60 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <Link
                    href={secondarySlug}
                    className="text-xs font-semibold text-slate-600 hover:text-[#0369A1] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-sm"
                  >
                    View Full Page
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDrawerStudyId("brake-world")}
                    className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] hover:text-[#0284C7] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-sm"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover/link:translate-x-1 transition-transform motion-reduce:transition-none motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}
      </div>

      {/* 4. INTERACTIVE CASE STUDY SLIDE-OVER DRAWER */}
      {activeDrawer && (
        <div
          className="fixed inset-0 z-50"
          aria-labelledby="case-drawer-title"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={() => setDrawerStudyId(null)}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
          />
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-8 sm:pl-10">
            <div className="w-screen max-w-xl bg-white shadow-2xl border-l border-slate-200 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="sticky top-0 z-20 px-6 py-4 bg-white/95 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                      {activeDrawer.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {activeDrawer.timeline}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerStudyId(null)}
                    className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                    aria-label="Close case study details"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <h3
                      id="case-drawer-title"
                      className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
                    >
                      {activeDrawer.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {activeDrawer.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    {activeDrawer.metrics.map((m) => (
                      <div key={m.label} className="text-center sm:text-left">
                        <div className={`text-xl sm:text-2xl font-extrabold ${m.color}`}>
                          {m.value}
                        </div>
                        <div className="text-xs font-semibold text-slate-500 mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl border border-slate-200/80 bg-white">
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900">
                        <span className="w-6 h-6 rounded-lg bg-rose-50 text-[#E11D48] flex items-center justify-center">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        01. The Challenge
                      </div>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {activeDrawer.challenge}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200/80 bg-white">
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900">
                        <span className="w-6 h-6 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center">
                          <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        02. Execution &amp; Strategy
                      </div>
                      <ul className="mt-3 space-y-2 text-sm text-slate-600">
                        {activeDrawer.strategy.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 rounded-2xl border border-emerald-200/80 bg-emerald-50/40">
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                        <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        03. Verified Business Impact
                      </div>
                      <p className="mt-2.5 text-sm text-slate-700 font-medium leading-relaxed">
                        {activeDrawer.results}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs text-slate-500">Want similar compounding growth?</span>
                <div className="flex w-full sm:w-auto items-center gap-2.5">
                  <Link
                    href={activeDrawer.href}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:border-[#0284C7] text-slate-800 hover:text-[#0369A1] text-sm font-semibold transition-colors"
                  >
                    <span>{activeDrawer.ctaLabel}</span>
                  </Link>
                  <Link
                    href="/get-a-free-quote/"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#0284C7] text-white text-sm font-semibold shadow-sm transition-colors"
                  >
                    <span>Book Audit</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
