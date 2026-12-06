import React from "react";
import { cn } from "@/lib/utils";
import { FaSearch, FaDollarSign, FaFacebook, FaPen, FaNewspaper, FaInstagram, FaCode } from "react-icons/fa";
import Image from "next/image";


function PortfolioServices() {
  const services = [
    {
      title: "SEO Services",
      description:
        "Drive long-term organic growth with our full-spectrum SEO solutions. From technical SEO to local, ecommerce, and international SEO, we help your website rank higher, faster—and sustainably.",
      // icon: <FaSearch className="w-6 h-6" />,
      icon:<Image src="/portfolio/seo.png" alt="alt" width={28} height={28} className="w-7 h-7"  />,
      features: [
        "100% white-hat SEO practices",
        "1st page ranking in 3–6 months (avg.)",
        "Custom strategies based on your business goals",
      ],
    },
    {
      title: "Google Ads / PPC Management",
      description:
        "Maximize your ad spend with precision-targeted PPC campaigns. We create, optimize, and scale high-converting Google Ads campaigns focused on lead quality and ROI.",
      // icon: <FaDollarSign className="w-6 h-6" />,
      icon:<Image src="/portfolio/google-ads.png" alt="alt" width={28} height={28} className="w-7 h-7"  />,
      features: [
        "Certified Google Ads experts",
        "Smart bidding & A/B tested ad creatives",
        "3X–5X ROI achieved for most clients",
      ],
    },
    {
      title: "Meta Ads (Facebook & Instagram)",
      description:
        "Reach and convert your audience on the world's most engaging platforms. Our creative and data-driven Meta-campaigns are built for awareness, traffic, and direct conversions.",
      // icon: <FaFacebook className="w-6 h-6" />,
      icon:<Image src="/portfolio/meta.png" alt="alt" width={28} height={28} className="w-7 h-7"  />,
      features: [
        "Custom creatives + funnel targeting",
        "Retargeting and dynamic ad strategies",
        "Proven track record in B2C & D2C growth",
      ],
    },
    {
      title: "Content Marketing",
      description:
        "Build trust, engage your audience, and improve your SEO with compelling content. From blog articles to authority guides and email copy, we align your content with your funnel.",
      // icon: <FaPen className="w-6 h-6" />,
      icon:<Image src="/portfolio/content.png" alt="alt" width={28} height={28} className="w-7 h-7"  />,
      features: [
        "100% human-written, SEO-optimised content",
        "Strategy-first approach backed by research",
        "Content calendars + performance tracking",
      ],
    },
    {
      title: "Guest Posting & Digital PR",
      description:
        "Position your brand on high-authority platforms. Our Digital PR and Guest Posting services enhance brand trust, secure backlinks, and drive referral traffic.",
      // icon: <FaNewspaper className="w-6 h-6" />,
      icon:<Image src="/portfolio/PR.png" alt="alt" width={28} height={28} className="w-7 h-7"  />,
      features: [
        "10,000+ premium publishers & bloggers",
        "Editorial placements on DA 50+ websites",
        "White-label guest posting for agencies",
      ],
    },
    {
      title: "Social Media Marketing",
      description:
        "Turn followers into brand advocates. We manage and grow your social presence across platforms like Facebook, Instagram, LinkedIn, and Twitter with engaging content and paid amplification.",
      // icon: <FaInstagram className="w-6 h-6" />,
      icon:<Image src="/portfolio/social-media.png" alt="alt" width={28} height={28} className="w-7 h-7"  />,
      features: [
        "Platform-specific strategies",
        "Community engagement + influencer marketing",
        "Monthly growth reporting",
      ],
    },
    {
      title: "Website Design & Development",
      description:
        "Your website is your digital storefront—our team ensures it's stunning, fast, and conversion-optimized. We build responsive, SEO-friendly websites on WordPress, Shopify, and custom stacks.",
      // icon: <FaCode className="w-6 h-6" />,
      icon:<Image src="/portfolio/website.png" alt="alt" width={28} height={28} className="w-7 h-7"  />,
      features: [
        "UI/UX-centric design + custom development",
        "Mobile-first, speed-optimised builds",
        "End-to-end development: design, build, QA, launch",
      ],
    },
  ];

  return (
    <div className="w-full bg-white py-12 lg:py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto">
            At W3era, we offer a complete suite of digital marketing services
            designed to grow your visibility, generate qualified leads, and
            drive measurable ROI. Our in-house experts tailor every strategy
            to match your industry, goals, and audience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative z-10">
          {services.map((service, index) => (
            <ServiceCard key={index} index={index} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
}

const ServiceCard = ({
  title,
  description,
  icon,
  features,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col border border-gray-200 py-8 px-6 m-2 relative group/service",
        "hover:shadow-lg transition-all duration-300 hover:border-blue-200",
        index % 3 === 2 ? "lg:border-r-0" : "lg:border-r",
        index < 3 ? "md:border-b" : ""
      )}
    >
      
      <div className="opacity-0 group-hover/service:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-linear-to-br/srgb from-blue-50 to-transparent pointer-events-none" />

      
      <div className="mb-4 relative z-10 text-blue">
        {icon}
      </div>

      
      <div className="text-xl font-bold mb-3 relative z-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/service:h-8 w-1 rounded-tr-full rounded-br-full bg-blue group-hover/service:bg-blue transition-all duration-200 origin-center" />
        <span className="group-hover/service:translate-x-5 translate-x-3 transition duration-200 inline-block text-gray-800">
          {title}
        </span>
      </div>

      
      <p className="text-gray-600 mb-5 relative z-10 text-base">{description}</p>

      <ul className="space-y-3 relative z-10">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <svg
              className="w-5 h-5 text-green-500 mr-2 mt-0.5 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PortfolioServices;