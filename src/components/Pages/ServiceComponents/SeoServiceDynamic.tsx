'use client';

import dynamic from "next/dynamic";

const SectionSkeleton = () => (
  <div className="w-full py-12 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-pink border-t-transparent rounded-full animate-spin" />
  </div>
);

const VideoSection = dynamic(() => import("@/components/serviceComponent/video"), {
  loading: () => <SectionSkeleton />,
  ssr: false,
});

const ClientSays = dynamic(() => import("@/components/CommonComponent/clientSays"), {
  ssr: false,
});

const CaseStudies = dynamic(
  () => import("@/components/serviceComponent/case-studies")
);


const BlogNewsTabs = dynamic(() => import("../../CommonComponent/tabs"), {
  loading: () => <SectionSkeleton />,
  ssr: false,
});

const Faq = dynamic(() => import("@/components/Home/faqComp"));
const Certificate = dynamic(() => import("@/components/Home/Certificate"));
const Client = dynamic(() => import("@/components/serviceComponent/Client"));
const IndustriesSeo = dynamic(() => import("@/components/serviceComponent/industriesSeo"));
const NewsLetter = dynamic(() => import("@/components/serviceComponent/newsLetter"), {
  ssr: false,
});
const QuickLinks = dynamic(() => import("@/components/serviceComponent/quickLinks"));
const ServiceStickyMenu = dynamic(() => import("./ServiceStickyMenu"), {
  ssr: false,
});
const Table = dynamic(() => import("@/components/serviceComponent/table"));
const Technique1 = dynamic(() => import("@/components/serviceComponent/Technique1"));
const Technique2 = dynamic(() => import("@/components/serviceComponent/Technique2"));
const UpworkReviews = dynamic(() => import("@/components/serviceComponent/upwork-reviews"), {
  ssr: false,
});

const PopUp = dynamic(() => import('./popup'), { ssr: false });

export {
  PopUp,
  BlogNewsTabs,
  CaseStudies,
  Certificate,
  Client,
  ClientSays,
  Faq,
  IndustriesSeo,
  NewsLetter,
  QuickLinks,
  ServiceStickyMenu,
  Table,
  Technique1,
  Technique2,
  UpworkReviews,
  VideoSection,
};
