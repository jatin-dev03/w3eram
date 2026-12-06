"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Target, BrainCircuit, ArrowRight } from "lucide-react";

type PillarId = "intelligence" | "execution" | "platform";

interface PillarItem {
  id: PillarId;
  label: string;
  brandPrefix: string;
  brandBadge: string;
  title: string;
  bullets: string[];
  ctaText: string;
  ctaHref: string;
  accentColor: string;
}

const PILLARS: PillarItem[] = [
  {
    id: "intelligence",
    label: "AI-Powered Intelligence",
    brandPrefix: "RevenueCloud",
    brandBadge: "AI",
    title: "Data-Backed Decisions at Scale",
    bullets: [
      "Predictive attribution models surface high-converting keywords, audiences, and budget opportunities before competitors react.",
      "Real-time anomaly detection and automated bid adjustments protect ROAS across Google Ads, Meta, and organic search.",
      "AI-assisted content and CRO insights turn raw behavioral signals into prioritized growth experiments.",
    ],
    ctaText: "Explore AI Intelligence",
    ctaHref: "/seo/services/",
    accentColor: "#14B8A6",
  },
  {
    id: "execution",
    label: "Strategic Execution",
    brandPrefix: "W3Era",
    brandBadge: "PRO",
    title: "Dedicated Specialists, Zero Guesswork",
    bullets: [
      "Senior SEO strategists, paid media specialists, and CRO engineers collaborate as an extension of your internal team.",
      "Weekly sprint reviews and transparent roadmaps keep every campaign aligned with your pipeline and revenue targets.",
      "Battle-tested playbooks across 50+ industries accelerate time-to-impact from day one.",
    ],
    ctaText: "Meet Our Specialists",
    ctaHref: "/get-a-free-quote/",
    accentColor: "#9333EA",
  },
  {
    id: "platform",
    label: "Revenue Platform",
    brandPrefix: "RevenueCloud",
    brandBadge: "FX",
    title: "Attributable ROI From Marketing",
    bullets: [
      "We integrate RevenueCloudFX with your existing CRM or FSM through our systematic onboarding process. All we need from you is access.",
      "Our marketing efforts are tied directly to pipeline and ROI so that you get greater transparency into our data-backed recommendations.",
      "Clients who connect their systems grow revenue 1.8x faster than industry average.",
    ],
    ctaText: "Discover RevenueCloudFX",
    ctaHref: "/get-a-free-quote/",
    accentColor: "#2563EB",
  },
];

const INTEGRATION_LOGOS = [
  { name: "RevenueCloudFX", badge: "FX", color: "#2563EB" },
  { name: "Nutshell", color: "#EA580C" },
  { name: "monday CRM", color: "#0EA5E9" },
  { name: "Google Ads", color: "#16A34A" },
  { name: "facebook Ads", color: "#2563EB" },
  { name: "LinkedIn Ads", color: "#0284C7" },
  { name: "Microsoft Advertising", color: "#0D9488" },
  { name: "HubSpot", color: "#F97316" },
  { name: "Salesforce", color: "#0EA5E9" },
  { name: "Pipedrive", color: "#1E293B" },
  { name: "Google Sheets", color: "#16A34A" },
  { name: "Zoho", color: "#DC2626" },
  { name: "MarketSharp", color: "#2563EB" },
  { name: "LiveChat", color: "#F97316" },
];

