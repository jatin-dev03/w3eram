import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SeoWorkProcessHero from "@/components/v2/SeoWorkProcessHero";

export default function HeroV2() {
  return (
    <section className="w3-v2-hero-bg relative w-full overflow-hidden border-b border-slate-100">
      {/* Subtle dot-grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(16,144,208,0.08)_1px,transparent_1px)] [background-size:20px_20px]"
      />
      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-10 sm:py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,44%)_minmax(0,56%)] gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Hero Messaging & CTAs */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* 1. Editorial Headline */}
            <h1 className="text-[32px] sm:text-[40px] lg:text-[40px] xl:text-[46px] font-extrabold text-[#333333] leading-[1.06] tracking-[-0.03em]">
              <span className="lg:whitespace-nowrap">Turn Search Visibility</span>
              <br className="hidden lg:block" />{" "}
              <span className="text-[#1090D0]">
                Into Measurable
                <br className="hidden lg:block" /> Business Growth.
              </span>
            </h1>

            {/* 3. Supporting paragraph */}
            <p className="mt-5 text-base lg:text-[17px] text-[#535353] leading-relaxed max-w-[48ch]">
              W3Era is a Search Engine Marketing company helping brands grow
              through expert SEO, Google Ads, and performance-driven campaigns
              that lower acquisition cost and scale qualified pipeline.
            </p>

            {/* 4. Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Link
                href="/get-a-free-quote/"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-base transition-colors"
              >
                <span>Get a Free Proposal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/seo/services/"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-white border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] font-semibold text-base transition-colors"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>

            {/* 5. Verified Trust Proof (Avatar Strip + Client Count) */}
            <div className="mt-6 flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-start gap-3">
              <div className="flex items-center -space-x-2 shrink-0">
                {[
                  "/images/6k1.webp",
                  "/images/6k2.webp",
                  "/images/6k3.webp",
                  "/images/6k4.webp",
                ].map((src, idx) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`W3Era global client partner ${idx + 1}`}
                    width={32}
                    height={32}
                    priority
                    className="w-8 h-8 rounded-full border-2 border-white object-cover bg-slate-100"
                  />
                ))}
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 border-white bg-[#DA103F] text-white text-[10px] font-bold">
                  10K+
                </span>
              </div>
              <div className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-xs sm:text-[13px] text-[#535353] lg:whitespace-nowrap">
                <span className="font-semibold text-[#333333]">
                  Trusted by 10,000+ businesses globally
                </span>
                <span className="inline-flex items-center gap-1 text-[#045E8B] font-medium">
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#1090D0] shrink-0"
                    aria-hidden="true"
                  />
                  50+ Industries Served
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Animated SEO Work Process Visualization */}
          <div className="w-full flex items-center justify-center lg:justify-end">
            <SeoWorkProcessHero />
          </div>
        </div>
      </div>
    </section>
  );
}
