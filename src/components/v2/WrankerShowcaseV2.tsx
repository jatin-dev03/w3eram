"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Sparkles } from "lucide-react";

const WrankerStageDemo = dynamic(() => import("./WrankerStageDemo"), {
  ssr: false,
  loading: () => <WrankerStaticPoster />,
});

function WrankerStaticPoster() {
  return (
    <div className="rounded-2xl border border-[#1090D0]/20 bg-[#F1F8FC]/60 p-4 shadow-[0_18px_48px_rgba(16,14,46,0.08)]">
      <div className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <p className="text-sm font-bold text-[#333333]">Site Audit Summary</p>
            <p className="text-xs text-[#7E8287]">app.wranker.com/site-audit</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#F1F8FC] text-[#1090D0] text-xs font-semibold">
            Wranker crawler + GSC
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
            <p className="text-xs text-[#535353]">Site health</p>
            <p className="text-2xl font-extrabold text-[#1090D0] w3-v2-tabular mt-1">82</p>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
            <p className="text-xs text-[#535353]">Critical issues</p>
            <p className="text-2xl font-extrabold text-[#EF1649] w3-v2-tabular mt-1">8</p>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
            <p className="text-xs text-[#535353]">Security issues</p>
            <p className="text-2xl font-extrabold text-emerald-600 w3-v2-tabular mt-1">2</p>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3">
            <p className="text-xs text-[#535353]">Pages crawled</p>
            <p className="text-2xl font-extrabold text-[#1090D0] w3-v2-tabular mt-1">1,248</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const WRANKER_CAPABILITIES = [
  {
    icon: ShieldCheck,
    title: "Technical Site Audit & Core Web Vitals",
    detail: "Crawl diagnostics, critical issue tracking, and security checks across every page.",
  },
  {
    icon: Sparkles,
    title: "AI Visibility (AEO & GEO) Tracking",
    detail: "Monitor brand citations across Google AI Overviews, ChatGPT, Claude, Gemini, and Perplexity.",
  },
  {
    icon: Layers,
    title: "GSC + GA4 Analytics & Backlink Intelligence",
    detail: "Unified keyword rankings, organic visibility, toxic link detection, and white-label reporting.",
  },
];

export default function WrankerShowcaseV2() {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoadStage, setShouldLoadStage] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoadStage) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoadStage(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadStage(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadStage]);

  return (
    <section
      ref={sectionRef}
      id="wranker-showcase"
      className="w3-v2-wranker-backdrop py-16 sm:py-24 border-b border-slate-200/80"
    >
      <div className="w3-v2-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN (5/12) */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white border border-[#1090D0]/25 shadow-2xs">
              <Image
                src="https://wranker.com/images/logo/wranker-logo.svg"
                alt="WRanker logo"
                width={94}
                height={24}
                className="h-5 w-auto object-contain"
              />
              <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#045E8B]">
                W3Era Proprietary Platform
              </span>
            </div>

            <h2 className="mt-5 text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#333333] tracking-tight leading-[1.15]">
              Meet WRanker. Smarter SEO Workflows,{" "}
              <span className="text-[#1090D0]">Clearer Business Insights.</span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#535353] leading-relaxed">
              Bring technical site audits, GSC &amp; GA4 analytics, keyword insights, backlink
              intelligence, AI visibility, and white-label client reporting into one connected
              workspace.
            </p>

            <ul className="mt-6 space-y-4">
              {WRANKER_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <li key={cap.title} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-white border border-[#1090D0]/20 text-[#1090D0] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-[#333333]">{cap.title}</p>
                      <p className="text-sm text-[#535353] mt-0.5">{cap.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#535353]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                5M+ pages audited
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                100M+ keyword positions checked
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                350M+ backlinks audited
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="https://wranker.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1090D0] hover:bg-[#045E8B] text-white font-semibold text-sm sm:text-base transition-colors"
              >
                <span>Explore WRanker</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/seo-tools/"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] font-semibold text-sm sm:text-base transition-colors"
              >
                <span>Explore Free SEO Tools</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN (7/12) — StageShow WRanker Demo */}
          <div className="lg:col-span-7">
            {shouldLoadStage ? <WrankerStageDemo /> : <WrankerStaticPoster />}
          </div>
        </div>
      </div>
    </section>
  );
}
