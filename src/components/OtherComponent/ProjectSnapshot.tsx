import React from "react";
import {
  SearchOutlined,
  GoogleOutlined,
  LaptopOutlined,
  ReadOutlined,
  EditOutlined,
} from "@ant-design/icons";
import Image from "next/image";

const ProjectSnapshot = () => {
  const projects = [
    {
      title: "1,500+ SEO Campaigns",
      description:
        "Technical audits, local and international SEO, content clusters, link building, and ranking recovery strategies.",
      // icon: <SearchOutlined className="text-blue text-2xl" />,
      icon:<Image src="/portfolio/seo-2.png" alt="alt" width={24} height={24} className="w-6 h-6"  />,
    },
    {
      title: "900+ Google & Meta Ad Campaigns",
      description:
        "Covering search, display, YouTube, Instagram, Facebook, and performance max campaigns with full-funnel targeting.",
      // icon: <GoogleOutlined className="text-blue text-2xl" />,
      icon:<Image src="/portfolio/google-ads.png" alt="alt" width={24} height={24} className="w-6 h-6"  />,
    },
    {
      title: "100+ Websites Under Management",
      description:
        "Custom-developed websites optimized for speed, UX, mobile, and conversion—including WordPress, Shopify, and custom stacks.",
      // icon: <LaptopOutlined className="text-blue text-2xl" />,
      icon:<Image src="/portfolio/website_tool.png" alt="alt" width={24} height={24} className="w-6 h-6"  />,
    },
    {
      title: "500+ Guest Posting & Digital PR Projects",
      description:
        "Ongoing link acquisition and brand positioning campaigns with placements on 10,000+ premium publisher networks.",
      // icon: <ReadOutlined className="text-blue text-2xl" />,
      icon:<Image src="/portfolio/PR.png" alt="alt" width={24} height={24} className="w-6 h-6"  />,
    },
    {
      title: "150+ Content Calendars Executed Monthly",
      description:
        "Blogs, landing pages, email sequences, and SEO-focused articles across ecommerce, SaaS, healthcare, education, and more.",
      // icon: <EditOutlined className="text-blue text-2xl" />,
      icon:<Image src="/portfolio/conetnt-45.png" alt="alt" width={24} height={24} className="w-6 h-6"  />,
    },
  ];

  return (
    <div className="w-full bg-white md:py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Project Snapshot
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 mb-6">
            With thousands of projects live across industries and regions, W3era
            is actively driving digital growth at scale. From enterprise SEO
            rollouts to hyper-targeted ad campaigns and full-funnel
            strategies—we deliver consistent, trackable results.
          </p>
          <p className="text-lg font-medium text-blue-600">
            Here&apos;s a look at our current project ecosystem:
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-12">
            Active Projects by Service
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gray-100 p-3 rounded-lg mr-4">
                    {project.icon}
                  </div>
                  <h4 className="md:text-xl text-lg font-bold text-gray-800">
                    {project.title}
                  </h4>
                </div>
                <p className="text-gray-600 text-base">{project.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto p-8 text-center">
          <div className="text-xl italic text-gray-700 mb-6">
          &quot;We don&apos;t just manage campaigns—we manage outcomes at scale, across
            channels and continents.&quot;
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectSnapshot;
