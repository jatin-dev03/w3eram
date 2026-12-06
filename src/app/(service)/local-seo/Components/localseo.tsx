import {
  BarChart3,
  MapPin,
  Phone,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type LocalSeoMapProps = {
  data?: {
    content?: string;
  };
};

type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const benefits: Benefit[] = [
  {
    title: "Drive More Local Traffic",
    description: "Reach customers in your target locations actively searching for your services.",
    icon: MapPin,
  },
  {
    title: "Improve Local Rankings",
    description: "Rank higher in Google Maps, Local Pack, and organic local search results.",
    icon: BarChart3,
  },
  {
    title: "Generate More Leads",
    description: "Attract high-intent local customers and convert them into calls, inquiries, and visits.",
    icon: Phone,
  },
  {
    title: "Build Trust & Authority",
    description: "Positive reviews, accurate listings, and consistent information build credibility and trust.",
    icon: ShieldCheck,
  },
];

const addHeadingHighlight = (content: string) =>
  content.replace(
    /Essential for Business Growth\?/i,
    '<span class="local-seo-heading-highlight">Essential for Business Growth?</span>',
  );

export default function LocalSeoMap({ data }: LocalSeoMapProps) {
  if (!data?.content) return null;

  return (
    <section id="About" className="scroll-mt-32 bg-white py-10 lg:py-10">
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1260px] text-center">
          {/* <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lightpink bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-pinkdarker sm:text-sm">
            <span
              aria-hidden="true"
              className="grid h-4 w-4 place-items-center rounded border border-current text-[10px] leading-none"
            >
              ↗
            </span>
            What is Local SEO?
          </div> */}

 <div
  className="
    text-homeblack
    [&_h2]:mx-auto
    [&_h2]:mb-8
    [&_h2]:text-3xl
    [&_h2]:font-extrabold
    [&_h2]:leading-[1.15]
    [&_h2]:tracking-[-0.03em]
    [&_h2]:text-homeblack
    [&_h2]:after:mx-auto
    [&_h2]:after:mt-4
    [&_h2]:after:block
    [&_h2]:after:h-1
    [&_h2]:after:w-14
    [&_h2]:after:rounded-full
    [&_h2]:after:bg-pink
    sm:[&_h2]:text-4xl
    lg:[&_h2]:text-[52px]

    [&_p]:w-full
    [&_p]:mb-4
    [&_p]:text-justify
    [&_p]:[text-align-last:center]
    [&_p]:text-[16px]
    [&_p]:leading-7
    [&_p]:text-[#535353]
    xl:[&_p]:text-[20px]
    [&_p:last-child]:mb-0

    [&_.local-seo-heading-highlight]:text-pink
  "
  dangerouslySetInnerHTML={{
    __html: addHeadingHighlight(data.content),
  }}
/>
        </div>

        <div className="mt-9 overflow-hidden rounded-2xl border border-[#dfe5f1] bg-white shadow-[0_8px_28px_rgba(33,48,89,0.05)] lg:mt-10">
          <div className="grid sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className={`flex min-h-[150px] items-center gap-4 border-[#e0e5ef] p-5 sm:p-6 lg:px-7 ${
                    index > 0 ? "border-t sm:border-t-0" : ""
                  } ${index % 2 === 1 ? "sm:border-l" : ""} ${
                    index > 1 ? "sm:border-t xl:border-t-0" : ""
                  } ${index > 0 ? "xl:border-l" : ""}`}
                >
                  <div
                    className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-lightpink bg-lightpink"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-8 w-8 text-pink"
                      strokeWidth={2.4}
                    />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-homeblack">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 xl:text-[18px]  md-[16px]  sm-[14px] leading-6 text-homegrey">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
