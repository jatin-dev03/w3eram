import React from "react";
import Link from "next/link";
import { ArrowRight, Award, BarChart3, Globe2, Phone, Star, TrendingUp } from "lucide-react";
import HeroProposalFormV2 from "@/components/v2/HeroProposalFormV2";
import { stripHtml } from "@/components/v2/v2Data";

interface SeoServicesHeroProps {
  title?: string;
  description?: string;
  highlightTitle?: string;
  highlightSubtitle?: string;
  callHref?: string;
  callText?: string;
  breadcrumb?: React.ReactNode;
}

const HERO_STATS = [
  { value: "15+", label: "Years Proven SEO Expertise", icon: Award, tone: "blue" as const },
  { value: "10,000+", label: "Global Clients Served", icon: Globe2, tone: "pink" as const },
  { value: "400%", label: "Average Organic Traffic Growth", icon: TrendingUp, tone: "blue" as const },
  { value: "3,500+", label: "Active Campaigns Managed", icon: BarChart3, tone: "pink" as const },
];

export default function SeoServicesHero({
  title,
  description,
  highlightTitle,
  highlightSubtitle,
  callHref = "tel:+91-7073197281",
  callText = "Call Us Now",
  breadcrumb,
}: SeoServicesHeroProps) {
  const cleanDesc = stripHtml(description);

  return (
    <section className="w3-seo-hero-bg border-b border-slate-100">
      {/* Compact Breadcrumb */}
      <div className="border-b border-slate-200/70 bg-white/80">
        <div className="w3-seo-container py-3 flex items-center gap-2 text-xs sm:text-sm text-[#535353]">
          <Link href="/" className="text-[#1090D0] hover:text-[#DA103F] font-medium hover:underline">
            Home
          </Link>
          <div className="flex items-center gap-1">{breadcrumb}</div>
        </div>
      </div>

      <div className="w3-seo-container py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN (7/12) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#F1F8FC] border border-[#1090D0]/20 text-xs font-semibold tracking-wide text-[#045E8B] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF1649]" aria-hidden="true" />
              <span>
                {highlightTitle || "15+ Years Proven SEO Expertise"} ·{" "}
                {highlightSubtitle || "50+ Countries Served Globally"}
              </span>
            </div>

            <h1 className="mt-5 text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold text-[#333333] leading-[1.12] tracking-[-0.025em] text-balance">
              {title || "Expert SEO Services — Rank Higher, Get More Traffic & Leads"}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#535353] leading-relaxed max-w-[64ch]">
              {cleanDesc ||
                "W3Era provides expert SEO services including on-page SEO, technical SEO, local SEO, e-commerce SEO, link building, and SEO audits — helping businesses rank higher on Google and convert organic traffic into leads."}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#seo-core-services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-base transition-colors"
              >
                <span>Explore SEO Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={callHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] font-semibold text-base transition-colors"
              >
                <Phone className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                <span>{callText}</span>
              </a>
            </div>

            {/* Verified Trust Badges */}
            <div className="mt-7 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-5 text-sm font-medium text-[#333333]">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                <span>Rated 4.9/5 on Clutch</span>
              </span>
              <span className="text-slate-300" aria-hidden="true">•</span>
              <span>Google Partner Agency</span>
              <span className="text-slate-300" aria-hidden="true">•</span>
              <span>Semrush Certified Agency</span>
            </div>

            {/* 2x2 Verified SEO Metrics */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl">
              {HERO_STATS.map((stat) => {
                const Icon = stat.icon;
                const isPink = stat.tone === "pink";
                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3.5 rounded-xl bg-white border border-slate-200/80 px-4 py-3.5 shadow-[0_4px_16px_rgba(16,14,46,0.03)]"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        isPink
                          ? "bg-[#FEF1F4] text-[#EF1649]"
                          : "bg-[#F1F8FC] text-[#1090D0]"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-[#333333] w3-seo-tabular leading-tight">
                        {stat.value}
                      </p>
                      <p className="text-xs font-medium text-[#535353]">{stat.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN (5/12) — Embedded SEO Proposal Form */}
          <div id="seo-hero-proposal" className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-28">
            <HeroProposalFormV2 />
          </div>
        </div>
      </div>
    </section>
  );
}
