"use client";

import Link from "next/link";
import Image from "next/image";
import { type ReactNode, useState } from "react";
import { htmlContent } from "@/util/html";
import {
  BarChart3,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  Lightbulb,
  Link2,
  SearchCheck,
  Settings,
} from "lucide-react";
import { GoArrowUpRight } from "react-icons/go";

type ApproachPoint = {
  heading: string;
  items: string[];
};

type ApproachItem = {
  tab: string;
  title: string;
  icon: typeof Lightbulb;
  iconImageSrc?: string | null;
  iconImageAlt?: string | null;
  description: string;
  points: ApproachPoint[];
};

type ApiCard = {
  service_name?: string;
  title?: string;
  description?: string;
  icon?: string | null;
  icon_alt?: string | null;
};

type AiDrivenSeoApproachData = {
  title?: string;
  subtitle?: string;
  card?: ApiCard[];
};

const approaches: ApproachItem[] = [
  {
    tab: "Strategic Consultation and Planning",
    title: "Strategy",
    icon: Lightbulb,
    description:
      "W3era's SEO consulting and planning start with a deep understanding of your business. We must know your goals, challenges, and opportunities. We use AI tools and deep industry insights. We design strategies that align closely with your goals.",
    points: [
      {
        heading: "Comprehensive Business Analysis:",
        items: [
          "Assess your current online presence, target audience, and competitors.",
          "Use AI to uncover gaps in your strategy and predict growth opportunities.",
        ],
      },
      {
        heading: "Custom Strategy Development:",
        items: [
          "Develop detailed roadmaps outlining each step to achieve higher rankings and ROI.",
          "Focus on both short-term wins and long-term growth to ensure sustainable results.",
        ],
      },
      {
        heading: "Collaborative Planning:",
        items: [
          "Work closely with your team to align strategies with your specific needs.",
          "Maintain flexibility to adapt to evolving market trends and business requirements.",
        ],
      },
    ],
  },
  {
    tab: "Content Innovation",
    title: "Content",
    icon: FileText,
    description:
      "Build useful, search-ready content that answers customer intent, supports conversions, and strengthens topical authority across every important stage of the buyer journey.",
    points: [
      {
        heading: "Intent-Focused Content:",
        items: [
          "Map content to high-value keywords, customer questions, and search behavior.",
          "Refresh existing pages with clearer structure, stronger relevance, and better internal links.",
        ],
      },
      {
        heading: "Scalable Publishing:",
        items: [
          "Create topic clusters that support consistent organic growth.",
          "Use performance data to improve content plans over time.",
        ],
      },
    ],
  },
  {
    tab: "Technical SEO Excellence",
    title: "Technical",
    icon: Settings,
    description:
      "Improve crawlability, indexation, site speed, and page experience with technical SEO improvements that make your website easier for search engines and users to understand.",
    points: [
      {
        heading: "Website Health Checks:",
        items: [
          "Identify crawl errors, duplicate pages, broken links, and indexation issues.",
          "Improve schema, metadata, page structure, and technical foundations.",
        ],
      },
      {
        heading: "Performance Optimization:",
        items: [
          "Prioritize fixes that improve usability, speed, and organic visibility.",
          "Create clear technical roadmaps for developers and marketing teams.",
        ],
      },
    ],
  },
  {
    tab: "Advanced Analytics",
    title: "Analytics",
    icon: BarChart3,
    description:
      "Connect SEO activity with measurable business outcomes through analytics, reporting, ranking insights, traffic quality tracking, and conversion-focused performance reviews.",
    points: [
      {
        heading: "Performance Measurement:",
        items: [
          "Track rankings, traffic, conversions, engagement, and growth trends.",
          "Turn complex SEO data into clear decisions and next steps.",
        ],
      },
      {
        heading: "Actionable Reporting:",
        items: [
          "Share transparent reports that show progress and opportunities.",
          "Use insights to refine strategy, content, and technical priorities.",
        ],
      },
    ],
  },
  {
    tab: "Enhanced Keyword Strategy",
    title: "Keywords",
    icon: SearchCheck,
    description:
      "Find the search terms that matter most to your customers and build keyword strategies around relevance, competition, conversion potential, and long-term organic growth.",
    points: [
      {
        heading: "Keyword Opportunity Mapping:",
        items: [
          "Research primary, long-tail, local, and intent-based keyword opportunities.",
          "Group keywords around pages, topics, and customer journey stages.",
        ],
      },
      {
        heading: "Ranking Strategy:",
        items: [
          "Prioritize keywords by impact, difficulty, and business value.",
          "Align page optimization with realistic ranking opportunities.",
        ],
      },
    ],
  },
  {
    tab: "Ethical Link-Building",
    title: "Links",
    icon: Link2,
    description:
      "Strengthen authority with ethical link-building, brand mentions, digital PR opportunities, and quality-focused outreach that supports lasting SEO performance.",
    points: [
      {
        heading: "Authority Growth:",
        items: [
          "Identify relevant link opportunities from trustworthy websites.",
          "Build links through content value, outreach, and relationship-led campaigns.",
        ],
      },
      {
        heading: "Quality Control:",
        items: [
          "Avoid risky link tactics and focus on sustainable authority signals.",
          "Monitor backlink health and competitor authority trends.",
        ],
      },
    ],
  },
];

