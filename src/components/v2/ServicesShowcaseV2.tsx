"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ServiceCategory {
  id: string;
  tag: string;
  title: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  href: string;
  cta: string;
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "seo",
    tag: "Organic",
    title: "Search Engine Optimization (SEO)",
    summary:
      "Capture high-intent organic demand across Google, Bing, and AI answer engines with full-stack search execution.",
    outcome: "Compound non-paid traffic and reduce long-term customer acquisition cost.",
    deliverables: [
      "Keyword & search-intent architecture",
      "On-page semantic content & internal linking",
      "AI / LLM search visibility (GEO & AEO)",
    ],
    href: "/seo/services/",
    cta: "Explore SEO Services",
  },
  {
    id: "local-seo",
    tag: "Maps & Local",
    title: "Local SEO & GMB Optimization",
    summary:
      "Win local map packs and 'near me' searches that convert nearby prospects into store visits and phone calls.",
    outcome: "Higher local pack rankings, verified citations, and qualified regional leads.",
    deliverables: [
      "Google Business Profile management",
      "Local citation & directory consistency",
      "Geo-targeted landing page optimization",
    ],
    href: "/local-seo/services/",
    cta: "Explore Local SEO",
  },
  {
    id: "technical-seo",
    tag: "Core Vitals",
    title: "Technical SEO & Speed Optimization",
    summary:
      "Resolve crawl bottlenecks, Core Web Vitals issues, and indexation gaps so search engines reward your best pages.",
    outcome: "Faster load speeds, cleaner crawl budgets, and stronger ranking stability.",
    deliverables: [
      "Core Web Vitals & LCP/INP engineering",
      "Schema markup & structured data",
      "Crawlability, canonicals & site migrations",
    ],
    href: "/seo/services/technical-seo/",
    cta: "Explore Technical SEO",
  },
  {
    id: "ecommerce-seo",
    tag: "Retail",
    title: "E-Commerce SEO",
    summary:
      "Turn product and category pages into high-converting organic storefronts across Shopify, WooCommerce, and custom carts.",
    outcome: "Higher non-branded product visibility and sustainable revenue growth.",
    deliverables: [
      "Category & faceted navigation SEO",
      "Product schema & merchant feed alignment",
      "High-intent commercial content hubs",
    ],
    href: "/seo/services/ecommerce-seo/",
    cta: "Explore E-Commerce SEO",
  },
  {
    id: "ppc",
    tag: "Paid Search",
    title: "Google Ads & PPC Management",
    summary:
      "Capture immediate high-intent demand through precision Search, Shopping, and remarketing campaigns.",
    outcome: "Lower cost-per-lead and measurable return on every dollar of ad spend.",
    deliverables: [
      "Google Search & Shopping campaign architecture",
      "Conversion tracking & landing page CRO",
      "Continuous negative keyword & bid refinement",
    ],
    href: "/sem/services/google-ads-services/",
    cta: "Explore Google Ads",
  },
  {
    id: "content-links",
    tag: "Authority",
    title: "Content Marketing & Link Building",
    summary:
      "Build durable domain authority through editorial content and ethical, high-authority digital PR placements.",
    outcome: "Stronger domain authority, referral traffic, and competitive keyword rankings.",
    deliverables: [
      "White-hat authority link building & guest posts",
      "Search-led thought leadership & landing copy",
      "Digital PR & brand mention outreach",
    ],
    href: "/seo/services/link-building/",
    cta: "Explore Link Building",
  },
  {
    id: "web-dev",
    tag: "Web & UX",
    title: "Website Design & Development",
    summary:
      "Launch fast, responsive, conversion-engineered websites built with clean semantic HTML and SEO foundations.",
    outcome: "Higher visitor-to-lead conversion rates and Core Web Vitals readiness.",
    deliverables: [
      "Custom responsive web design & UI/UX",
      "WordPress & modern web development",
      "Analytics, CRM & lead-form integration",
    ],
    href: "/web-development-services/",
    cta: "Explore Web Solutions",
  },
  {
    id: "performance",
    tag: "CRO & Ads",
    title: "Performance Marketing & CRO",
    summary:
      "Unite paid search, Meta Ads, and conversion rate optimization into an accountable revenue engine.",
    outcome: "Predictable pipeline scaling across organic and paid acquisition channels.",
    deliverables: [
      "Full-funnel paid acquisition (Google & Meta)",
      "A/B landing page & funnel optimization",
      "Cross-channel attribution & ROI dashboards",
    ],
    href: "/performance-marketing/",
    cta: "Explore Performance Marketing",
  },
];

export default function ServicesShowcaseV2() {
  const [selectedId, setSelectedId] = useState(SERVICE_CATEGORIES[0].id);
  const featured = SERVICE_CATEGORIES.find((s) => s.id === selectedId) || SERVICE_CATEGORIES[0];

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
      <div className="w3-v2-container">
        {/* Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-2xl">
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#333333] tracking-tight leading-[1.16]">
              Full-Funnel Search &amp; Digital Services Built for{" "}
              <span className="text-[#EF1649]">Business Outcomes</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#535353]">
              Every capability is designed to answer one question: how does this channel grow your
              qualified traffic, leads, and revenue?
            </p>
          </div>
       
        </div>

        {/* Asymmetric Split: Interactive Service Directory (Left) + Featured Editorial Panel (Right) + Secondary Outcome Strips */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Navigation */}
          <div className="lg:col-span-5 space-y-2" role="tablist" aria-label="W3Era Service Categories">
            {SERVICE_CATEGORIES.map((service) => {
              const active = service.id === featured.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(service.id)}
                  className={`w-full flex items-center justify-between text-left px-4 py-3.5 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? "bg-[#F1F8FC] border-[#1090D0] text-[#333333] font-bold"
                      : "bg-white border-slate-200/80 text-[#535353] hover:border-slate-300 hover:bg-slate-50 font-medium"
                  }`}
                >
                  <span className="text-sm sm:text-base">{service.title}</span>
                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                        active
                          ? "bg-white text-[#045E8B]"
                          : "bg-slate-100 text-[#535353]"
                      }`}
                    >
                      {service.tag}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        active ? "text-[#EF1649] translate-x-0.5" : "text-slate-400"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Featured Editorial Detail Panel */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div
              role="tabpanel"
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-[0_12px_36px_rgba(16,14,46,0.05)]"
            >
              <h3 className="text-2xl sm:text-[28px] font-bold text-[#333333] leading-snug">
                {featured.title}
              </h3>
              <p className="mt-3 text-base text-[#535353] leading-relaxed max-w-[70ch]">
                {featured.summary}
              </p>

              <div className="mt-6 rounded-xl bg-[#F1F8FC] px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#045E8B]">
                  Primary Business Outcome
                </p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#333333]">
                  {featured.outcome}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#535353] mb-3">
                  Core Deliverables
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {featured.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#333333]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#1090D0] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                <Link
                  href={featured.href}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-sm transition-colors"
                >
                  <span>{featured.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/get-a-free-quote/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#045E8B] hover:underline"
                >
                  <span>Request a Custom Scope</span>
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
