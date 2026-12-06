"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight } from "lucide-react";
import { W3ERA_AWARDS_CAROUSEL, W3ERA_RECOGNITION_GRID } from "./v2Data";

export default function AwardsShowcaseV2() {
  const autoplayPlugin = useRef(
    Autoplay({
      delay: 3600,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
      slidesToScroll: 1,
    },
    [autoplayPlugin.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        autoplayPlugin.current.stop();
      }
    }
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="bg-white py-14 sm:py-20 border-b border-slate-100">
      <div className="w3-v2-container">
        {/* Centered Editorial Heading */}
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#333333] tracking-tight leading-[1.18] text-balance">
            <span className="text-[#DA103F]">Award-Winning Expertise.</span> Work That Creates
            Impact.
          </h2>
          <p className="mt-3 text-base text-[#535353]">
            Independent industry recognition across SEO, Google Ads, Local Search, and full-funnel
            digital performance.
          </p>
        </div>

        {/* Structured 4x2 Recognition & Media Matrix */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-200 overflow-hidden shadow-[0_8px_28px_rgba(16,14,46,0.03)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200">
            {W3ERA_RECOGNITION_GRID.map((item) => (
              <div
                key={item.name}
                className="bg-white p-5 sm:p-6 flex items-center gap-4 hover:bg-[#F8FCFF] transition-colors"
              >
                <div className="w-13 h-13 shrink-0 rounded-lg bg-[#F8FAFC] p-1.5 flex items-center justify-center">
                  <Image
                    src={item.badge}
                    alt={item.name}
                    width={48}
                    height={48}
                    loading="eager"
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#333333] truncate">{item.name}</p>
                  <p className="text-xs text-[#535353] line-clamp-2 mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal Auto-Scrolling Award Panels Carousel */}
        <div className="mt-10 relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-5">
              {W3ERA_AWARDS_CAROUSEL.map((award) => (
                <div
                  key={award.title}
                  className="pl-5 shrink-0 basis-full md:basis-1/2"
                >
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-[0_6px_24px_rgba(16,14,46,0.04)] hover:border-[#1090D0]/45 transition-colors">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-xl bg-[#F1F8FC] p-3 flex items-center justify-center">
                      <Image
                        src={award.image}
                        alt={award.title}
                        width={110}
                        height={110}
                        loading="eager"
                        className="max-h-24 w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0 text-center sm:text-left">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-[#F1F8FC] text-[#045E8B] text-xs font-semibold">
                        {award.tag}
                      </span>
                      <h3 className="mt-2.5 text-lg font-bold text-[#333333] leading-snug">
                        {award.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#535353] leading-relaxed">{award.body}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Centered Small Pagination Dots + View All Awards */}
          <div className="mt-7 relative flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Awards pagination">
              {scrollSnaps.map((_, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Go to award slide ${idx + 1}`}
                    onClick={() => emblaApi?.scrollTo(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      active ? "w-5 bg-[#0B6FA4]" : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>

            <Link
              href="/about-us/awards/"
              className="sm:absolute sm:right-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-[#333333] hover:border-[#045E8B] hover:text-[#045E8B] transition-colors"
            >
              <span>View All Awards</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
