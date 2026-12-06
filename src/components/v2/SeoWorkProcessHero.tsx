"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ClipboardCheck,
  BarChart3,
  FileText,
  Settings,
  Globe,
  TrendingUp,
  MessageSquareMore,
  SearchCheck,
  Search,
} from "lucide-react";

export interface ProcessNodeItem {
  id: string;
  step: number;
  label: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  accent: "blue" | "pink";
}

const PROCESS_NODES: ProcessNodeItem[] = [
  {
    id: "technical-audit",
    step: 1,
    label: "Technical Audit",
    shortDesc: "Crawlability, Core Web Vitals & indexation",
    icon: ClipboardCheck,
    accent: "blue",
  },
  {
    id: "competitive-insights",
    step: 2,
    label: "Competitive Insights",
    shortDesc: "SERP gap & market share analysis",
    icon: BarChart3,
    accent: "blue",
  },
  {
    id: "content-strategy",
    step: 3,
    label: "Content Strategy",
    shortDesc: "Search-intent topic & funnel mapping",
    icon: FileText,
    accent: "blue",
  },
  {
    id: "on-page-optimization",
    step: 4,
    label: "On-Page Optimization",
    shortDesc: "Metadata, schema & internal linking",
    icon: Settings,
    accent: "blue",
  },
  {
    id: "off-page-optimization",
    step: 5,
    label: "Off-Page Optimization",
    shortDesc: "Digital PR & high-authority backlinks",
    icon: Globe,
    accent: "blue",
  },
  {
    id: "reporting-analytics",
    step: 6,
    label: "Reporting & Analytics",
    shortDesc: "Live pipeline & ROI attribution",
    icon: TrendingUp,
    accent: "blue",
  },
  {
    id: "ongoing-consulting",
    step: 7,
    label: "Ongoing Consulting",
    shortDesc: "Dedicated strategist & sprint reviews",
    icon: MessageSquareMore,
    accent: "blue",
  },
  {
    id: "better-search-results",
    step: 8,
    label: "Better Search Results",
    shortDesc: "Sustained rankings & qualified revenue",
    icon: SearchCheck,
    accent: "pink",
  },
];

// Coordinates in a 920 x 400 viewBox for the desktop diagram
// Center circle sits at (430, 200)
const DESKTOP_POSITIONS: Record<
  string,
  {
    nodeX: number;
    nodeY: number;
    dotX: number;
    dotY: number;
    labelSide: "left" | "top" | "bottom" | "right";
  }
> = {
  "technical-audit": {
    nodeX: 300,
    nodeY: 46,
    dotX: 344,
    dotY: 96,
    labelSide: "left",
  },
  "competitive-insights": {
    nodeX: 214,
    nodeY: 112,
    dotX: 294,
    dotY: 138,
    labelSide: "left",
  },
  "content-strategy": {
    nodeX: 184,
    nodeY: 200,
    dotX: 274,
    dotY: 200,
    labelSide: "left",
  },
  "on-page-optimization": {
    nodeX: 214,
    nodeY: 288,
    dotX: 294,
    dotY: 262,
    labelSide: "left",
  },
  "off-page-optimization": {
    nodeX: 300,
    nodeY: 354,
    dotX: 344,
    dotY: 304,
    labelSide: "left",
  },
  "reporting-analytics": {
    nodeX: 605,
    nodeY: 118,
    dotX: 605,
    dotY: 200,
    labelSide: "top",
  },
  "ongoing-consulting": {
    nodeX: 700,
    nodeY: 282,
    dotX: 700,
    dotY: 200,
    labelSide: "bottom",
  },
  "better-search-results": {
    nodeX: 830,
    nodeY: 200,
    dotX: 785,
    dotY: 200,
    labelSide: "top",
  },
};

const CYCLE_DURATION_MS = 9200;

