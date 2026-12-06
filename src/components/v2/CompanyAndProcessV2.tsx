"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { W3ERA_PROCESS_STEPS } from "./v2Data";

interface EmployeeItem {
  id: number;
  name: string;
  designation: string;
  image: string;
  image_alt?: string;
  is_featured?: boolean;
  is_publish?: boolean;
}

interface CompanyAndProcessV2Props {
  employees?: EmployeeItem[];
}

const EMPLOYEE_FALLBACK_IMAGE = "/images/testimonial-user.svg";

function getRoleProfile(designation: string) {
  const lower = designation.toLowerCase();
  if (lower.includes("ppc") || lower.includes("ads") || lower.includes("paid")) {
    return {
      focus: "Performance Paid Media & ROAS Scaling",
      summary:
        "Manages Google Ads, shopping feeds, and conversion-focused bidding architectures to lower acquisition cost and maximize return on ad spend.",
      tags: ["Google Ads", "ROAS Optimization", "Paid Media"],
    };
  }
  if (lower.includes("design") || lower.includes("graphic") || lower.includes("ui") || lower.includes("multimedia")) {
    return {
      focus: "Brand Creative & Conversion Experience",
      summary:
        "Crafts high-clarity landing experiences, visual campaign assets, and responsive UI systems built to turn search traffic into qualified leads.",
      tags: ["Conversion UI", "Brand Creative", "Visual Systems"],
    };
  }
  if (lower.includes("social") || lower.includes("content") || lower.includes("crm")) {
    return {
      focus: "Content Authority & Lifecycle Growth",
      summary:
        "Drives editorial authority, social brand visibility, and retention workflows that compound organic reach and customer engagement.",
      tags: ["Content Strategy", "Brand Authority", "Audience Growth"],
    };
  }
  if (lower.includes("develop") || lower.includes("tech") || lower.includes("engineer") || lower.includes("department")) {
    return {
      focus: "Technical Delivery & Campaign Operations",
      summary:
        "Oversees cross-functional execution, Core Web Vitals performance, and structured delivery milestones across client growth programs.",
      tags: ["Technical Delivery", "Core Web Vitals", "Cross-Team Ops"],
    };
  }
  return {
    focus: "Enterprise Search Architecture & Technical SEO",
    summary:
      "Leads organic search strategy, crawl and indexation governance, and multi-market growth roadmaps for global clients.",
    tags: ["WRanker", "Technical SEO", "Search Strategy"],
  };
}

