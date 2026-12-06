"use client";

import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { useState } from "react";
import { htmlContent } from "@/util/html";
import {
  FileImage,
  Gauge,
  Link2,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type EssentialTool = {
  title: string;
  icon: LucideIcon;
  iconImageSrc?: string | null;
  iconImageAlt?: string | null;
  heading: string;
  description: string;
};

export type EssentialToolsApiCard = {
  id?: number;
  service_name?: string;
  title?: string;
  description?: string;
  icon?: string | null;
  icon_alt?: string | null;
};

export type EssentialToolsApiData = {
  id?: number;
  servicetype_formate?: string;
  title?: string;
  subtitle?: string;
  card?: EssentialToolsApiCard[];
};

export type EssentialToolsSectionProps = {
  data?: EssentialToolsApiData;
  title?: ReactNode;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
  showCta?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  tools?: EssentialTool[];
  opportunities?: string[];
  initialActiveIndex?: number;
  sectionClassName?: string;
  containerClassName?: string;
  imageWrapClassName?: string;
  imageClassName?: string;
};

export const defaultEssentialSeoTools: EssentialTool[] = [
  {
    title: "SEO Analyzer",
    icon: Gauge,
    heading: "Uncover SEO Opportunities for Maximum Impact",
    description:
      "Achieve Higher Rankings And Better Visibility With Our SEO Analyzer. This Tool Provides A Detailed Breakdown Of Your Website's SEO Performance And Pinpoints Areas For Improvement To Maximize Your Online Presence.",
  },
  {
    title: "Keyword Density",
    icon: Search,
    heading: "Balance Keywords for Better Content Quality",
    description:
      "Review Keyword Usage Across Your Content And Find Overused Or Missing Terms So Every Page Stays Relevant, Natural, And Search Friendly.",
  },
  {
    title: "Link Analyzer",
    icon: Link2,
    heading: "Strengthen Internal and External Links",
    description:
      "Inspect Page Links, Understand Link Distribution, And Spot Opportunities To Improve Navigation, Crawlability, And Authority Flow.",
  },
  {
    title: "Broken Link Checker",
    icon: ShieldCheck,
    heading: "Find Broken Links Before They Hurt Rankings",
    description:
      "Detect Broken Or Risky Links Quickly, Protect User Experience, And Keep Your Website Clean For Visitors And Search Engines.",
  },
  {
    title: "Alt Text Checker",
    icon: FileImage,
    heading: "Improve Image SEO and Accessibility",
    description:
      "Check Image Alt Text Across Important Pages And Make Your Visual Content Easier To Understand For Search Engines And Users.",
  },
];

export const defaultEssentialSeoOpportunities = [
  "Audit Your Website's On-Page And Technical SEO",
  "Analyze Backlink Profiles And Domain Authority",
  "Gain Insights Into Keyword Performance And SERP Rankings",
];

const fallbackIcons = [Gauge, Search, Link2, ShieldCheck, FileImage];

const mapApiCardsToTools = (cards: EssentialToolsApiCard[] = []): EssentialTool[] =>
  cards.map((card, index) => ({
    title: card.service_name || card.title || `Item ${index + 1}`,
    icon: fallbackIcons[index % fallbackIcons.length],
    iconImageSrc: card.icon,
    iconImageAlt: card.icon_alt || card.service_name || card.title || `Item ${index + 1}`,
    heading: card.title || card.service_name || `Item ${index + 1}`,
    description: card.description || "",
  }));

const renderHighlightedTitle = (value: ReactNode) => {
  if (typeof value !== "string") {
    return value;
  }

  const words = value.trim().split(/\s+/);
  const centerIndex = Math.max(0, Math.floor((words.length - 1) / 2));
  const blueIndex = Math.min(words.length - 1, centerIndex + 1);

  return words.map((word, index) => {
    const suffix = index < words.length - 1 ? " " : "";

    if (index === centerIndex) {
      return (
        <span key={`${word}-${index}`} className="text-pinkdarker">
          {word}
          {suffix}
        </span>
      );
    }

    if (index === blueIndex) {
      return (
        <span key={`${word}-${index}`} className="text-blue">
          {word}
          {suffix}
        </span>
      );
    }

    return `${word}${suffix}`;
  });
};

export function EssentialToolsSection({
  data,
  title,
  description,
  ctaHref = "https://dashboard.wranker.com/",
  ctaLabel = "Try Free Demo",
  showCta = true,
  imageSrc,
  imageAlt,
  tools,
  opportunities,
  initialActiveIndex = 0,
  sectionClassName = "w-full overflow-hidden bg-white py-10",
  containerClassName = "mx-auto w-full px-4 py-4 sm:px-5 min-[1280px]:w-[95%] min-[1280px]:py-6 2xl:w-[80%]",
  imageWrapClassName = "relative mx-auto h-[310px] w-full max-w-none overflow-hidden rounded-[20px] bg-[#B8E3F4] sm:h-[360px] lg:max-w-[520px]",
  imageClassName = "object-contain p-4 sm:p-6",
}: EssentialToolsSectionProps) {
  const isDataMode = Boolean(data);
  const resolvedTitle = data?.title || title;
  const resolvedDescription = data?.subtitle || description || "";
  const resolvedTools = data?.card?.length
    ? mapApiCardsToTools(data.card)
    : tools || defaultEssentialSeoTools;
  const resolvedOpportunities = opportunities || (isDataMode ? [] : defaultEssentialSeoOpportunities);
  const resolvedImageSrc = imageSrc || "/staticServicepage/Genrated.webp";
  const resolvedImageAlt =
    imageAlt || (typeof resolvedTitle === "string" ? resolvedTitle : "Essential SEO tools dashboard");
  const safeInitialIndex =
    initialActiveIndex >= 0 && initialActiveIndex < resolvedTools.length
      ? initialActiveIndex
      : 0;
  const [activeToolIndex, setActiveToolIndex] = useState(safeInitialIndex);
  const activeTool = resolvedTools[activeToolIndex] || resolvedTools[0];

  if (!activeTool) {
    return null;
  }

  return (
    <section className={sectionClassName}>
     <div className={containerClassName}>
        <div className="mb-8 flex w-full flex-col items-center gap-5 text-center md:flex-row md:items-start md:justify-between">
          <div className="w-full">
            <h2 className="font-bold leading-tight text-homeblack ">
              {renderHighlightedTitle(resolvedTitle)}
            </h2>
            <div
              className="mx-auto mt-3 w-full text-center text-[16px] leading-6 text-[#535353] lg:text-[16px] xl:text-[20px]  2xl:text-[20px] "
              dangerouslySetInnerHTML={htmlContent(resolvedDescription)}
            />
          </div>

          {/* {showCta && (
            <Link
              href={ctaHref}
              className="inline-flex h-11 w-fit shrink-0 items-center justify-center rounded-full bg-pinkdarker px-7 text-[14px] font-semibold text-white transition hover:bg-[#b90d35]"
            >
              {ctaLabel}
            </Link>
          )} */}
        </div>

        <div className="mb-8 grid grid-cols-5 border-b border-[#E3E3E3]">
          {resolvedTools.map((tool, index) => {
            const isActive = activeToolIndex === index;

            return (
              <button
                key={tool.title}
                type="button"
                onClick={() => setActiveToolIndex(index)}
                aria-pressed={isActive}
                className={`flex min-h-[46px] items-center justify-center gap-1 border-b-2 px-1 font-semibold transition sm:min-h-[50px] sm:gap-1.5 md:gap-2 lg:min-h-[54px] lg:px-2 ${
                  isActive
                    ? "border-pinkdarker text-pinkdarker"
                    : "border-transparent text-black hover:text-pinkdarker"
                }`}
              >
                <span className="m-0 text-center text-[11px]! font-semibold leading-tight sm:text-[12px]! lg:text-left lg:text-[13px]!">
                  {tool.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_520px]">
          <div className="w-full min-w-0 lg:pl-10">
            <h3 className=" font-bold leading-tight text-homeblack! text-[28px]! !lg:text-[28px] xl:text-[28px]! 2xl:text-[28px]!">
              {activeTool.heading}
            </h3>
            <div
              className="mt-5 text-[16px] leading-6 text-[#535353] [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:underline [&_a]:decoration-[#1090d0] [&_a]:decoration-2 [&_a]:underline-offset-[5px] [&_a:hover]:decoration-[#ef1649]"
              dangerouslySetInnerHTML={htmlContent(activeTool.description)}
            />

          </div>

          <div className={imageWrapClassName}>
            <Image
              src={activeTool.iconImageSrc || resolvedImageSrc}
              alt={activeTool.iconImageAlt || resolvedImageAlt}
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className={imageClassName}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function EssentialSeoTools({ data }: { data?: EssentialToolsApiData }) {
  return (
    <EssentialToolsSection
      data={data}
      title={
        <>
          Essential <span className="text-pinkdarker">SEO</span>{" "}
          <span className="text-blue">Tools</span> for Success
        </>
      }
      description="Boost your website's SEO performance with essential tools that drive better rankings and user experience."
      imageSrc="/staticServicepage/Genrated.webp"
      imageAlt="Essential SEO tools dashboard"
      tools={defaultEssentialSeoTools}
      opportunities={defaultEssentialSeoOpportunities}
    />
  );
}
