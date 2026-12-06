"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { stripHtml } from "@/components/v2/v2Data";

interface ApiServiceCard {
  id?: number;
  title?: string;
  description?: string;
  icon?: string;
}

interface SeoCoreServicesSectionProps {
  sectionTitle?: string;
  sectionSubtitle?: string;
  apiCards?: ApiServiceCard[];
}

const VERIFIED_SEO_CATEGORIES = [
  {
    id: "on-page",
    tag: "On-Page",
    shortTitle: "On-Page SEO Optimization",
    href: "/seo/services/on-page-seo/",
    cta: "Explore On-Page SEO",
    deliverables: [
      "Semantic keyword & heading hierarchy",
      "Metadata, internal linking & UX structure",
      "High-intent landing page content optimization",
    ],
  },
  {
    id: "technical",
    tag: "Technical",
    shortTitle: "Technical SEO & Core Web Vitals",
    href: "/seo/services/technical-seo/",
    cta: "Explore Technical SEO",
    deliverables: [
      "Crawl budget, XML sitemaps & canonicals",
      "Core Web Vitals (LCP, INP, CLS) & mobile readiness",
      "Structured data (JSON-LD) & indexation fixes",
    ],
  },
  {
    id: "off-page",
    tag: "Authority",
    shortTitle: "Link Building & Off-Page SEO",
    href: "/seo/services/link-building/",
    cta: "Explore Link Building",
    deliverables: [
      "White-hat editorial backlinks & guest posting",
      "Digital PR & authoritative brand mentions",
      "Toxic backlink audit & disavow protection",
    ],
  },
  {
    id: "local",
    tag: "Local & Maps",
    shortTitle: "Local SEO & Google Maps",
    href: "/seo/services/local-seo/",
    cta: "Explore Local SEO",
    deliverables: [
      "Google Business Profile (GMB) optimization",
      "NAP citation building & local directory listings",
      "Geo-targeted service area & 'near me' rankings",
    ],
  },
  {
    id: "ecommerce",
    tag: "E-Commerce",
    shortTitle: "E-Commerce SEO",
    href: "/seo/services/ecommerce-seo/",
    cta: "Explore E-Commerce SEO",
    deliverables: [
      "Product & category page SEO architecture",
      "Product schema & merchant feed alignment",
      "Faceted navigation & canonical control",
    ],
  },
  {
    id: "consulting",
    tag: "Strategy",
    shortTitle: "SEO Consulting & Strategy",
    href: "/seo/services/seo-consulting/",
    cta: "Explore SEO Consulting",
    deliverables: [
      "Custom organic growth roadmap & forecasting",
      "Site migration & international SEO guidance",
      "Dedicated senior SEO strategist advisory",
    ],
  },
  {
    id: "audit",
    tag: "Diagnostics",
    shortTitle: "Comprehensive SEO Audit",
    href: "/seo/services/seo-audit/",
    cta: "Explore SEO Audit",
    deliverables: [
      "Full technical crawl & indexability diagnostics",
      "On-page, content gap & competitor benchmarking",
      "Prioritized engineering & content action plan",
    ],
  },
  {
    id: "ai-seo",
    tag: "AI & GEO",
    shortTitle: "AI SEO Services (GEO & AEO)",
    href: "/seo/services/ai-seo/",
    cta: "Explore AI SEO",
    deliverables: [
      "Visibility across Google AI Overviews, ChatGPT & Gemini",
      "Entity optimization & answer-engine structuring",
      "AI citation monitoring inside WRanker",
    ],
  },
];

export default function SeoCoreServicesSection({
  sectionTitle,
  sectionSubtitle,
  apiCards,
}: SeoCoreServicesSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const items = VERIFIED_SEO_CATEGORIES.map((cat, idx) => {
    const apiMatch = apiCards?.[idx];
    return {
      ...cat,
      headline: apiMatch?.title || cat.shortTitle,
      description:
        stripHtml(apiMatch?.description) ||
        "Strategic SEO execution tailored to increase organic visibility, qualified traffic, and measurable leads.",
    };
  });

  const active = items[selectedIdx] || items[0];

  return (
    <section id="seo-core-services" className="bg-[#F8FAFC] py-16 sm:py-20 border-b border-slate-200/80">
      <div className="w3-seo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-3xl">
            <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#333333] tracking-tight leading-[1.16]">
              {sectionTitle ||
                "Comprehensive SEO Service Solutions To Transform Your Online Presence"}
            </h2>
            {sectionSubtitle ? (
              <p className="mt-3 text-base sm:text-lg text-[#535353]">
                {stripHtml(sectionSubtitle)}
              </p>
            ) : (
              <p className="mt-3 text-base sm:text-lg text-[#535353]">
                Select any specialized SEO discipline below to inspect deliverables and navigate
                directly to dedicated service details.
              </p>
            )}
          </div>
          <Link
            href="/seo/pricing/seo-packages/"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-lg bg-[#1090D0] hover:bg-[#045E8B] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <span>Compare SEO Packages</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive 8-Service Directory + Detail Panel */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            className="lg:col-span-5 space-y-2"
            role="tablist"
            aria-label="W3Era Core SEO Services"
          >
            {items.map((item, idx) => {
              const activeState = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeState}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full flex items-center justify-between text-left px-4 py-3.5 rounded-xl border transition-all cursor-pointer ${
                    activeState
                      ? "bg-white border-[#1090D0] text-[#333333] font-bold shadow-xs"
                      : "bg-white/80 border-slate-200/80 text-[#535353] hover:border-slate-300 hover:bg-white font-medium"
                  }`}
                >
                  <span className="text-sm sm:text-base">{item.shortTitle}</span>
                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        activeState
                          ? "bg-[#F1F8FC] text-[#1090D0]"
                          : "bg-slate-100 text-[#7E8287]"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 ${
                        activeState ? "text-[#EF1649]" : "text-slate-400"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div
              role="tabpanel"
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_12px_36px_rgba(16,14,46,0.05)]"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#F1F8FC] text-[#045E8B] text-xs font-bold uppercase tracking-wider">
                {active.tag} SEO Service
              </span>
              <h3 className="mt-3 text-2xl sm:text-[28px] font-bold text-[#333333] leading-snug">
                {active.headline}
              </h3>
              <p className="mt-3.5 text-base text-[#535353] leading-relaxed">
                {active.description}
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7E8287] mb-3">
                  What&apos;s Included
                </p>
                <ul className="space-y-3">
                  {active.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5 text-sm sm:text-base text-[#333333]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1090D0] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                <Link
                  href={active.href}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-sm transition-colors"
                >
                  <span>{active.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/get-a-free-quote/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1090D0] hover:underline"
                >
                  <span>Request Custom SEO Scope</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
