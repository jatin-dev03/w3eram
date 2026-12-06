import type { Metadata } from "next";
import HomeV2View from "@/components/v2/HomeV2View";

export const metadata: Metadata = {
  title: "W3Era® | Search Engine Marketing Agency & AI SEO Growth Partner",
  description:
    "W3Era helps businesses turn search visibility into measurable growth through SEO, Google Ads, Local SEO, and our proprietary WRanker platform.",
  alternates: {
    canonical: "https://www.w3era.com/",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function HomeV2Page() {
  return <HomeV2View />;
}