export default function CompanyAndProcessV2({ employees }: CompanyAndProcessV2Props) {
  const allEmployees = useMemo(() => {
    const valid = (employees || []).filter((e) => e.is_publish !== false && Boolean(e.image));
    return [...valid].sort((a, b) => Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured)));
  }, [employees]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  const autoplayPlugin = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [autoplayPlugin.current]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      autoplayPlugin.current.stop();
    }
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const safeIndex = allEmployees.length > 0 ? activeIndex % allEmployees.length : 0;
  const activeMember = allEmployees[safeIndex] ?? null;
  const activeProfile = activeMember ? getRoleProfile(activeMember.designation || "") : null;

  const handleSelectEmployee = (idx: number) => {
    setActiveIndex(idx);
    emblaApi?.scrollTo(idx);
  };

  return (
    <>
      {/* SECTION 15: Company Introduction & Live Looping Employee Spotlight + Carousel */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20 border-b border-slate-200/80">
        <div className="w3-v2-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            {/* Left Column: Why W3Era */}
            <div className="lg:col-span-5">
              <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#333333] tracking-tight leading-[1.16]">
                More Than Search Rankings.{" "}
                <span className="text-[#1090D0]">A Partner in Digital Growth.</span>
              </h2>
              <p className="mt-4 text-base text-[#535353] leading-relaxed">
                Since 2008, W3Era has helped global businesses scale organic visibility, reduce paid
                acquisition waste, and connect search marketing directly to qualified revenue.
              </p>
              <p className="mt-3 text-base text-[#535353] leading-relaxed">
                With a 115+ person team of SEO specialists, paid media strategists, content
                creators, and engineers—backed by our proprietary WRanker platform—we deliver
                transparent execution with zero guesswork.
              </p>

            

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about-us/"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B6FA4] hover:bg-[#045E8B] text-white font-semibold text-sm transition-colors"
                >
                  <span>About W3Era</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/meet-our-team/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#333333] hover:text-[#1090D0]"
                >
                  <span>Meet Our Full Team</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: Highlighted Employee Card + Auto-Looping Carousel (from live API) */}
            <div className="lg:col-span-7 min-w-0">
              {activeMember && activeProfile && (
                <div className="space-y-5">
                  {/* Highlighted Employee Details (updates on every carousel change) */}
                  <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-[0_12px_32px_rgba(16,14,46,0.04)] flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <div className="flex flex-col items-center shrink-0">
                      <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-[#F1F8FC] border-2 border-white shadow-md">
                        <Image
                          src={
                            imgErrors[activeMember.id]
                              ? EMPLOYEE_FALLBACK_IMAGE
                              : activeMember.image || EMPLOYEE_FALLBACK_IMAGE
                          }
                          alt={activeMember.image_alt || activeMember.name}
                          fill
                          sizes="128px"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [activeMember.id]: true }))
                          }
                          className="object-cover object-top"
                        />
                      </div>
                      <span className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-[#FEF1F4] text-[#DA103F] text-xs font-semibold">
                        {activeMember.is_featured ? "Campaign Leadership" : "W3Era Specialist"}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 text-center sm:text-left">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-bold uppercase tracking-wider">
                        <span className="text-[#045E8B]">
                          {activeMember.is_featured ? "Leadership" : "Team Specialist"}
                        </span>
                        <span className="text-slate-300" aria-hidden="true">
                          •
                        </span>
                        <span className="text-[#535353] normal-case font-semibold">
                          {activeMember.designation}
                        </span>
                      </div>

                      <h3 className="mt-2 text-2xl sm:text-[26px] font-extrabold text-[#100E2E] tracking-tight">
                        {activeMember.name}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#333333]">
                        {activeProfile.focus}
                      </p>
                      <p className="mt-2 text-sm text-[#535353] leading-relaxed">
                        {activeProfile.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        {activeProfile.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs font-medium text-[#333333]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Looping Embla Carousel of All API Employees */}
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#535353]">
                        Team Specialists ({allEmployees.length} Team Members)
                      </p>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => emblaApi?.scrollPrev()}
                          aria-label="Previous team member"
                          className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:border-[#1090D0] text-[#333333] hover:text-[#045E8B] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => emblaApi?.scrollNext()}
                          aria-label="Next team member"
                          className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:border-[#1090D0] text-[#333333] hover:text-[#045E8B] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="overflow-hidden" ref={emblaRef}>
                      <div className="flex -ml-3" role="listbox" aria-label="W3Era team members">
                        {allEmployees.map((member, idx) => {
                          const isSelected = safeIndex === idx;
                          return (
                            <div
                              key={member.id}
                              className="pl-3 shrink-0 basis-[78%] sm:basis-1/2 xl:basis-1/3"
                            >
                              <button
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => handleSelectEmployee(idx)}
                                className={`w-full rounded-xl border p-3 flex items-center gap-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1090D0] ${
                                  isSelected
                                    ? "bg-[#F1F8FC] border-[#1090D0] shadow-sm"
                                    : "bg-white border-slate-200 hover:border-[#1090D0]/50"
                                }`}
                              >
                                <div className="relative w-11 h-11 rounded-full overflow-hidden bg-[#D4ECF7] shrink-0 border border-white shadow-xs">
                                  <Image
                                    src={
                                      imgErrors[member.id]
                                        ? EMPLOYEE_FALLBACK_IMAGE
                                        : member.image || EMPLOYEE_FALLBACK_IMAGE
                                    }
                                    alt={member.image_alt || member.name}
                                    width={44}
                                    height={44}
                                    onError={() =>
                                      setImgErrors((prev) => ({ ...prev, [member.id]: true }))
                                    }
                                    className="w-full h-full object-cover object-top"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-bold text-[#333333] truncate">
                                    {member.name}
                                  </p>
                                  <p className="text-xs text-[#535353] truncate mt-0.5">
                                    {member.designation}
                                  </p>
                                </div>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16: How W3Era Works (5-Stage Process) */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
        <div className="w3-v2-container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#333333] tracking-tight leading-[1.18]">
              How W3Era Works:{" "}
              <span className="text-[#1090D0]">From Audit to Compounding ROI</span>
            </h2>
            <p className="mt-3 text-base text-[#535353]">
              A transparent, structured workflow from initial business discovery to continuous
              optimization.
            </p>
          </div>

          <div className="mt-12 relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-px bg-[#1090D0]/25"
            />
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
              {W3ERA_PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-5 flex lg:flex-col items-start gap-4 shadow-[0_4px_16px_rgba(16,14,46,0.03)]"
                >
                  <span className="w-11 h-11 rounded-full bg-[#F1F8FC] border border-[#1090D0]/30 text-[#1090D0] font-extrabold text-sm flex items-center justify-center shrink-0 w3-v2-tabular">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#333333]">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-[#535353] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
