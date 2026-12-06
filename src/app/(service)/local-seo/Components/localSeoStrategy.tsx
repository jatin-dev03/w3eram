import Link from "next/link";
import { htmlContent } from "@/util/html";
import {
  ArrowRight,
  BarChart3,
  Code2,
  FileText,
  Link2,
  MapPin,
  Search,
  Settings2,
  Star,
  Store,
  type LucideIcon,
} from "lucide-react";

type StrategyItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type LocalSeoStrategyProps = {
  description?: string;
};

const strategyItems: StrategyItem[] = [
  {
    title: "Google Business Profile Optimization",
    description:
      "We optimize every element of your Google Business Profile to increase visibility and trust.",
    icon: Store,
  },
  {
    title: "Google Maps SEO",
    description:
      "Improve your rankings in Google Maps and Local Pack to attract more local customers.",
    icon: MapPin,
  },
  {
    title: "Local Citation Building",
    description:
      "We build and manage high-quality citations to improve your local authority and relevance.",
    icon: Link2,
  },
  {
    title: "Location Page Optimization",
    description:
      "We optimize your location pages with local keywords to rank in targeted areas.",
    icon: FileText,
  },
  {
    title: "Online Reputation Management",
    description:
      "We help you get more positive reviews and manage your online reputation effectively.",
    icon: Star,
  },
   {
    title: "Local Keyword Research & Search Intent",
    description:
      "We identify high-intent local keywords, city-based searches, service-area queries, and near me searches to target the customers most likely to convert.",
    icon: Search,
  },
  {
    title: "LocalBusiness Schema Implementation",
    description:
      "We implement LocalBusiness schema to help search engines understand your business better.",
    icon: Code2,
  },
 
  {
    title: "Technical Local SEO Optimization",
    description:
      "We improve crawlability, indexability, mobile performance, internal linking, structured data, and technical signals that support stronger local search visibility.",
    icon: Settings2,
  },
];

export default function LocalSeoStrategy({
  description,
}: LocalSeoStrategyProps) {
  if (!description) return null;

  return (
    <section className="bg-white py-10 lg:py-10">
      <div className="mx-auto w-[92%]  ">
        <div className="max-w-full text-center">
          {/* <p className="mb-3 text-sm font-bold uppercase tracking-wide text-pink">
            Our Strategy
          </p> */}
        <div
  className="
    [&_h2]:text-3xl
    [&_h2]:text-homeblack
    [&_h2]:font-extrabold
    [&_h2]:leading-tight
    [&_h2]:tracking-[-0.03em]
    sm:[&_h2]:text-4xl
    lg:[&_h2]:text-[48px]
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
    [&_p]:leading-8
    [&_p]:text-[#535353]
    xl:[&_p]:text-[20px]
  "
  dangerouslySetInnerHTML={htmlContent(description)}
/>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {strategyItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="flex  min-h-[170px] gap-4 rounded-xl border border-grey bg-white p-5 shadow-[0_4px_18px_rgba(21,19,55,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(21,19,55,0.1)] sm:p-6"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lightpink text-pink mt-1">
                  <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={2.3} />
                </div>
                <div>
                  <h3 className="text-base font-bold leading-6 text-homeblack">
                    {item.title}
                  </h3>
                  <p className="mt-2 xl:text-[18px] leading-6 text-homegrey">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-5 rounded-xl bg-lightpink p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-pink">
              <BarChart3 aria-hidden="true" className="h-6 w-6" strokeWidth={2.4} />
            </div>
            <p className="max-w-[820px] text-sm leading-6 text-homegrey sm:text-base">
              Every element works together to improve your visibility on Google
              Search and Maps, bring more local customers, and grow your business.
            </p>
          </div>

          <Link
            href="/get-a-free-quote/"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-pink px-5 py-3 text-sm font-semibold text-white transition hover:bg-pinkdarker"
          >
            Get Your Free Local SEO Audit
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
