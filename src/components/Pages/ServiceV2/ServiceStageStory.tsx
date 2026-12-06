"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import "@/components/v2/stageshow-kit/stageshow.css";
import {
  Stage,
  Window,
  Tabs,
  Badge,
  Button,
  type Script,
} from "@/components/v2/stageshow-kit";
import { ArrowRight, CheckCircle2, Pause, Play, RotateCcw } from "lucide-react";

export type ServiceStoryVariant =
  | "technical"
  | "off-page"
  | "on-page"
  | "local"
  | "ecommerce";

interface StoryState {
  tab: number;
  verified: boolean;
}

type BadgeTone = "neutral" | "danger" | "accent" | "success" | "warning";

interface StoryRowItem {
  label: string;
  beforeStatus: string;
  afterStatus: string;
  beforeTone: BadgeTone;
  afterTone: BadgeTone;
}

interface StoryConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  windowUrl: string;
  tabs: [string, string, string];
  actionLabel: string;
  doneLabel: string;
  rowsByTab: [StoryRowItem[], StoryRowItem[], StoryRowItem[]];
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

const STORY_CONFIGS: Record<ServiceStoryVariant, StoryConfig> = {
  technical: {
    eyebrow: "Technical SEO Execution Workflow",
    title: "How W3Era Resolves Crawl, Speed & Indexation Bottlenecks",
    subtitle:
      "Inspect how our technical team prioritizes crawlability, Core Web Vitals, and structured data before scaling content.",
    windowUrl: "wranker.com/technical-pipeline",
    tabs: ["Crawl & Index", "Core Web Vitals", "Schema & Canonical"],
    actionLabel: "Run Verification",
    doneLabel: "Checks Verified",
    rowsByTab: [
      [
        {
          label: "XML Sitemap & Robots.txt Directives",
          beforeStatus: "Auditing",
          afterStatus: "Clean",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Redirect Chains & Broken 4xx URLs",
          beforeStatus: "Flagged",
          afterStatus: "Resolved",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Orphan Pages & Crawl Depth",
          beforeStatus: "Queued",
          afterStatus: "Linked",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Largest Contentful Paint (LCP) Assets",
          beforeStatus: "Auditing",
          afterStatus: "Optimized",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Interaction to Next Paint (INP) Scripts",
          beforeStatus: "Flagged",
          afterStatus: "Deferred",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Cumulative Layout Shift (CLS) Sizing",
          beforeStatus: "Queued",
          afterStatus: "Stable",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Canonical Tag Consistency",
          beforeStatus: "Auditing",
          afterStatus: "Aligned",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "JSON-LD Service & FAQ Schema",
          beforeStatus: "Queued",
          afterStatus: "Valid",
          beforeTone: "neutral",
          afterTone: "success",
        },
        {
          label: "Mobile Viewport & HTTPS Parity",
          beforeStatus: "Auditing",
          afterStatus: "Verified",
          beforeTone: "accent",
          afterTone: "success",
        },
      ],
    ],
    highlights: [
      "Log-file & crawl budget prioritization",
      "Core Web Vitals engineering without layout regressions",
      "Structured data validation for rich search appearance",
    ],
    ctaLabel: "Request Technical Audit",
    ctaHref: "#service-proposal-form",
  },
  "off-page": {
    eyebrow: "White-Hat Authority & Outreach",
    title: "Transparent Editorial Link Acquisition & Brand Mentions",
    subtitle:
      "Every backlink campaign follows strict domain-quality vetting, topical relevance checks, and natural anchor distribution.",
    windowUrl: "w3era.com/off-page-outreach",
    tabs: ["Prospect Vetting", "Editorial Outreach", "Live Monitoring"],
    actionLabel: "Verify Placements",
    doneLabel: "Quality Verified",
    rowsByTab: [
      [
        {
          label: "Topical Niche & Traffic Relevance",
          beforeStatus: "Screening",
          afterStatus: "Approved",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Spam Score & Link Neighborhood Check",
          beforeStatus: "Auditing",
          afterStatus: "Clean",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Competitor Backlink Gap Mapping",
          beforeStatus: "Queued",
          afterStatus: "Mapped",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Custom Editorial Pitch & Content Brief",
          beforeStatus: "Drafting",
          afterStatus: "Published",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Natural Anchor Text Ratio Balance",
          beforeStatus: "Reviewing",
          afterStatus: "Balanced",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Digital PR & Brand Citation Outreach",
          beforeStatus: "Queued",
          afterStatus: "Placed",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Google Indexation Confirmation",
          beforeStatus: "Checking",
          afterStatus: "Indexed",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Rel Attribute & Target URL Check",
          beforeStatus: "Auditing",
          afterStatus: "Verified",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Monthly Live Link Report Sync",
          beforeStatus: "Queued",
          afterStatus: "Delivered",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
    ],
    highlights: [
      "100% manual editorial outreach — zero PBNs or link farms",
      "Relevance-first publisher vetting & anchor governance",
      "Live link tracking and indexation verification",
    ],
    ctaLabel: "Build Domain Authority",
    ctaHref: "#service-proposal-form",
  },
  "on-page": {
    eyebrow: "Search Intent & Page Architecture",
    title: "Structured On-Page Optimization Built for Rankings & Conversions",
    subtitle:
      "We align keyword intent, heading hierarchy, internal link equity, and conversion copy on every high-priority landing page.",
    windowUrl: "w3era.com/on-page-suite",
    tabs: ["Intent & Meta", "Content & Headings", "Internal Links"],
    actionLabel: "Apply Checklist",
    doneLabel: "Page Optimized",
    rowsByTab: [
      [
        {
          label: "Primary & Secondary Intent Mapping",
          beforeStatus: "Mapping",
          afterStatus: "Aligned",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Title Tag & Meta Description CTR",
          beforeStatus: "Reviewing",
          afterStatus: "Refined",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Clean Slug & URL Hierarchy",
          beforeStatus: "Queued",
          afterStatus: "Verified",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Semantic H1-H3 Heading Structure",
          beforeStatus: "Auditing",
          afterStatus: "Structured",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Entity Coverage & E-E-A-T Depth",
          beforeStatus: "Expanding",
          afterStatus: "Complete",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Image Alt Attributes & Compression",
          beforeStatus: "Queued",
          afterStatus: "Optimized",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Contextual Hub-and-Spoke Links",
          beforeStatus: "Mapping",
          afterStatus: "Connected",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Cannibalization Conflict Resolution",
          beforeStatus: "Auditing",
          afterStatus: "Resolved",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Above-the-Fold CTA Placement",
          beforeStatus: "Queued",
          afterStatus: "Live",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
    ],
    highlights: [
      "Search-intent alignment across commercial and informational pages",
      "Clean H1-H3 semantic hierarchy and snippet-ready copy",
      "Internal link architecture that strengthens priority money pages",
    ],
    ctaLabel: "Optimize Your Pages",
    ctaHref: "#service-proposal-form",
  },
  local: {
    eyebrow: "Local Pack & Multi-Location Growth",
    title: "Capture High-Intent Nearby Searches & Map Pack Calls",
    subtitle:
      "Coordinate Google Business Profile signals, NAP citation consistency, and localized landing pages to win regional visibility.",
    windowUrl: "w3era.com/local-maps-workflow",
    tabs: ["GBP Signals", "NAP & Citations", "Local Pages"],
    actionLabel: "Sync Local Signals",
    doneLabel: "Signals Synced",
    rowsByTab: [
      [
        {
          label: "Primary & Secondary GBP Categories",
          beforeStatus: "Auditing",
          afterStatus: "Optimized",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Service Area, Hours & Media Updates",
          beforeStatus: "Pending",
          afterStatus: "Updated",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Review Velocity & Response Cadence",
          beforeStatus: "Queued",
          afterStatus: "Active",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Name, Address, Phone (NAP) Parity",
          beforeStatus: "Auditing",
          afterStatus: "Consistent",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Core & Industry Directory Listings",
          beforeStatus: "Syncing",
          afterStatus: "Verified",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Duplicate Listing Suppression",
          beforeStatus: "Queued",
          afterStatus: "Cleaned",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "City & Service-Location Landing Copy",
          beforeStatus: "Drafting",
          afterStatus: "Published",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "LocalBusiness JSON-LD Markup",
          beforeStatus: "Queued",
          afterStatus: "Valid",
          beforeTone: "neutral",
          afterTone: "success",
        },
        {
          label: "Call & Direction Click Tracking",
          beforeStatus: "Configuring",
          afterStatus: "Live",
          beforeTone: "accent",
          afterTone: "success",
        },
      ],
    ],
    highlights: [
      "Google Business Profile optimization for Map Pack visibility",
      "Consistent NAP citations across trusted regional directories",
      "Location-specific landing pages built to convert calls & visits",
    ],
    ctaLabel: "Grow Local Visibility",
    ctaHref: "#service-proposal-form",
  },
  ecommerce: {
    eyebrow: "E-Commerce Search & Revenue Architecture",
    title: "Turn Category & Product Pages into High-Intent Organic Revenue",
    subtitle:
      "Solve faceted navigation bloat, enrich product structured data, and capture commercial buyer queries across your catalog.",
    windowUrl: "w3era.com/ecommerce-seo-pipeline",
    tabs: ["Catalog & Facets", "Product Schema", "Buyer Intent"],
    actionLabel: "Validate Storefront",
    doneLabel: "Storefront Ready",
    rowsByTab: [
      [
        {
          label: "Faceted Filter & Parameter Canonicals",
          beforeStatus: "Auditing",
          afterStatus: "Controlled",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Category & Collection Internal Linking",
          beforeStatus: "Mapping",
          afterStatus: "Structured",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Out-of-Stock & Discontinued Handling",
          beforeStatus: "Queued",
          afterStatus: "Clean",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Product, Offer & Review Rich Markup",
          beforeStatus: "Validating",
          afterStatus: "Eligible",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Merchant Feed & Availability Parity",
          beforeStatus: "Checking",
          afterStatus: "Synced",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "BreadcrumbList Hierarchy Markup",
          beforeStatus: "Queued",
          afterStatus: "Valid",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
      [
        {
          label: "Commercial Category Copy & Buying Guides",
          beforeStatus: "Drafting",
          afterStatus: "Published",
          beforeTone: "accent",
          afterTone: "success",
        },
        {
          label: "Unique Product Descriptions & Media Alt",
          beforeStatus: "Auditing",
          afterStatus: "Unique",
          beforeTone: "warning",
          afterTone: "success",
        },
        {
          label: "Checkout & Core Web Vitals Speed",
          beforeStatus: "Queued",
          afterStatus: "Fast",
          beforeTone: "neutral",
          afterTone: "success",
        },
      ],
    ],
    highlights: [
      "Clean crawl control for large catalogs & faceted filters",
      "Product & review structured data for rich shopping results",
      "Category-level commercial intent optimization",
    ],
    ctaLabel: "Scale Organic Revenue",
    ctaHref: "#service-proposal-form",
  },
};

const INITIAL_STORY_STATE: StoryState = {
  tab: 0,
  verified: false,
};

const POSTER_STORY_STATE: StoryState = {
  tab: 0,
  verified: true,
};

export default function ServiceStageStory({
  variant,
}: {
  variant: ServiceStoryVariant;
}) {
  const cfg = STORY_CONFIGS[variant];
  const [paused, setPaused] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  const script: Script<StoryState> = useMemo(
    () => async (a) => {
      await a.wait(900);
      await a.move("tab-1");
      await a.click();
      a.set({ tab: 1, verified: false });
      await a.wait(1700);

      await a.move("tab-2");
      await a.click();
      a.set({ tab: 2, verified: false });
      await a.wait(1700);

      await a.move("tab-0");
      await a.click();
      a.set({ tab: 0, verified: false });
      await a.wait(600);

      await a.move("btn-verify-story");
      await a.click();
      a.set({ tab: 0, verified: true });
      await a.wait(2800);

      a.set(INITIAL_STORY_STATE);
      await a.wait(700);
    },
    []
  );

  return (
    <section
      className="bg-[#F1F8FC]/70 py-14 sm:py-16 border-y border-slate-200/80"
      aria-label={cfg.title}
    >
      <div className="w3-svc-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Purposeful Story Narrative */}
        <div className="lg:col-span-5">
          <p className="w3-svc-eyebrow">{cfg.eyebrow}</p>
          <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight leading-snug">
            {cfg.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#535353] leading-relaxed">
            {cfg.subtitle}
          </p>

          <ul className="mt-5 space-y-2.5">
            {cfg.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm font-medium text-[#333333]"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#1090D0] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={cfg.ctaHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <span>{cfg.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/seo-tools/website-seo-analyzer/"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-300 bg-white hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] text-sm font-semibold transition-colors"
            >
              <span>Free SEO Analyzer</span>
            </Link>
          </div>
        </div>

        {/* Right: Lightweight StageShow Interactive Workflow */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#1090D0]/20 bg-white p-3 sm:p-4 shadow-[0_14px_40px_rgba(16,14,46,0.06)]">
            <div className="rounded-xl overflow-hidden bg-[#EEF6FB]">
              <Stage<StoryState>
                key={`${variant}-${replaySeed}`}
                width={640}
                height={340}
                compact={{ below: 640, width: 356, height: 310 }}
                initial={INITIAL_STORY_STATE}
                poster={POSTER_STORY_STATE}
                script={paused ? undefined : script}
                play="loop"
                accent="#1090D0"
                greys="cool"
                cursor={{ style: "arrow", at: { x: 420, y: 180 }, ripple: true }}
                tokens={{
                  "--ss-well": "#EEF6FB",
                  "--ss-surface": "#FFFFFF",
                  "--ss-canvas": "#F8FAFC",
                  "--ss-accent": "#1090D0",
                  "--ss-radius-window": "12px",
                }}
              >
                {(s, _rect, layout) => {
                  const isCompact = layout === "compact";
                  const rows = cfg.rowsByTab[s.tab] || cfg.rowsByTab[0];

                  return (
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        background: "#EEF6FB",
                        overflow: "hidden",
                        fontFamily:
                          "var(--font-geist-sans), system-ui, sans-serif",
                      }}
                    >
                      <Window
                        url={cfg.windowUrl}
                        urlShape="pill"
                        lights="color"
                        style={
                          isCompact
                            ? {
                                position: "absolute",
                                left: 10,
                                top: 10,
                                width: 336,
                                height: 290,
                                boxShadow: "var(--ss-shadow-hero)",
                              }
                            : {
                                position: "absolute",
                                left: 24,
                                top: 18,
                                width: 592,
                                height: 304,
                                boxShadow: "var(--ss-shadow-hero)",
                              }
                        }
                        body={{
                          style: {
                            background: "#FFFFFF",
                            padding: isCompact ? 12 : 16,
                          },
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 8,
                            flexWrap: "wrap",
                            marginBottom: 14,
                          }}
                        >
                          <Tabs
                            items={
                              isCompact
                                ? [cfg.tabs[0], cfg.tabs[1]]
                                : [cfg.tabs[0], cfg.tabs[1], cfg.tabs[2]]
                            }
                            value={s.tab > (isCompact ? 1 : 2) ? 0 : s.tab}
                            targets={["tab-0", "tab-1", "tab-2"]}
                          />
                          <Button
                            data-target="btn-verify-story"
                            variant={s.verified ? "secondary" : "primary"}
                            size="small"
                          >
                            {s.verified ? cfg.doneLabel : cfg.actionLabel}
                          </Button>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                          }}
                        >
                          {rows.map((row) => (
                            <div
                              key={row.label}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 10,
                                padding: isCompact ? "8px 10px" : "10px 12px",
                                borderRadius: 8,
                                border: "1px solid #E2E8F0",
                                background: "#F8FAFC",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: isCompact ? 12 : 13,
                                  fontWeight: 600,
                                  color: "#1E293B",
                                }}
                              >
                                {row.label}
                              </span>
                              <Badge
                                tone={
                                  s.verified ? row.afterTone : row.beforeTone
                                }
                              >
                                {s.verified ? row.afterStatus : row.beforeStatus}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </Window>
                    </div>
                  );
                }}
              </Stage>
            </div>

            <div className="mt-2.5 flex items-center justify-between px-1 text-xs text-[#7E8287]">
              <span>Interactive workflow preview</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] transition-colors"
                  aria-label={
                    paused ? "Play workflow preview" : "Pause workflow preview"
                  }
                >
                  {paused ? (
                    <Play className="w-3 h-3" aria-hidden="true" />
                  ) : (
                    <Pause className="w-3 h-3" aria-hidden="true" />
                  )}
                  <span>{paused ? "Play" : "Pause"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPaused(false);
                    setReplaySeed((s) => s + 1);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] transition-colors"
                  aria-label="Replay workflow preview"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
