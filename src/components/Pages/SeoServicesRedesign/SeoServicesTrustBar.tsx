"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play, Star } from "lucide-react";
import { W3ERA_CLIENT_LOGOS } from "@/components/v2/v2Data";

interface BrandLogo {
  image: string;
  image_alt?: string;
}

interface SeoServicesTrustBarProps {
  brands?: BrandLogo[];
}

export default function SeoServicesTrustBar({ brands }: SeoServicesTrustBarProps) {
  const [paused, setPaused] = useState(false);

  // Curate top 12 verified logos for a clean, fast single-row strip
  const logos =
    brands && brands.length > 0
      ? brands.slice(0, 12).map((b) => ({ src: b.image, alt: b.image_alt || "W3Era Client" }))
      : W3ERA_CLIENT_LOGOS;

  return (
    <section
      aria-label="Ratings and trusted client brands"
      className="bg-white py-10 border-b border-slate-100"
    >
      <div className="w3-seo-container">
        <div className="rounded-2xl border border-slate-200/80 bg-white px-5 sm:px-8 py-6 shadow-[0_10px_30px_rgba(16,14,46,0.04)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F1F8FC] text-[#045E8B] text-xs font-bold">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                <span>4.9 / 5 Clutch Rating · 43+ Verified Reviews</span>
              </div>
              <p className="text-sm font-semibold text-[#333333]">
                Trusted by 10,000+ global brands for organic search growth
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume client logo strip" : "Pause client logo strip"}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-[#535353] hover:text-[#333333] cursor-pointer"
              >
                {paused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <Link
                href="/our-client-list/"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#1090D0] hover:underline"
              >
                <span>Our Clients</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="w3-seo-marquee-wrap w-full max-w-full overflow-hidden pt-5">
            <div className="w3-seo-marquee-track items-center gap-10" data-paused={paused}>
              {[...logos, ...logos].map((logo, idx) => (
                <div
                  key={`${logo.alt}-${idx}`}
                  className="shrink-0 flex items-center justify-center h-14 w-36 sm:w-40 px-2"
                >
                  <Image
                    src={logo.src}
                    alt={idx < logos.length ? logo.alt : ""}
                    aria-hidden={idx >= logos.length}
                    width={150}
                    height={56}
                    className="max-h-11 w-auto object-contain grayscale opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-200"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
