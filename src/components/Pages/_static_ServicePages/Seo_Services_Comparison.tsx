"use client";

import { useState } from "react";
import Link from "next/link";
import { htmlContent } from "@/util/html";
import {
  FaArrowRightLong,
  FaChevronDown,
  FaCircleCheck,
  FaCircleXmark,
} from "react-icons/fa6";
import { GoArrowUpRight } from "react-icons/go";

type ComparisonRow = {
  aspect: string;
  company: string;
  agency: string;
  consultant: string;
};

type SeoServicesComparisonProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  rows?: ComparisonRow[];
  leftCtaHref?: string;
  leftCtaLabel?: string;
  rightCtaHref?: string;
  rightCtaLabel?: string;
};

const defaultRows: ComparisonRow[] = [
  {
    aspect: "Type",
    company: "Full-service SEO team",
    agency: "Multi-specialist agency",
    consultant: "Independent expert",
  },
  {
    aspect: "Best for",
    company:
      "Brands that want one accountable partner and don't have an in-house SEO team",
    agency:
      "Growth-stage businesses needing integrated search, content, and digital strategy in one place",
    consultant:
      "Companies with a content or dev team that need expert direction, not full outsourcing",
  },
  {
    aspect: "Typical scope",
    company: "Technical SEO • content • link building • local • reporting",
    agency: "SEO + content strategy • paid search • analytics • conversion rate",
    consultant: "Audit • strategy deck • roadmap • periodic reviews",
  },
  {
    aspect: "Engagement",
    company: "Monthly retainer",
    agency: "Ongoing retainer or project-based",
    consultant: "Hourly / day-rate or short project",
  },
  {
    aspect: "Handles execution",
    company: "Full team",
    agency: "Specialists",
    consultant: "Advisory only",
  },
  {
    aspect: "Multi-channel",
    company: "~ SEO-focused",
    agency: "SEO + paid + content",
    consultant: "~ Strategy only",
  },
  {
    aspect: "Dedicated account manager",
    company: "Yes",
    agency: "Yes",
    consultant: "Solo expert",
  },
  {
    aspect: "Scales with your growth",
    company: "~ SEO scope only",
    agency: "Full digital",
    consultant: "Capacity-limited",
  },
  {
    aspect: "Typical cost",
    company: "$$ Monthly retainer",
    agency: "$$-$$$ Retainer or project",
    consultant: "$ Hourly / day-rate",
  },
];

const aspectIcons = ["☰", "🏢", "🎯", "📋", "🤝", "⚙", "👤", "📈", "💲"];

const IconChip = ({
  tone,
  children,
}: {
  tone: "blue" | "pink";
  children: React.ReactNode;
}) => (
  <span
    className={`inline-flex h-12 w-12 items-center justify-center rounded-full border ${
      tone === "blue"
        ? "border-blue bg-lightblue text-blue"
        : "border-lightpink bg-lightpink text-pink"
    }`}
  >
    {children}
  </span>
);

const renderCellContent = (value: string) => {
  const normalized = value.trim().toLowerCase();
  const hasPositiveMarker =
    normalized === "yes" ||
    normalized === "full team" ||
    normalized.includes("✓") ||
    normalized.includes("✔") ||
    normalized.startsWith("check:");
  const hasNegativeMarker =
    normalized.includes("✗") ||
    normalized.includes("✕") ||
    normalized.includes("x") ||
    normalized.includes("cross:");

  if (hasPositiveMarker) {
    const text = value.replace(/^check:\s*/i, "").replace(/[✓✔]/g, "").trim();
    return (
      <span className="inline-flex items-center justify-center gap-2 text-homeblack">
        <FaCircleCheck className="text-[18px] text-blue" />
        <span>{text || "Included"}</span>
      </span>
    );
  }

  if (hasNegativeMarker) {
    const text = value.replace(/^cross:\s*/i, "").trim();
    return (
      <span className="inline-flex items-center justify-center gap-2 text-homeblack">
        <FaCircleXmark className="text-[18px] text-pink" />
        <span>{text || "Not included"}</span>
      </span>
    );
  }

  return <div dangerouslySetInnerHTML={htmlContent(value)} />;
};