export default function ThreeConnectedPillarsV2() {
  const [activeId, setActiveId] = useState<PillarId>("platform");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = PILLARS.findIndex((p) => p.id === prev);
        return PILLARS[(idx + 1) % PILLARS.length].id;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activePillar = PILLARS.find((p) => p.id === activeId) ?? PILLARS[2];

  return (
    <section
      className="w-full bg-[#FFFFFF]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* 1. Layout & Header */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Uniquely Positioned to{" "}
            <span className="text-[#2563EB]">Power Real Revenue Growth</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-3 text-slate-600 text-base sm:text-lg">
            Every result our digital marketing agency delivers is powered by three connected pillars
            — expert execution, a revenue platform built to connect marketing to ROI, and AI-powered
            intelligence that informs better decisions.
          </p>
        </div>

        {/* 2. 3-Node Triangle Selector (Above Card) */}
        <div className="relative max-w-2xl mx-auto mt-10 -mb-8 z-10 select-none">
          {/* Connector Lines (Inverted V-triangle) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 130"
            className="w-full h-28 sm:h-32 pointer-events-none"
            preserveAspectRatio="none"
          >
            {/* Top-Left to Top-Right */}
            <motion.line
              x1="130"
              y1="36"
              x2="470"
              y2="36"
              stroke={
                activeId === "intelligence" || activeId === "execution" ? "#2563EB" : "#CBD5E1"
              }
              strokeWidth="1.5"
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [0, -20] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
            />
            {/* Top-Left to Bottom-Center */}
            <motion.line
              x1="130"
              y1="36"
              x2="300"
              y2="112"
              stroke={
                activeId === "intelligence" || activeId === "platform" ? "#2563EB" : "#CBD5E1"
              }
              strokeWidth="1.5"
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [0, -20] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
            />
            {/* Top-Right to Bottom-Center */}
            <motion.line
              x1="470"
              y1="36"
              x2="300"
              y2="112"
              stroke={
                activeId === "execution" || activeId === "platform" ? "#2563EB" : "#CBD5E1"
              }
              strokeWidth="1.5"
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [0, -20] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
            />
          </svg>

          {/* Top-Left Node: AI-Powered Intelligence */}
          <div className="absolute top-0 left-[12%] sm:left-[15%] -translate-x-1/2 flex items-center gap-3">
            <span className="hidden sm:block text-right text-xs font-semibold text-slate-700 leading-tight max-w-[100px]">
              AI-Powered Intelligence
            </span>
            <motion.button
              type="button"
              onClick={() => setActiveId("intelligence")}
              whileHover={{ scale: 1.06 }}
              aria-label="AI-Powered Intelligence"
              aria-pressed={activeId === "intelligence"}
              className={`relative w-14 h-14 rounded-full bg-[#CCFBF1] flex items-center justify-center transition-transform duration-200 cursor-pointer ${
                activeId === "intelligence" ? "scale-110 shadow-[0_0_20px_rgba(20,184,166,0.45)]" : ""
              }`}
            >
              {activeId === "intelligence" && (
                <>
                  <motion.span
                    layoutId="active-pillar-ring"
                    className="absolute inset-0 rounded-full ring-2 ring-[#14B8A6] ring-offset-2"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                  <motion.span
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-full bg-[#14B8A6]/30 pointer-events-none"
                    animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.25, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                  />
                </>
              )}
              <span className="w-10 h-10 rounded-full bg-[#14B8A6] text-white flex items-center justify-center">
                <Target className="w-5 h-5" aria-hidden="true" />
              </span>
            </motion.button>
          </div>

          {/* Top-Right Node: Strategic Execution */}
          <div className="absolute top-0 right-[12%] sm:right-[15%] translate-x-1/2 flex items-center gap-3">
            <motion.button
              type="button"
              onClick={() => setActiveId("execution")}
              whileHover={{ scale: 1.06 }}
              aria-label="Strategic Execution"
              aria-pressed={activeId === "execution"}
              className={`relative w-14 h-14 rounded-full bg-[#E9D5FF] flex items-center justify-center transition-transform duration-200 cursor-pointer ${
                activeId === "execution" ? "scale-110 shadow-[0_0_20px_rgba(147,51,234,0.35)]" : ""
              }`}
            >
              {activeId === "execution" && (
                <>
                  <motion.span
                    layoutId="active-pillar-ring"
                    className="absolute inset-0 rounded-full ring-2 ring-[#9333EA] ring-offset-2"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                  <motion.span
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-full bg-[#9333EA]/25 pointer-events-none"
                    animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.25, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                  />
                </>
              )}
              <Image
                src="/images/6k1.webp"
                alt="Strategic Execution team specialist"
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover border border-white"
              />
            </motion.button>
            <span className="hidden sm:block text-left text-xs font-semibold text-slate-700 leading-tight max-w-[90px]">
              Strategic Execution
            </span>
          </div>

          {/* Bottom-Center Node: Revenue Platform (default active) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <span className="mb-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap">
              Revenue Platform
            </span>
            <motion.button
              type="button"
              onClick={() => setActiveId("platform")}
              whileHover={{ scale: 1.06 }}
              aria-label="Revenue Platform"
              aria-pressed={activeId === "platform"}
              className={`relative w-16 h-16 rounded-full bg-[#DBEAFE] flex items-center justify-center transition-transform duration-200 cursor-pointer ${
                activeId === "platform" ? "scale-110 shadow-[0_0_24px_rgba(37,99,235,0.45)]" : ""
              }`}
            >
              {activeId === "platform" && (
                <>
                  <motion.span
                    layoutId="active-pillar-ring"
                    className="absolute inset-0 rounded-full ring-2 ring-[#2563EB] ring-offset-2"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                  <motion.span
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-full bg-[#2563EB]/30 pointer-events-none"
                    animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.25, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                  />
                </>
              )}
              <span className="w-11 h-11 rounded-full bg-[#2563EB] text-white flex items-center justify-center">
                <BrainCircuit className="w-5 h-5" aria-hidden="true" />
              </span>
            </motion.button>
          </div>
        </div>

        {/* 3. Feature Card */}
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white p-8 sm:p-10 pt-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <div className="inline-flex items-center text-sm font-bold text-slate-900">
                    <span>{activePillar.brandPrefix}</span>
                    <span className="bg-[#2563EB] text-white px-1.5 py-0.5 rounded text-xs font-bold ml-1">
                      {activePillar.brandBadge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mt-2">
                    {activePillar.title}
                  </h3>

                  <ul className="text-slate-600 text-sm sm:text-base space-y-3 mt-4">
                    {activePillar.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={activePillar.ctaHref}
                    className="text-[#2563EB] font-semibold inline-flex items-center gap-1.5 mt-6 hover:gap-2.5 transition-all"
                  >
                    <span>{activePillar.ctaText}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Column: Per-Pillar Visual */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                {activeId === "platform" && (
                  <motion.div
                    key="platform-visual"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="overflow-hidden h-56 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
                  >
                    <motion.div
                      animate={{ y: ["0%", "-50%"] }}
                      transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                      className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2"
                    >
                      {[...INTEGRATION_LOGOS, ...INTEGRATION_LOGOS].map((logo, idx) => (
                        <div
                          key={`${logo.name}-${idx}`}
                          className="flex items-center justify-center px-3 py-2.5 rounded-lg bg-white/85 border border-slate-200/70 shadow-2xs text-xs font-semibold text-slate-700 text-center"
                        >
                          <span
                            className="w-2 h-2 rounded-full mr-1.5 shrink-0"
                            style={{ backgroundColor: logo.color }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{logo.name}</span>
                        </div>
                      ))}
                    </motion.div>
                  </motion.div>
                )}

                {activeId === "intelligence" && (
                  <motion.div
                    key="intelligence-visual"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="grid grid-cols-2 gap-3"
                  >
                    {[
                      { label: "Predictive Keyword ROI", value: "+42%", sub: "Avg. pipeline lift" },
                      { label: "Bid & Budget Signals", value: "24/7", sub: "Automated anomaly guard" },
                      { label: "Attribution Accuracy", value: "98.4%", sub: "Multi-touch CRM sync" },
                      { label: "Experiment Velocity", value: "3.2x", sub: "Faster CRO iterations" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl bg-white/90 border border-slate-200/80 p-4 shadow-2xs"
                      >
                        <div className="text-xs font-medium text-slate-500">{item.label}</div>
                        <div className="text-2xl font-extrabold text-[#14B8A6] mt-1">
                          {item.value}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">{item.sub}</div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeId === "execution" && (
                  <motion.div
                    key="execution-visual"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="grid grid-cols-2 gap-3"
                  >
                    {[
                      { label: "Dedicated Pod", value: "4+ Specialists", sub: "SEO, Paid, CRO & Dev" },
                      { label: "Sprint Cadence", value: "Weekly", sub: "Transparent ROI reviews" },
                      { label: "Industry Playbooks", value: "50+", sub: "Vertical-tested strategies" },
                      { label: "Client Retention", value: "93%", sub: "Long-term growth partners" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl bg-white/90 border border-slate-200/80 p-4 shadow-2xs"
                      >
                        <div className="text-xs font-medium text-slate-500">{item.label}</div>
                        <div className="text-xl font-extrabold text-[#9333EA] mt-1">
                          {item.value}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">{item.sub}</div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex gap-2 justify-end mt-4">
            {PILLARS.map((pillar) => {
              const isActive = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  aria-label={`Select ${pillar.label}`}
                  className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                    isActive ? "bg-[#2563EB]" : "bg-[#CBD5E1] hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
