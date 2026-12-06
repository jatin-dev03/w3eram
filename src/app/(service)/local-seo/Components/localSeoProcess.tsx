import Link from "next/link";
import { htmlContent } from "@/util/html";
import {
  ArrowRight,
  BarChart3,
  Link2,
  Search,
  Settings,
  Target,
  Trophy,
  type LucideIcon,
} from "lucide-react";

type LocalSeoProcessProps = {
  description?: string;
};

type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  iconStyle: string;
  numberStyle: string;
};

const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover & Audit",
    description:
      "We analyze your website, Google Business Profile, citations, reviews, competitors, and local market opportunities.",
    icon: Search,
    iconStyle: "bg-lightpink text-pink",
    numberStyle: "bg-pink",
  },
  {
    number: "02",
    title: "Strategy & Planning",
    description:
      "We create a customized Local SEO strategy with keyword research, location targeting, and content planning.",
    icon: Target,
    iconStyle: "bg-lightpink text-pink",
    numberStyle: "bg-pink",
  },
  {
    number: "03",
    title: "Optimize & Implement",
    description:
      "We optimize your GBP, website, location pages, content, citations, schema, and technical SEO.",
    icon: Settings,
    iconStyle: "bg-lightpink text-pink",
    numberStyle: "bg-pink",
  },
  {
    number: "04",
    title: "Build Authority",
    description:
      "We build high-quality citations, earn local backlinks, and manage reviews to strengthen your local authority.",
    icon: Link2,
    iconStyle: "bg-lightpink text-pink",
    numberStyle: "bg-pink",
  },
  {
    number: "05",
    title: "Monitor & Improve",
    description:
      "We track rankings, analyze performance, and continuously refine strategies for long-term growth.",
    icon: BarChart3,
    iconStyle: "bg-lightpink text-pink",
    numberStyle: "bg-pink",
  },
];

export default function 
LocalSeoProcess({ description }: LocalSeoProcessProps) {
  if (!description) return null;

  return (
    <section id="contentsection3" className="bg-white py-10 lg:py-10">
      <div className="mx-auto w-[92%] ">
        {/* <p className="mb-3 text-sm font-bold uppercase tracking-wide text-pink text-center">
          Our Process
        </p> */}

        <div
  className="
    text-center
    [&_h2]:text-3xl
    [&_h2]:font-extrabold
    [&_h2]:leading-tight
    [&_h2]:tracking-[-0.03em]
    [&_h2]:text-homeblack
    sm:[&_h2]:text-4xl
    lg:[&_h2]:text-[46px]
    [&_h2]:after:mx-auto
    [&_h2]:after:mt-5
    [&_h2]:after:block
    [&_h2]:after:h-1
    [&_h2]:after:w-12
    [&_h2]:after:rounded-full
    [&_h2]:after:bg-pink

    [&_p]:w-full
    [&_p]:mx-auto
    [&_p]:mt-5
    [&_p]:text-justify
    [&_p]:[text-align-last:center]
    [&_p]:text-[16px]
    [&_p]:leading-7
    [&_p]:text-[#535353]
    lg:[&_p]:leading-8
    xl:[&_p]:text-[20px]
  "
  dangerouslySetInnerHTML={htmlContent(description)}
/>
        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-5 xl:gap-4">
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article key={step.number} className="relative text-center">
                {index < processSteps.length - 1 && (
                  <div className="absolute left-[calc(50%+52px)] right-[-28px] top-8 hidden items-center xl:flex">
                    <span className="h-px flex-1 bg-[#dfe3ec]" />
                    <ArrowRight className="h-4 w-4 text-textGrey" />
                    <span className="h-px flex-1 bg-[#dfe3ec]" />
                  </div>
                )}

                <div className={`mx-auto grid h-20 w-20 place-items-center rounded-full ${step.iconStyle}`}>
                  <Icon aria-hidden="true" className="h-9 w-9" strokeWidth={2.4} />
                </div>
                <span className={`relative -mt-2 inline-flex min-w-16 justify-center rounded-full px-3 py-1 text-xs font-bold text-white ${step.numberStyle}`}>
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-homeblack">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[250px] text-[16px] leading-6 text-homegrey">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-xl bg-lightpink p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-pink">
              <Trophy aria-hidden="true" className="h-6 w-6" strokeWidth={2.3} />
            </div>
            <p className="max-w-[900px] text-sm leading-6 text-homegrey sm:text-base">
              Local SEO is an ongoing process. We keep improving your local
              search presence, adapt to changes, and help you get more qualified
              leads and long-term business growth.
            </p>
          </div>

          <Link
            href="/contact-us/"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-pink bg-white px-5 py-3 text-sm font-semibold text-pink transition hover:bg-pink hover:text-white"
          >
            Talk to Our Local SEO Expert
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