const fallbackIcons = [Lightbulb, FileText, Settings, BarChart3, SearchCheck, Link2];

const mapApiCardsToApproaches = (cards: ApiCard[] = []): ApproachItem[] =>
  cards.map((card, index) => ({
    tab: card.service_name || card.title || `Item ${index + 1}`,
    title: card.title || card.service_name || `Item ${index + 1}`,
    icon: fallbackIcons[index % fallbackIcons.length],
    iconImageSrc: card.icon,
    iconImageAlt: card.icon_alt || card.service_name || card.title || `Item ${index + 1}`,
    description: card.description || "",
    points: [],
  }));

const renderContentWithActivityHeading = (content: string, keyPrefix: string): ReactNode[] => {
  const parts: ReactNode[] = [];
  const headingRegex = /<p>\s*<strong>\s*Key activities:\s*<\/strong>\s*<\/p>/i;
  const match = content.match(headingRegex);

  if (!match || match.index === undefined) {
    return [
      <div
        key={`${keyPrefix}-content`}
        dangerouslySetInnerHTML={htmlContent(content)}
      />,
    ];
  }

  const beforeHeading = content.slice(0, match.index);
  const afterHeading = content.slice(match.index + match[0].length);

  if (beforeHeading.trim()) {
    parts.push(
      <div
        key={`${keyPrefix}-before-heading`}
        dangerouslySetInnerHTML={htmlContent(beforeHeading)}
      />
    );
  }

  parts.push(
    <h3
      key={`${keyPrefix}-activity-heading`}
      className="mt-3 text-[16px] font-bold leading-tight text-homeblack"
    >
      Key activities:
    </h3>
  );

  if (afterHeading.trim()) {
    parts.push(
      <div
        key={`${keyPrefix}-after-heading`}
        dangerouslySetInnerHTML={htmlContent(afterHeading)}
      />
    );
  }

  return parts;
};

