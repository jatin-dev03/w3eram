"use client";

import React, { useMemo, useState } from "react";
import "./stageshow-kit/stageshow.css";
import {
  Stage,
  Window,
  Tabs,
  Count,
  Chart,
  Badge,
  Button,
  Row,
  type Script,
} from "./stageshow-kit";
import { Pause, Play, RotateCcw } from "lucide-react";

interface WrankerSceneState {
  tab: number; // 0 = Site Audit, 1 = AI Visibility, 2 = Keyword Insights
  siteHealth: number;
  criticalIssues: number;
  securityIssues: number;
  pagesCrawled: number;
  ranAudit: boolean;
  trend: number[];
}

const INITIAL_STATE: WrankerSceneState = {
  tab: 0,
  siteHealth: 74,
  criticalIssues: 12,
  securityIssues: 3,
  pagesCrawled: 1162,
  ranAudit: false,
  trend: [62, 66, 69, 71, 74],
};

const POSTER_STATE: WrankerSceneState = {
  tab: 0,
  siteHealth: 82,
  criticalIssues: 8,
  securityIssues: 2,
  pagesCrawled: 1248,
  ranAudit: true,
  trend: [66, 70, 74, 78, 82],
};

export default function WrankerStageDemo() {
  const [paused, setPaused] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  const script: Script<WrankerSceneState> = useMemo(
    () => async (a) => {
      // Beat 1: Rest on Site Audit baseline
      await a.wait(1100);

      // Beat 2: Switch to AI Visibility module (Google AI Overviews, ChatGPT, Gemini, Perplexity)
      await a.move("tab-ai");
      await a.click();
      a.set({ tab: 1 });
      await a.wait(2100);

      // Beat 3: Switch back to Site Audit and trigger a live crawl refresh
      await a.move("tab-audit");
      await a.click();
      a.set({ tab: 0 });
      await a.wait(650);

      await a.move("btn-recrawl");
      await a.click();
      a.set({
        siteHealth: 82,
        criticalIssues: 8,
        securityIssues: 2,
        pagesCrawled: 1248,
        ranAudit: true,
        trend: [66, 70, 74, 78, 82],
      });

      // Beat 4: Hold the payoff cleanly before smooth reset
      await a.wait(3200);

      // Reset cleanly at loop boundary
      a.set(INITIAL_STATE);
      await a.wait(700);
    },
    []
  );

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-[#1090D0]/20 bg-[#F1F8FC]/60 p-3 sm:p-4 shadow-[0_18px_48px_rgba(16,14,46,0.08)]">
        <div className="rounded-xl overflow-hidden bg-white">
          <Stage<WrankerSceneState>
            key={replaySeed}
            width={680}
            height={440}
            compact={{ below: 640, width: 358, height: 340 }}
            initial={INITIAL_STATE}
            poster={POSTER_STATE}
            script={paused ? undefined : script}
            play="loop"
            accent="#1090D0"
            greys="cool"
            cursor={{ style: "arrow", at: { x: 460, y: 260 }, ripple: true }}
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

              return (
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    background: "#EEF6FB",
                    overflow: "hidden",
                    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                  }}
                >
                  {/* Main WRanker Window — Corner Bleed on Desktop, Full Focus on Compact */}
                  <Window
                    url="app.wranker.com/site-audit"
                    urlShape="pill"
                    lights="color"
                    style={
                      isCompact
                        ? {
                            position: "absolute",
                            left: 14,
                            top: 14,
                            width: 348,
                            height: 336,
                            boxShadow: "var(--ss-shadow-hero)",
                          }
                        : {
                            position: "absolute",
                            left: 34,
                            top: 22,
                            width: 614,
                            height: 430,
                            boxShadow: "var(--ss-shadow-hero)",
                          }
                    }
                    body={{
                      style: {
                        background: "#FFFFFF",
                        padding: isCompact ? 12 : 18,
                      },
                    }}
                  >
                    {/* Header Row: Module Tabs + Crawler Action */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        flexWrap: "wrap",
                        marginBottom: 14,
                      }}
                    >
                      <Tabs
                        items={
                          isCompact
                            ? ["Site Audit", "AI SEO"]
                            : ["Site Audit", "AI Visibility", "Keyword Insights"]
                        }
                        value={s.tab > (isCompact ? 1 : 2) ? 0 : s.tab}
                        targets={["tab-audit", "tab-ai", "tab-kw"]}
                      />

                      <Button
                        data-target="btn-recrawl"
                        variant="primary"
                        size="small"
                      >
                        {s.ranAudit ? "Audit Updated" : "Run Crawl"}
                      </Button>
                    </div>

                    {/* Tab 0: Site Audit Summary */}
                    {s.tab === 0 && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 8,
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: "#1E293B" }}>
                              Site Audit Summary
                            </div>
                            <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>
                              Technical health, crawl coverage &amp; issue movement
                            </div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            {!isCompact && (
                              <Badge tone="accent">Wranker crawler + GSC</Badge>
                            )}
                            {s.ranAudit && <Badge tone="success">Score +8 pts</Badge>}
                          </div>
                        </div>

                        {/* KPI Strip */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: isCompact ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                            gap: 8,
                          }}
                        >
                          <div
                            style={{
                              border: "1px solid #E2E8F0",
                              borderRadius: 8,
                              padding: "10px 12px",
                              background: "#F8FAFC",
                            }}
                          >
                            <div style={{ fontSize: 11, color: "#64748B" }}>Site health</div>
                            <div
                              style={{
                                fontSize: 22,
                                fontWeight: 800,
                                color: "#1090D0",
                                marginTop: 2,
                              }}
                            >
                              <Count value={s.siteHealth} />
                            </div>
                          </div>

                          <div
                            style={{
                              border: "1px solid #E2E8F0",
                              borderRadius: 8,
                              padding: "10px 12px",
                              background: "#F8FAFC",
                            }}
                          >
                            <div style={{ fontSize: 11, color: "#64748B" }}>Critical issues</div>
                            <div
                              style={{
                                fontSize: 22,
                                fontWeight: 800,
                                color: "#EF1649",
                                marginTop: 2,
                              }}
                            >
                              <Count value={s.criticalIssues} />
                            </div>
                          </div>

                          {!isCompact && (
                            <>
                              <div
                                style={{
                                  border: "1px solid #E2E8F0",
                                  borderRadius: 8,
                                  padding: "10px 12px",
                                  background: "#F8FAFC",
                                }}
                              >
                                <div style={{ fontSize: 11, color: "#64748B" }}>Security issues</div>
                                <div
                                  style={{
                                    fontSize: 22,
                                    fontWeight: 800,
                                    color: "#059669",
                                    marginTop: 2,
                                  }}
                                >
                                  <Count value={s.securityIssues} />
                                </div>
                              </div>

                              <div
                                style={{
                                  border: "1px solid #E2E8F0",
                                  borderRadius: 8,
                                  padding: "10px 12px",
                                  background: "#F8FAFC",
                                }}
                              >
                                <div style={{ fontSize: 11, color: "#64748B" }}>Pages crawled</div>
                                <div
                                  style={{
                                    fontSize: 22,
                                    fontWeight: 800,
                                    color: "#1090D0",
                                    marginTop: 2,
                                  }}
                                >
                                  <Count value={s.pagesCrawled} />
                                </div>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Audit Trend + Breakdown */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: isCompact ? "1fr" : "1.35fr 1fr",
                            gap: 10,
                          }}
                        >
                          <div
                            style={{
                              border: "1px solid #E2E8F0",
                              borderRadius: 10,
                              padding: 12,
                              background: "#FFFFFF",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: 6,
                              }}
                            >
                              <span style={{ fontSize: 12, fontWeight: 700, color: "#1E293B" }}>
                                Audit Trend (Last 5 Crawls)
                              </span>
                              <span style={{ fontSize: 11, color: "#64748B" }}>SEO Score</span>
                            </div>
                            <Chart
                              data={s.trend}
                              width={isCompact ? 290 : 320}
                              height={isCompact ? 80 : 115}
                              show
                            />
                          </div>

                          {!isCompact && (
                            <div
                              style={{
                                border: "1px solid #E2E8F0",
                                borderRadius: 10,
                                padding: 12,
                                background: "#FFFFFF",
                              }}
                            >
                              <div
                                style={{
                                  fontSize: 12,
                                  fontWeight: 700,
                                  color: "#1E293B",
                                  marginBottom: 8,
                                }}
                              >
                                Issue Severity Breakdown
                              </div>
                              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                <Row
                                  pad={8}
                                  title="Critical"
                                  meta={s.ranAudit ? "8 · 10%" : "12 · 15%"}
                                />
                                <Row pad={8} title="Warning" meta="21 · 26%" />
                                <Row pad={8} title="Info" meta="34 · 42%" />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Tab 1: AI Visibility (AEO / GEO) */}
                    {s.tab === 1 && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: "#1E293B" }}>
                              AI Visibility Tracking (AEO &amp; GEO)
                            </div>
                            <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>
                              Monitor brand citations across leading AI answer engines
                            </div>
                          </div>
                          <Badge tone="accent">Live AI Search</Badge>
                        </div>

                        <div
                          style={{
                            border: "1px solid #E2E8F0",
                            borderRadius: 10,
                            padding: 8,
                            background: "#FFFFFF",
                          }}
                        >
                          <Row
                            title="Google AI Overviews"
                            subtitle="Primary commercial query citations"
                            meta={<Badge tone="success">Tracked</Badge>}
                          />
                          <Row
                            title="ChatGPT &amp; SearchGPT"
                            subtitle="Brand mention & source attribution"
                            meta={<Badge tone="accent">Active</Badge>}
                          />
                          <Row
                            title="Google Gemini &amp; Perplexity"
                            subtitle="Competitor share-of-voice monitoring"
                            meta={<Badge tone="accent">Active</Badge>}
                          />
                        </div>
                      </div>
                    )}

                    {/* Tab 2: Keyword Insights */}
                    {s.tab === 2 && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: "#1E293B" }}>
                              Keyword Insights &amp; Organic Visibility
                            </div>
                            <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>
                              Real-time ranking movement synced with GSC
                            </div>
                          </div>
                          <Badge tone="accent">100M+ Positions</Badge>
                        </div>
                        <div
                          style={{
                            border: "1px solid #E2E8F0",
                            borderRadius: 10,
                            padding: 8,
                            background: "#FFFFFF",
                          }}
                        >
                          <Row title="Technical SEO audit" subtitle="Commercial intent · GSC linked" meta="#2 ↑ 3" />
                          <Row title="Search engine marketing agency" subtitle="High-intent B2B query" meta="#4 ↑ 2" />
                          <Row title="Local SEO services" subtitle="Map pack &amp; organic overlap" meta="#1" />
                        </div>
                      </div>
                    )}
                  </Window>

                  {/* Clean single-window focus: status footer inside stage gutter */}
                </div>
              );
            }}
          </Stage>
        </div>

        {/* Accessible Playback Controls */}
        <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-3 text-xs text-[#535353]">
          <span>Interactive WRanker workspace preview — Site Audit, GSC + GA4 &amp; AI Visibility</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold text-[#333333] hover:border-[#1090D0] hover:text-[#1090D0] cursor-pointer transition-colors"
            >
              {paused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play Demo</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setPaused(false);
                setReplaySeed((n) => n + 1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold text-[#333333] hover:border-[#1090D0] hover:text-[#1090D0] cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