export default function SeoServicesComparison({
  eyebrow = "COMPARE & CHOOSE",
  title = "SEO company vs SEO agency vs SEO consultant in USA - which do you need?",
  subtitle = "The terms are often used interchangeably, but they describe very different service models. Here's how to choose the right fit for your business.",
  rows = defaultRows,
  leftCtaHref = "https://meetings-na2.hubspot.com/sakshi-jass?uuid=ae684c90-b22d-4aed-a972-4de20bef7f87",
  leftCtaLabel = "Book a Free Consultation",
  rightCtaHref = "/get-a-free-seo-audit",
  rightCtaLabel = "Get a Free SEO Audit",
}: SeoServicesComparisonProps) {
  const [openRow, setOpenRow] = useState(0);
  const ctaClasses =
    "text-pink text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300";
  const linkedTextClass =
    'font-bold underline decoration-[#1090d0] decoration-2 underline-offset-4 text-homeblack hover:decoration-[#EF1649]';
  const linkedSubtitle = subtitle
    .replace(
      /SEO company/gi,
      `<a href="https://www.w3era.com/seo/company/" target="_blank" rel="noopener noreferrer" class="${linkedTextClass}">SEO company</a>`
    )
    .replace(
      /SEO consultant/gi,
      `<a href="https://www.w3era.com/seo/services/seo-consulting/" target="_blank" rel="noopener noreferrer" class="${linkedTextClass}">SEO consultant</a>`
    );

  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full xl:w-[95%] 2xl:w-[80%] px-4 py-10 lg:py-10">
        <div className="grid gap-8 text-center">
          <div className="mx-auto flex max-w-4xl flex-col items-center">
                
            <h2 className="mt-4 text-[28px] font-bold leading-[1.08] text-homeblack sm:text-[32px] lg:text-[46px]">
              <span className="block">SEO company vs SEO agency vs</span>
              <span className="block">
                SEO consultant in USA -{" "}
                <span className="text-pink">which do you need?</span>
              </span>
            </h2>
            <div
              className="mt-5 max-w-3xl text-[16px] leading-7 text-[#535353] lg:text-[20px]"
              dangerouslySetInnerHTML={htmlContent(linkedSubtitle)}
            />
          </div>

          {/* <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[560px] rounded-3xl bg-lightblue p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-full bg-white px-3 py-1 text-[12px] font-semibold uppercase text-blue shadow-sm">
                  vs
                </div>
                <div className="flex gap-2">
                  <IconChip tone="blue">
                    <FaArrowRightLong className="-rotate-45 text-[18px]" />
                  </IconChip>
                  <IconChip tone="pink">
                    <FaArrowRightLong className="rotate-45 text-[18px]" />
                  </IconChip>
                </div>
              </div>
              <div className="mt-6 rounded-2xl bg-white p-5">
                <div className="flex h-[150px] items-end justify-between gap-3 rounded-2xl bg-lightblue px-4 pb-4">
                  <div className="flex flex-col items-center gap-2">
                    <IconChip tone="pink">
                      <span className="text-[18px] font-bold">S</span>
                    </IconChip>
                    <span className="text-[12px] font-semibold text-homeblack">
                      Company
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <IconChip tone="blue">
                      <span className="text-[18px] font-bold">A</span>
                    </IconChip>
                    <span className="text-[12px] font-semibold text-homeblack">
                      Agency
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <IconChip tone="pink">
                      <span className="text-[18px] font-bold">C</span>
                    </IconChip>
                    <span className="text-[12px] font-semibold text-homeblack">
                      Consultant
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
        </div>

        <div className="mt-8 md:hidden">
          <div className="space-y-3">
            {rows.map((row, index) => {
              const isOpen = openRow === index;

              return (
                <div
                  key={row.aspect}
                  className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-[0_8px_24px_rgba(13,40,92,0.06)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenRow(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-lightblue text-[17px] text-blue">
                        {aspectIcons[index] || "â€¢"}
                      </span>
                      <span className="min-w-0 text-[15px] font-semibold text-homeblack">
                        {row.aspect}
                      </span>
                    </span>
                    <FaChevronDown
                      className={`shrink-0 text-[14px] text-blue transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-2 border-t border-slate-200 bg-[#fbfdff] p-3">
                      <div className="rounded-md bg-lightblue px-3 py-3 text-[14px] leading-6 text-[#535353]">
                        <Link
                          href="https://www.w3era.com/seo/company/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mb-1 block text-[13px] font-semibold text-blue underline decoration-[#1090d0] decoration-2 underline-offset-4"
                        >
                          SEO Company
                        </Link>
                        {renderCellContent(row.company)}
                      </div>

                      <div className="rounded-md bg-lightpink px-3 py-3 text-[14px] leading-6 text-[#535353]">
                        <span className="mb-1 block text-[13px] font-semibold text-pink">
                          SEO Agency
                        </span>
                        {renderCellContent(row.agency)}
                      </div>

                      <div className="rounded-md bg-lightblue px-3 py-3 text-[14px] leading-6 text-[#535353]">
                        <Link
                          href="https://www.w3era.com/seo/services/seo-consulting/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mb-1 block text-[13px] font-semibold text-blue underline decoration-[#1090d0] decoration-2 underline-offset-4"
                        >
                          SEO Consultant
                        </Link>
                        {renderCellContent(row.consultant)}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 hidden border border-slate-200 bg-white shadow-[0_8px_30px_rgba(13,40,92,0.06)] md:block">
          <div className="hidden lg:grid lg:grid-cols-[0.9fr_1fr_1fr]">
            {/* <div className="bg-blue px-5 py-5 text-white">
              <div className="flex items-center gap-3">
                <span className="text-[20px]">☰</span>
                <h3 className="text-[18px] font-semibold">Aspect</h3>
              </div>
            </div> */}
            <div className="flex items-center justify-center gap-3 border-l border-slate-200 bg-lightblue px-4 py-5 text-blue">
              <IconChip tone="blue">
                <span className="text-[16px] font-bold">🏢</span>
              </IconChip>
              <h3 className="text-[17px] font-semibold">
                <Link
                  href="https://www.w3era.com/seo/company/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#1090d0] decoration-2 underline-offset-4 text-homeblack hover:decoration-[#EF1649]"
                >
                  SEO company
                </Link>
              </h3>
            </div>
            <div className="flex items-center justify-center gap-3 border-l border-slate-200 bg-lightpink px-4 py-5 text-pink">
              <IconChip tone="pink">
                <span className="text-[16px] font-bold">👥</span>
              </IconChip>
              <h3 className="text-[17px] font-semibold">SEO agency</h3>
            </div>
            <div className="flex items-center justify-center gap-3 border-l border-slate-200 bg-lightblue px-4 py-5 text-blue">
              <IconChip tone="blue">
                <span className="text-[16px] font-bold">👤</span>
              </IconChip>
              <h3 className="text-[17px] font-semibold">
                <Link
                  href="https://www.w3era.com/seo/services/seo-consulting/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#1090d0] decoration-2 underline-offset-4 text-homeblack hover:decoration-[#EF1649]"
                >
                  SEO consultant
                </Link>
              </h3>
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {rows.map((row, index) => (
              <div
                key={row.aspect}
                className="grid grid-cols-1 lg:grid-cols-[0.9fr_1fr_1fr] "
              >
                {/* <div className="flex items-center gap-3 bg-blue px-5 py-5 text-white lg:border-r lg:border-slate-200">
                  <span className="text-[20px]">{aspectIcons[index] || "•"}</span>
                  <span className="text-[16px] font-medium">{row.aspect}</span>
                </div> */}
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:contents">
                  <div className="border-t border-slate-200 px-4 py-4 text-center text-[16px] leading-7 text-[#535353] sm:border-t-0 lg:border-l">
                    <Link
                      href="https://www.w3era.com/seo/company/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-2 block text-[13px] font-semibold text-blue underline decoration-[#1090d0] decoration-2 underline-offset-4 lg:hidden"
                    >
                      SEO company
                    </Link>
                    {renderCellContent(row.company)}
                  </div>
                  <div className="border-t border-slate-200 px-4 py-4 text-center text-[16px] leading-7 text-[#535353] sm:border-t-0 lg:border-l">
                    <span className="mb-2 block text-[13px] font-semibold text-pink lg:hidden">
                      SEO agency
                    </span>
                    {renderCellContent(row.agency)}
                  </div>
                  <div className="border-t border-slate-200 px-4 py-4 text-center text-[16px] leading-7 text-[#535353] sm:border-t-0 lg:border-l">
                    <Link
                      href="https://www.w3era.com/seo/services/seo-consulting/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-2 block text-[13px] font-semibold text-blue underline decoration-[#1090d0] decoration-2 underline-offset-4 lg:hidden"
                    >
                      SEO consultant
                    </Link>
                    {renderCellContent(row.consultant)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-md border border-slate-200 bg-lightblue px-5 py-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-white bg-white text-blue shadow-xs">
                <span className="text-[34px]">📄</span>
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-homeblack lg:text-[28px]">
                  Not sure which model fits your business?
                </h3>
                <div
                  className="mt-2 max-w-xl text-[16px] text-justify leading-7 text-[#535353] lg:text-[16px]"
                  dangerouslySetInnerHTML={htmlContent(
                    "Let our SEO experts evaluate your business goals and recommend the right SEO partnership for long-term growth."
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:justify-end">
              <Link href={leftCtaHref} target="_blank" rel="noopener noreferrer" className={ctaClasses}>
                <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                  <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pink" />
                </span>
                <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                  {leftCtaLabel}
                </span>
              </Link>
              <Link
                href={rightCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaClasses}
              >
                <span className="min-w-[45px] flex h-[45px] items-center justify-center rounded-full border border-lightpink bg-lightpink text-pink transition-transform duration-300 group-hover:rotate-45 group-hover:bg-pink group-hover:translate-x-2">
                  <GoArrowUpRight className="text-[20px] transition-colors duration-300 group-hover:text-white" />
                </span>
                <span className="pr-4 text-left transition-transform duration-300 md:pr-6 group-hover:translate-x-2">
                  {rightCtaLabel}
                </span>
              </Link>
              {/* <Link
                href={rightCtaHref}
                className="inline-flex items-center gap-3 rounded-full bg-pink px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-pink"
              >
                {rightCtaLabel}
                <FaArrowRightLong />
              </Link> */}
            </div>


          </div>
        </div>
      </div>
    </section>
  );
}