const renderDescriptionWithStyledLists = (rawDescription: string): ReactNode[] => {
  const description = rawDescription
    .replace(/<p>\s*(?:&nbsp;|\u00a0)\s*<\/p>/gi, "")
    .replace(/<p>\s*(?:&bull;|•)\s*([\s\S]*?)<\/p>/gi, (_match, content) => {
      const items = content
        .split(/<br\s*\/?>/gi)
        .map((item: string) => item.replace(/^\s*(?:&bull;|•)\s*/, "").trim())
        .filter(Boolean);

      return items.length
        ? `<ul>${items.map((item: string) => `<li>${item}</li>`).join("")}</ul>`
        : "";
    });
  const parts: ReactNode[] = [];
  const listRegex = /<ul[^>]*>([\s\S]*?)<\/ul>/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = listRegex.exec(description)) !== null) {
    const beforeList = description.slice(lastIndex, match.index);
    const listContent = match[1];

    if (beforeList.trim()) {
      parts.push(...renderContentWithActivityHeading(beforeList, `content-${parts.length}`));
    }

    const items = Array.from(listContent.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi));

    if (items.length > 0) {
      parts.push(
        <ul key={`list-${parts.length}`} className="styled-activities-list mt-3 space-y-3">
          {items.map((item, index) => (
            <li
              key={`${item[1]}-${index}`}
              className="activity-check-row flex items-start gap-3 text-[14px] leading-5 text-[#535353]"
            >
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-[#21BDF2] bg-[#EAF9FF] text-pinkdarker">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span dangerouslySetInnerHTML={htmlContent(item[1])} />
            </li>
          ))}
        </ul>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  const afterLists = description.slice(lastIndex);

  if (afterLists.trim()) {
    parts.push(...renderContentWithActivityHeading(afterLists, `content-${parts.length}`));
  }

  return parts.length
    ? parts
    : [
      <div
        key="content"
        dangerouslySetInnerHTML={htmlContent(description)}
      />,
    ];
};

export default function AiDrivenSeoApproach({ data }: { data?: AiDrivenSeoApproachData }) {
  const resolvedApproaches = data?.card?.length
    ? mapApiCardsToApproaches(data.card)
    : approaches;
  const resolvedTitle = data?.title || "W3era's AI-Driven SEO Approach";
  const resolvedSubtitle =
    data?.subtitle ||
    "Choose W3era. We will transform your online presence. We will use our expertise, innovative strategies, and commitment to measurable results.";
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const active = resolvedApproaches[activeIndex] || resolvedApproaches[0];

  if (!active) {
    return null;
  }

  const ctaClasses =
    "text-pink text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300";
  return (
    <section className="w-full bg-white py-10">
      <div className="mx-auto w-full px-4 py-4 sm:px-5 min-[1286px]:w-[95%] min-[1286px]:py-6 2xl:w-[80%] ">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-[28px] font-bold leading-tight text-homeblack sm:text-[34px] lg:text-[40px]">
            {resolvedTitle}
          </h2>
          <div
            className="mt-3 text-[15px] leading-6 text-homegrey sm:text-[16px]"
            dangerouslySetInnerHTML={htmlContent(resolvedSubtitle)}
          />
        </div>

        <div className="relative z-30 mt-8 rounded-md bg-white p-2 shadow-[0_8px_28px_rgba(13,40,92,0.08)] lg:hidden wrap">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="flex min-h-[54px] w-full items-center justify-between gap-3 rounded-md bg-lightpink px-4 text-left text-[14px] font-semibold leading-tight text-pink"
            aria-expanded={isDropdownOpen}
          >
            <span className="block m-0 text-[14px]! font-semibold leading-tight ">{active.tab}</span>
            {isDropdownOpen ? (
              <ChevronUp className="h-5 w-5 shrink-0" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0" />
            )}
          </button>

          {isDropdownOpen && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 grid gap-2 rounded-md bg-white p-2 shadow-[0_14px_30px_rgba(13,40,92,0.14)]">
              {resolvedApproaches.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => {
                      setActiveIndex(index);
                      setIsDropdownOpen(false);
                    }}
                    className={`min-h-[48px] rounded-md px-4 text-left text-[13px] font-semibold leading-tight transition ${isActive
                      ? "bg-lightpink text-pink"
                      : "text-blue hover:bg-lightblue"
                      }`}
                  >
                    <span className="block m-0 text-[11px]! font-semibold leading-tight">{item.tab}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-8 hidden rounded-md bg-white p-2 shadow-[0_8px_28px_rgba(13,40,92,0.08)] lg:block">
          <div className="flex min-w-max gap-2">
            {resolvedApproaches.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`min-h-[56px] w-[145px] shrink-0 rounded-md px-3 text-left text-[12px] font-semibold leading-tight transition sm:w-[160px] sm:text-[13px] lg:flex-1 ${isActive
                    ? "bg-lightpink text-pink"
                    : "text-blue hover:bg-lightblue"
                    }`}
                >
                  <span className="block m-0 text-[18px]! font-semibold leading-tight sm:text-[12px]!">
                    {item.tab}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid gap-7 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
          <div className="relative aspect-750/539 w-full overflow-hidden rounded-md bg-lightblue">
            <Image
              src={active.iconImageSrc || "/staticServicepage/Aivisibility.webp"}
              alt={active.iconImageAlt || "AI driven SEO approach"}
              fill
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="object-contain"
            />
          </div>


          <div className="ai-driven-approach-copy text-[15px] leading-6 text-homegrey sm:text-[16px]">
            <h3 className="mb-4 text-[22px] font-bold leading-tight text-homeblack sm:text-[24px] lg:text-[28px]">
              {active.title}
            </h3>
            {renderDescriptionWithStyledLists(active.description)}

            {active.points.length > 0 && (
              <div className="mt-3 space-y-4">
                {active.points.map((group) => (
                  <div key={group.heading}>
                    <h3 className="text-[16px] font-bold text-homeblack">
                      {group.heading}
                    </h3>
                    <ul className="styled-activities-list mt-3 space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="activity-check-row flex items-start gap-3 text-[14px] leading-5 text-[#535353]">
                          <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-[#21BDF2] bg-[#EAF9FF] text-pinkdarker">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}


          </div>

        </div>


        <div className="text-center w-full mt-6 flex items-center justify-center text-center">
          <Link href={"/get-a-free-quote/"} target="_blank" rel="noopener noreferrer" className={`${ctaClasses} max-w-md text-center`}>
            <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
              <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pink" />
            </span>
            <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
              {'Get Your Free SEO Strategy Consultation'}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
