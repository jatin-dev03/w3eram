import React from 'react';
import Link from 'next/link';
import { IoCheckmark } from 'react-icons/io5';
import { RxCross2 } from 'react-icons/rx';
import { FaMinus, FaPlus } from 'react-icons/fa';
import { GoArrowUpRight } from 'react-icons/go';
import { htmlContent } from '@/util/html';
import { normalizeUrl, isExternalUrl } from '@/util/url';
import type { PricingCurrency } from '@/lib/service-package-request';

export interface PackageProps {
  title: string;
  card: {
    title: string;
    basic_type: string | null;
    advance_type: string | null;
    professional_type: string | null;
    premium_type: string | null;
  }[];
}

export interface PackageCtaProps {
  is_active?: boolean;
  button_text?: string | null;
  button_url?: string | null;
}

type Props = {
  props: PackageProps[];
  headtitle?: string;
  desc?: unknown;
  currency?: PricingCurrency;
  cta?: PackageCtaProps | null;
  fallbackCtaUrl?: string;
  fallbackCtaText?: string;
};

const plans = [
  ['Basic', 'basic_type'],
  ['Advanced', 'advance_type'],
  ['Professional', 'professional_type'],
  ['Premium', 'premium_type'],
] as const;

function Cell({ value }: { value: string | null }) {
  if (value?.toLowerCase() === 'true') return <IoCheckmark aria-label="Included" className="text-[24px] text-blue mx-auto" />;
  if (value?.toLowerCase() === 'false') return <RxCross2 aria-label="Not included" className="text-[24px] text-homegrey mx-auto" />;
  if (value) return <>{value}</>;
  return (
    <a href="/get-a-free-quote" target="_blank" rel="noopener noreferrer"
      className="text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 inline-flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300">
      <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
        <GoArrowUpRight aria-hidden="true" className="group-hover:text-white text-[28px] text-pinkdarker" />
      </span>
      <span className="pr-4 md:pr-6 text-left">Get a quote</span>
    </a>
  );
}

function PackageTable({ group, primary = false }: { group: PackageProps; primary?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] table-fixed">
        <caption className="sr-only">{group.title}</caption>
        <colgroup><col className="w-[25%]" />{plans.map(([name]) => <col key={name} className="w-[18.75%]" />)}</colgroup>
        <thead className={primary ? '' : 'sr-only'}>
          <tr>
            <th scope="col" className="p-2 pb-14 text-[24px] font-semibold">{group.title}</th>
            {plans.map(([name]) => (
              <th key={name} scope="col" className="p-2 pb-14 font-medium">
                <span className="inline-flex items-center justify-center rounded-full border-2 border-lightpink bg-white px-5 py-2 text-[14px] font-medium text-pinkdarker lg:px-6 lg:py-2.5 lg:text-[16px] 2xl:text-[18px]">
                  {name}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-[18px] font-medium text-textGrey">
          {group.card.filter((row) => row && row.title).map((row, index) => (
            <tr key={index} className="border-b-2 border-slate-200">
              <th scope="row" className="p-2 py-6 font-medium">{row.title}</th>
              {plans.map(([name, key]) => <td key={name} className="p-2 py-6 align-middle"><Cell value={row[key]} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function isValidCtaUrl(url: unknown): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (
    !trimmed ||
    trimmed === '#' ||
    trimmed === 'null' ||
    trimmed === 'undefined' ||
    trimmed === 'None' ||
    trimmed.toLowerCase() === 'w3era'
  ) {
    return false;
  }
  // Absolute URLs (http://, https://, tel:, mailto:)
  if (/^(?:https?:\/\/|tel:|mailto:)/i.test(trimmed)) {
    try {
      new URL(trimmed);
      return true;
    } catch {
      return false;
    }
  }
  // Protocol-relative URLs (//)
  if (trimmed.startsWith('//')) {
    return true;
  }
  // Root-relative path starting with '/'
  if (trimmed.startsWith('/')) {
    return true;
  }
  // Slug-style relative path with slashes (e.g. "seo/services/seo-audit/")
  if (trimmed.includes('/') && !trimmed.includes(' ')) {
    return true;
  }
  // Plain words without slashes or protocols (e.g. "w3era", "button", "cta") are not valid URLs
  return false;
}

export default function Packages({ props, headtitle, desc, currency, cta, fallbackCtaUrl, fallbackCtaText }: Props) {
  if (!props?.length) return null;

  const showCta = cta ? cta.is_active !== false : true;
  // Read button_url directly from cta; when null or invalid, fall back to data.link_url
  const rawUrl = isValidCtaUrl(cta?.button_url)
    ? (cta?.button_url as string)
    : (isValidCtaUrl(fallbackCtaUrl) ? fallbackCtaUrl! : '/contact-us/');
  const ctaUrl = normalizeUrl(rawUrl);
  // Read button_text directly from cta; when null/empty, fall back to link_text
  const rawText = cta?.button_text?.trim();
  const ctaText = rawText ||  'Contact Us';
  const ctaClasses =
    'text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 inline-flex items-center rounded-full p-[2px] border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300';

  return (
    <section className="py-10 text-center" data-pricing-table data-currency={currency?.code}>
      <div className="bg-white w-full px-4 xl:w-[95%] 2xl:w-[80%] mx-auto space-y-6">
        {headtitle && <h2>{headtitle}</h2>}
        {desc != null && <div dangerouslySetInnerHTML={htmlContent(desc)} />}
        <div className="shadow-lg p-5 border-slate-200 border rounded-2xl mb-4">
          <PackageTable group={props[0]} primary />
        </div>
        <div className="w-full">
          {props.slice(1).map((group, index) => (
            <details key={index} className="group mb-4 rounded-2xl border border-slate-200 p-2 shadow-lg">
              <summary className="flex cursor-pointer items-center gap-3 p-4 text-left list-none [&::-webkit-details-marker]:hidden">
                <span className="text-[20px] font-semibold">{group.title}</span>
                <FaPlus aria-hidden="true" className="group-open:hidden rounded-md bg-grey p-2 text-[36px]" />
                <FaMinus aria-hidden="true" className="hidden group-open:block rounded-md bg-grey p-2 text-[36px]" />
              </summary>
              <div className="p-4"><PackageTable group={group} /></div>
            </details>
          ))}
        </div>
        {showCta && ctaUrl && (
          <div className="pt-4 flex justify-center">
            {isExternalUrl(ctaUrl) ? (
              <a
                href={ctaUrl}
                target={ctaUrl.startsWith('tel:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={ctaClasses}
              >
                <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                  <GoArrowUpRight aria-hidden="true" className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                </span>
                <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                  {ctaText}
                </span>
              </a>
            ) : (
              <Link
                href={ctaUrl}
                className={ctaClasses}
              >
                <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                  <GoArrowUpRight aria-hidden="true" className="-rotate45 group-hover:text-white text-[28px] text-pinkdarker" />
                </span>
                <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                  {ctaText}
                </span>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
