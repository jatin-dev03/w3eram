import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PhoneCall, ShieldCheck } from "lucide-react";
import HeroProposalFormV2 from "@/components/v2/HeroProposalFormV2";
import { htmlContent } from "@/util/html";

interface ServiceHeroV2Props {
  title: string;
  description?: string;
  badgeText?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  trustPoints?: string[];
  breadcrumb?: React.ReactNode;
  rightSlot?: React.ReactNode;
  variant?: "split" | "pricing";
}

export default function ServiceHeroV2({
  title,
  description,
  badgeText = "Certified Google Partner · 15+ Years Expertise",
  primaryCtaLabel = "Get a Free Proposal",
  primaryCtaHref = "#service-proposal-form",
  secondaryCtaLabel = "Explore Packages",
  secondaryCtaHref = "/seo/pricing/",
  trustPoints = [
    "10,000+ Businesses Served",
    "50+ Countries Globally",
    "3X Average Client ROI",
  ],
  breadcrumb,
  rightSlot,
  variant = "split",
}: ServiceHeroV2Props) {
  const hasDescription = Boolean(description && description.trim());

  if (variant === "pricing") {
    return (
      <section className="w3-svc-hero-bg relative border-b border-slate-100">
        <div className="w3-svc-container py-8 sm:py-12">
          {breadcrumb && (
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#535353]"
            >
              {breadcrumb}
            </nav>
          )}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1F8FC] border border-[#1090D0]/20 text-xs font-semibold tracking-wide text-[#045E8B] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF1649]" aria-hidden="true" />
              <span>{badgeText}</span>
            </div>
            <h1 className="mt-4 text-[30px] sm:text-[40px] lg:text-[46px] font-extrabold text-[#333333] leading-[1.13] tracking-[-0.025em] text-balance">
              {title}
            </h1>
            {hasDescription && (
              <div
                className="w3-svc-hero-prose mt-4"
                dangerouslySetInnerHTML={htmlContent(description!)}
              />
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#service-pricing"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-base transition-colors"
              >
                <span>Compare Plans &amp; Pricing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/get-a-free-quote/"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] font-semibold text-base transition-colors"
              >
                <span>Request Custom Quote</span>
              </Link>
            </div>
            {trustPoints.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap gap-x-6 gap-y-2">
                {trustPoints.map((point) => (
                  <div key={point} className="flex items-center gap-2 text-sm font-medium text-[#333333]">
                    <CheckCircle2 className="w-4 h-4 text-[#1090D0] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w3-svc-hero-bg relative border-b border-slate-100">
      <div className="w3-svc-container py-8 sm:py-12 lg:py-14">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#535353]"
          >
            {breadcrumb}
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#F1F8FC] border border-[#1090D0]/20 text-xs font-semibold tracking-wide text-[#045E8B] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF1649]" aria-hidden="true" />
              <span>{badgeText}</span>
            </div>

            <h1 className="mt-4 text-[30px] sm:text-[40px] lg:text-[46px] font-extrabold text-[#333333] leading-[1.13] tracking-[-0.025em] text-balance">
              {title}
            </h1>

            {hasDescription && (
              <div
                className="w3-svc-hero-prose mt-4"
                dangerouslySetInnerHTML={htmlContent(description!)}
              />
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              {primaryCtaHref.startsWith("#") || primaryCtaHref.startsWith("tel:") ? (
                <a
                  href={primaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-base transition-colors"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-base transition-colors"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}

              {secondaryCtaHref && (
                secondaryCtaHref.startsWith("tel:") || secondaryCtaHref.startsWith("#") ? (
                  <a
                    href={secondaryCtaHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] font-semibold text-base transition-colors"
                  >
                    {secondaryCtaHref.startsWith("tel:") && (
                      <PhoneCall className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                    )}
                    <span>{secondaryCtaLabel}</span>
                  </a>
                ) : (
                  <Link
                    href={secondaryCtaHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] font-semibold text-base transition-colors"
                  >
                    <span>{secondaryCtaLabel}</span>
                  </Link>
                )
              )}
            </div>

            {trustPoints.length > 0 && (
              <div className="mt-7 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {trustPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2 text-sm font-medium text-[#333333]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1090D0] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#7E8287]">
              <ShieldCheck className="w-4 h-4 text-[#1090D0] shrink-0" aria-hidden="true" />
              <span>Transparent reporting · No long-term lock-in · Dedicated strategist</span>
            </div>
          </div>

          {/* Right Column: Inline Proposal Form or Custom Service Card */}
          <div className="lg:col-span-5" id="service-proposal-form">
            {rightSlot ?? <HeroProposalFormV2 />}
          </div>
        </div>
      </div>
    </section>
  );
}
