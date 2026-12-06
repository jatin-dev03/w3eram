import Image from "next/image";

export interface HeroFeatureCardContent {
  featureValue?: string | null;
  featureText?: string | null;
  badgeValue?: string | null;
  badgeText?: string | null;
  slug?: string | null;
}

interface HeroFeatureCardProps extends HeroFeatureCardContent {
  image?: string | null;
  imageAlt?: string | null;
}

const STATIC_PERSON_IMAGE = "/images/Vikas_bharia.webp";
// const STATIC_PERSON_IMAGE = "/images/Milan.png";

export default function HeroFeatureCard({
  image,
  imageAlt,
  featureValue,
  featureText,
  badgeValue,
  badgeText,
  slug,
}: HeroFeatureCardProps) {
  const isChatGptAds =
    typeof slug === "string" &&
    slug.replace(/^\/+|\/+$/g, "") === "sem/services/chatgpt-advertising";

  const personImage = image?.trim() || STATIC_PERSON_IMAGE;
  const personImageAlt = imageAlt?.trim() || "W3Era SEO expert";
  const normalizedTitle = featureValue?.trim() || "100% Transparent Reporting System";
  const normalizedSubtitle = featureText?.trim() || "";
  const fallbackBadgeValue = isChatGptAds
    ? ""
    : badgeValue !== undefined && badgeValue !== null
      ? badgeValue.trim()
      : "50+";
  const fallbackBadgeText = isChatGptAds
    ? "AI Focused ChatGPT Ads Management"
    : badgeText?.trim() || "Countries Served Globally";

  const titleMatch = normalizedTitle.match(
    /^([\d,.]+(?:\s+[a-z]+)?(?:\+|%|x))\s*(.*)$/i
  );
  const featureCount = titleMatch?.[1] || "";
  const featureLabel = titleMatch?.[2] || normalizedTitle;
  const subtitleMatch = isChatGptAds
    ? null
    : normalizedSubtitle.match(
        /^([\d,.]+(?:\s+[a-z]+)?(?:\+|%|x))\s*(.*)$/i
      );
  const displayBadgeValue = isChatGptAds
    ? ""
    : subtitleMatch?.[1] || fallbackBadgeValue;
  const displayBadgeText = isChatGptAds
    ? "AI Focused ChatGPT Ads Management"
    : normalizedSubtitle
      ? subtitleMatch?.[2] || normalizedSubtitle
      : fallbackBadgeText;
  const hasLongFeatureCount = featureCount.length > 7;
  const hasLongBadgeValue = displayBadgeValue.length > 7;

  return (
    <div className="relative isolate z-0 mx-auto w-full max-w-[510px] px-2 pb-11 pt-16 sm:px-4 sm:pb-14 sm:pt-[88px]">
      <div className="relative z-10 min-h-[145px] rounded-[73px] border-[3px] border-pinkdarker bg-white sm:min-h-[165px] sm:rounded-[83px] lg:min-h-[170px] lg:rounded-[85px]">
        <div className="absolute bottom-[3px] left-[-10%] z-20 h-[220px] w-[72%] sm:left-[3%] sm:h-[250px] sm:w-[56%] lg:h-[270px]">
          <Image
            src={personImage}
            alt={personImageAlt}
            fill
            priority
            sizes="(max-width: 640px) 46vw, 270px"
            className="object-contain object-bottom [clip-path:polygon(0_0,100%_0,100%_100%,18%_100%,0_78%)]"
          />
        </div>

        <div className="absolute left-[54%] top-1/2 z-20 min-w-0 w-[38%] -translate-y-1/2 text-left text-homeblack sm:left-[59%] sm:w-[33%]">
          <svg
            viewBox="0 0 34 29"
            className="h-7 w-8 overflow-visible text-pinkdarker sm:h-9 sm:w-10"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 16L7 12L13 18L29 2L33 6L13 27Z"
              fill="white"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="miter"
            />
          </svg>
          {featureCount && (
            <p className={`whitespace-nowrap font-extrabold leading-none sm:text-[32px] ${hasLongFeatureCount ? "text-[16px]" : "text-[20px]"}`}>
              {featureCount}
            </p>
          )}
          {featureLabel && (
            <p className="max-w-[165px] wrap-break-word text-[10px] font-extrabold leading-[1.1] sm:text-[16px] sm:leading-[1.08]">
              {featureLabel}
            </p>
          )}
        </div>
      </div>

      <div className="absolute bottom-1 left-1/2 z-30 flex min-h-[54px] w-[80%] -translate-x-1/2 items-center justify-center gap-3 rounded-[8px] bg-linear-to-b/srgb from-[#f52e63]/90 to-[#dc1d51]/90 px-3 py-2 text-white shadow-[0_7px_16px_rgba(177,12,60,0.24)] max-[360px]:gap-2 max-[360px]:px-2 sm:bottom-2 sm:min-h-[62px] sm:w-[67%] sm:gap-7 sm:px-4">
        {displayBadgeValue && (
          <span className={`shrink-0 whitespace-nowrap font-extrabold leading-none sm:text-[36px] ${hasLongBadgeValue ? "text-[18px]" : "text-[24px]"}`}>
            {displayBadgeValue}
          </span>
        )}
        <span className={`min-w-0 wrap-break-word font-semibold leading-tight ${displayBadgeValue ? "max-w-[120px] text-[9px] sm:max-w-none sm:text-[12px]" : "text-[10px] text-center sm:text-[13px]"}`}>
          {displayBadgeText}
        </span>
      </div>
    </div>
  );
}