export default function SeoWorkProcessHero() {
  const prefersReducedMotion = useReducedMotion();
  // phase:
  // -1 = initial / center fade in
  // 0..7 = active node index (1..8)
  // 8 = completion hold highlighting "Better Search Results"
  const [activeStep, setActiveStep] = useState<number>(
    prefersReducedMotion ? 7 : 0,
  );
  const [cycleKey, setCycleKey] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setActiveStep(7);
      return;
    }

    let timeouts: ReturnType<typeof setTimeout>[] = [];

    const runSequence = () => {
      timeouts.forEach(clearTimeout);
      timeouts = [];

      // Step 0..7 sequential highlight (~750ms each starting after 1.1s intro)
      for (let i = 0; i < PROCESS_NODES.length; i++) {
        const t = setTimeout(
          () => {
            setActiveStep(i);
          },
          1100 + i * 760,
        );
        timeouts.push(t);
      }

      // Hold final "Better Search Results" highlight until cycle resets
      const resetTimer = setTimeout(() => {
        setCycleKey((k) => k + 1);
        setActiveStep(-1);
        runSequence();
      }, CYCLE_DURATION_MS);
      timeouts.push(resetTimer);
    };

    setActiveStep(-1);
    runSequence();

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [prefersReducedMotion]);

  const isComplete = activeStep === 7;

  return (
    <div className="w-full max-w-5xl mx-auto lg:mx-0 lg:ml-auto mt-6 lg:mt-0">
      {/* Desktop & Tablet Circular/Connected Diagram */}
      <div className="hidden md:block relative w-full select-none">
        <div className="relative w-full aspect-[920/400] max-h-[480px] mx-auto">
          {/* Inline SVG Paths & Travelling Pulse */}
          <svg
            viewBox="0 0 920 400"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="w3-arc-grad"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1090D0" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#151337" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#1090D0" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient
                id="w3-branch-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#151337" stopOpacity="0.85" />
                <stop offset="70%" stopColor="#1090D0" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#EF1649" stopOpacity="0.95" />
              </linearGradient>
              <filter
                id="w3-soft-glow"
                x="-40%"
                y="-40%"
                width="180%"
                height="180%"
              >
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Left Curved Arc Path connecting nodes 1..5 */}
            <motion.path
              key={`arc-${cycleKey}`}
              d="M 344 96 A 156 156 0 0 0 344 304"
              fill="none"
              stroke="url(#w3-arc-grad)"
              strokeWidth="2.25"
              strokeLinecap="round"
              initial={
                prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }
              }
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.35, ease: "easeInOut" }}
            />

            {/* Right Horizontal Branch Path from center to Better Search Results */}
            <motion.path
              key={`branch-${cycleKey}`}
              d="M 522 200 L 792 200"
              fill="none"
              stroke="url(#w3-branch-grad)"
              strokeWidth="2.25"
              strokeLinecap="round"
              initial={
                prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }
              }
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.85, ease: "easeInOut" }}
            />

            {/* Short stem lines from each junction dot to its node */}
            {PROCESS_NODES.map((node, idx) => {
              const pos = DESKTOP_POSITIONS[node.id];
              const isNodeVisible = prefersReducedMotion || activeStep >= idx;
              return (
                <motion.line
                  key={`stem-${node.id}`}
                  x1={pos.dotX}
                  y1={pos.dotY}
                  x2={pos.nodeX}
                  y2={pos.nodeY}
                  stroke={node.accent === "pink" ? "#EF1649" : "#1090D0"}
                  strokeWidth="1.75"
                  strokeDasharray="3 3"
                  initial={{ opacity: 0.55 }}
                  animate={{ opacity: isNodeVisible ? 0.85 : 0.55 }}
                  transition={{ duration: 0.35 }}
                />
              );
            })}

            {/* Junction dots on the arc and horizontal branch */}
            {PROCESS_NODES.map((node, idx) => {
              const pos = DESKTOP_POSITIONS[node.id];
              const isActive = activeStep === idx;
              const isReached = prefersReducedMotion || activeStep >= idx;
              return (
                <g key={`dot-${node.id}`}>
                  <circle
                    cx={pos.dotX}
                    cy={pos.dotY}
                    r={isActive ? 7.5 : 5.5}
                    fill="#FFFFFF"
                    stroke={
                      isActive
                        ? node.accent === "pink"
                          ? "#EF1649"
                          : "#1090D0"
                        : isReached
                          ? "#151337"
                          : "#64748B"
                    }
                    strokeWidth="2"
                  />
                  <circle
                    cx={pos.dotX}
                    cy={pos.dotY}
                    r={isActive ? 3.5 : 2.5}
                    fill={
                      isActive
                        ? node.accent === "pink"
                          ? "#EF1649"
                          : "#1090D0"
                        : isReached
                          ? "#151337"
                          : "#64748B"
                    }
                  />
                </g>
              );
            })}

            {/* Subtle Light Pulse travelling along Left Arc */}
            {!prefersReducedMotion && (
              <motion.circle
                key={`pulse-arc-${cycleKey}`}
                r="4.5"
                fill="#1090D0"
                filter="url(#w3-soft-glow)"
                initial={{ opacity: 0 }}
                animate={{
                  cx: [344, 294, 274, 294, 344],
                  cy: [96, 138, 200, 262, 304],
                  opacity: [0, 1, 1, 1, 0],
                }}
                transition={{
                  duration: 3.1,
                  delay: 1.1,
                  ease: "easeInOut",
                }}
              />
            )}

            {/* Subtle Light Pulse travelling along Right Branch */}
            {!prefersReducedMotion && (
              <motion.circle
                key={`pulse-branch-${cycleKey}`}
                cy="200"
                r="4.5"
                fill="#EF1649"
                filter="url(#w3-soft-glow)"
                initial={{ cx: 522, opacity: 0 }}
                animate={{
                  cx: [522, 605, 700, 785],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2.3,
                  delay: 4.9,
                  ease: "easeInOut",
                }}
              />
            )}
          </svg>

          {/* Central SEO Circle: "Our SEO Work Process" */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.9 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            style={{
              left: `${(430 / 920) * 100}%`,
              top: `${(200 / 400) * 100}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <div className="relative w-40 h-40 lg:w-48 lg:h-48 rounded-full bg-white border border-slate-200/90 shadow-[0_14px_38px_rgba(21,19,55,0.12)] flex flex-col items-center justify-center text-center px-4">
              {/* Subtle outer ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full border border-[#1090D0]/20 pointer-events-none"
              />
              <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-[#F1F8FC] border border-[#1090D0]/20 flex items-center justify-center mb-2">
                <Search
                  className="w-5 h-5 text-[#151337]"
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs lg:text-[13px] font-extrabold tracking-wider uppercase text-[#EF1649] leading-tight">
                Our SEO
              </p>
              <p className="text-sm lg:text-[15px] font-extrabold tracking-tight uppercase text-[#151337] leading-tight mt-0.5">
                Work Process
              </p>
            </div>
          </motion.div>

          {/* 8 Process Nodes */}
          {PROCESS_NODES.map((node, idx) => {
            const pos = DESKTOP_POSITIONS[node.id];
            const Icon = node.icon;
            const isCompleted = prefersReducedMotion || activeStep > idx;
            const isActive =
              activeStep === idx ||
              (node.id === "better-search-results" && isComplete);
            const isPink = node.accent === "pink";
            const targetOpacity = isActive ? 1 : isCompleted ? 0.9 : 0.75;

            const labelPositionClasses =
              pos.labelSide === "left"
                ? "right-full mr-3 top-1/2 -translate-y-1/2 text-right w-36 lg:w-40"
                : pos.labelSide === "top"
                  ? "bottom-full mb-2.5 left-1/2 -translate-x-1/2 text-center w-36"
                  : "top-full mt-2.5 left-1/2 -translate-x-1/2 text-center w-36";

            return (
              <motion.div
                key={node.id}
                style={{
                  left: `${(pos.nodeX / 920) * 100}%`,
                  top: `${(pos.nodeY / 400) * 100}%`,
                }}
                initial={{ opacity: 0.75, scale: 1 }}
                animate={{
                  opacity: targetOpacity,
                  scale: isActive ? 1.09 : 1,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <div className="relative flex items-center justify-center">
                  {/* Outer active glow ring */}
                  {isActive && !prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{
                        opacity: [0.65, 0.25, 0.65],
                        scale: [1, 1.16, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`absolute -inset-1.5 rounded-full pointer-events-none ${
                        isPink ? "bg-[#EF1649]/25" : "bg-[#1090D0]/25"
                      }`}
                    />
                  )}

                  {/* Circular Node Card */}
                  <div
                    className={`relative w-12 h-12 lg:w-14 lg:h-14 rounded-full p-1 transition-all duration-300 ${
                      isActive
                        ? isPink
                          ? "bg-[#EF1649] shadow-[0_8px_24px_rgba(239,22,73,0.32)]"
                          : "bg-[#1090D0] shadow-[0_8px_24px_rgba(16,144,208,0.28)]"
                        : isPink
                          ? "bg-[#FCE7EE] border border-[#EF1649]/45 shadow-sm"
                          : "bg-[#E6F4FB] border border-[#1090D0]/30 shadow-sm"
                    }`}
                  >
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                      <motion.div
                        animate={{
                          scale: isActive ? 1.06 : 1,
                          opacity: targetOpacity,
                        }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                      >
                        <Icon
                          aria-hidden={true}
                          className={`w-5 h-5 lg:w-6 lg:h-6 transition-colors duration-300 ${
                            isActive
                              ? isPink
                                ? "text-[#EF1649]"
                                : "text-[#1090D0]"
                              : "text-[#151337]"
                          }`}
                        />
                      </motion.div>
                    </div>
                  </div>

                  {/* Node Label */}
                  <div
                    className={`absolute pointer-events-none transition-colors duration-300 ${labelPositionClasses}`}
                  >
                    <span
                      className={`block text-xs lg:text-[13px] font-bold leading-snug uppercase tracking-wide ${
                        isActive
                          ? isPink
                            ? "text-[#EF1649]"
                            : "text-[#1090D0]"
                          : "text-[#151337]"
                      }`}
                    >
                      {node.label}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Small Screen Vertical Process Timeline */}
      <div className="md:hidden mt-6">
        <div className="flex items-center justify-center mb-5">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
            <Search className="w-4 h-4 text-[#EF1649]" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-wide text-[#151337]">
              Our SEO Work Process
            </span>
          </div>
        </div>

        <ol className="relative border-l-2 border-[#1090D0]/25 ml-5 space-y-3.5 text-left">
          {PROCESS_NODES.map((node, idx) => {
            const Icon = node.icon;
            const isActive =
              activeStep === idx ||
              (node.id === "better-search-results" && isComplete);
            const isPink = node.accent === "pink";

            return (
              <motion.li
                key={`mobile-${node.id}`}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -8 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="pl-6 relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[9px] top-3.5 w-4 h-4 rounded-full border-2 border-white transition-colors ${
                    isActive
                      ? isPink
                        ? "bg-[#EF1649]"
                        : "bg-[#1090D0]"
                      : "bg-[#151337]/30"
                  }`}
                />
                <div
                  className={`flex items-center gap-3 p-3 rounded-xl border bg-white transition-all ${
                    isActive
                      ? isPink
                        ? "border-[#EF1649]/50 shadow-sm"
                        : "border-[#1090D0]/50 shadow-sm"
                      : "border-slate-200/80"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      isPink
                        ? "bg-[#FEF1F4] text-[#EF1649]"
                        : "bg-[#F1F8FC] text-[#1090D0]"
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden={true} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#151337]">
                      {node.step}. {node.label}
                    </p>
                    <p className="text-xs text-[#535353] truncate">
                      {node.shortDesc}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
