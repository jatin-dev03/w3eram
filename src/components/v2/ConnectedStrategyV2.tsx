"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Compass, LineChart, Zap } from "lucide-react";
import { W3ERA_STRATEGY_PILLARS } from "./v2Data";

const PILLAR_ICONS = [Compass, Zap, LineChart];

const PILLAR_STAGE_LABELS = [
  { code: "G · R", title: "Gather & Research" },
  { code: "O · W", title: "Optimise & Widen" },
  { code: "T · H", title: "Track & Harness" },
];

export default function ConnectedStrategyV2() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = W3ERA_STRATEGY_PILLARS[activeIdx];

  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-20 border-b border-slate-200/70">
      <div className="w3-v2-container">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#333333] tracking-tight leading-[1.16]">
            A Connected Strategy for{" "}
            <span className="text-[#1090D0]">Sustainable Digital Growth</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-[#535353]">
            Our G.R.O.W.T.H. framework links Gather &amp; Research, Optimise &amp; Widen, and Track
            &amp; Harness into one accountable revenue system.
          </p>
        </div>

        {/* Unified Connected Three-Stage G.R.O.W.T.H. Architecture */}
        <div className="mt-12 relative">
          {/* Thin brand-blue horizontal connector line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-[2px] bg-[#1090D0]/25"
          />

          <div
            role="tablist"
            aria-label="W3Era G.R.O.W.T.H. Strategy Pillars"
            className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 relative z-10"
          >
            {W3ERA_STRATEGY_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const stageMeta = PILLAR_STAGE_LABELS[idx] || {
                code: pillar.step,
                title: pillar.label,
              };
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex flex-col items-center text-center rounded-2xl p-5 sm:p-6 border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#1090D0] shadow-[0_14px_34px_rgba(16,144,208,0.12)]"
                      : "bg-white/85 border-slate-200 hover:border-[#1090D0]/50 hover:bg-white"
                  }`}
                >
                  <div
                    className={`w-13 h-13 rounded-full flex items-center justify-center border-2 transition-colors ${
                      isSelected
                        ? "bg-[#0B6FA4] border-[#0B6FA4] text-white"
                        : "bg-[#F1F8FC] border-[#1090D0]/25 text-[#045E8B] group-hover:border-[#1090D0]"
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`mt-3 text-xs font-extrabold uppercase tracking-widest w3-v2-tabular ${
                      isSelected ? "text-[#DA103F]" : "text-[#045E8B]"
                    }`}
                  >
                    {stageMeta.code} · Pillar {pillar.step}
                  </span>
                  <span className="mt-1 text-base sm:text-lg font-bold text-[#333333]">
                    {stageMeta.title}
                  </span>
                  <span className="mt-0.5 text-xs text-[#535353]">{pillar.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Detail Panel */}
        <div
          role="tabpanel"
          className="mt-6 rounded-2xl bg-white border border-slate-200 shadow-[0_16px_42px_rgba(16,14,46,0.05)] p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#045E8B]">
                <span className="w-2 h-2 rounded-full bg-[#DA103F]" aria-hidden="true" />
                <span>
                  {PILLAR_STAGE_LABELS[activeIdx]?.code} — {active.label}
                </span>
              </div>
              <h3 className="mt-2.5 text-2xl sm:text-[28px] font-bold text-[#333333] leading-tight">
                {active.headline}
              </h3>
              <p className="mt-3 text-base text-[#535353] leading-relaxed max-w-[66ch]">
                {active.purpose}
              </p>

              <ul className="mt-5 space-y-3">
                {active.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#333333]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F1F8FC] text-[#045E8B] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                {active.ctaHref.startsWith("http") ? (
                  <a
                    href={active.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#DA103F] hover:underline"
                  >
                    <span>{active.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={active.ctaHref}
                    className="inline-flex items-center gap-2 font-semibold text-[#DA103F] hover:underline"
                  >
                    <span>{active.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            {/* Connected Proof & Relevant W3Era Services */}
            <div className="lg:col-span-5 rounded-xl bg-[#F1F8FC] p-6">
              <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[#1090D0]/15">
                <span className="text-xs font-bold uppercase tracking-wider text-[#045E8B]">
                  {active.proofLabel}
                </span>
                <span className="text-lg font-extrabold text-[#045E8B] w3-v2-tabular">
                  {active.proofValue}
                </span>
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#535353]">
                Connected W3Era Capabilities
              </p>
              <div className="mt-3 space-y-2.5">
                {active.services.map((svc, idx) => {
                  const external = svc.href.startsWith("http");
                  const inner = (
                    <div className="flex items-center justify-between rounded-lg bg-white px-4 py-3 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-md bg-[#FEF1F4] text-[#DA103F] text-xs font-bold flex items-center justify-center w3-v2-tabular">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-[#333333]">{svc.label}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#045E8B]" aria-hidden="true" />
                    </div>
                  );

                  return external ? (
                    <a key={svc.label} href={svc.href} target="_blank" rel="noopener noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <Link key={svc.label} href={svc.href}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
