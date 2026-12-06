import React from "react";
import DownNavbar from "@/components/CommonComponent/DownNavbar";
import Header from "@/components/CommonComponent/header";
import Navbar from "@/components/CommonComponent/navbar";
import Link from "next/link";
import "@/components/Pages/ServiceV2/serviceV2.css";
import ServiceHeroV2 from "@/components/Pages/ServiceV2/ServiceHeroV2";
import ClientTrustV2 from "@/components/v2/ClientTrustV2";
import ServiceProofAndContentV2 from "@/components/Pages/ServiceV2/ServiceProofAndContentV2";
import LocalSeoCountries from "../Components/localSeoCountries";
import LocalSeoMap from "../Components/localseo";
import LocalSeoSolutions from "../Components/localSeoSolutions";
import LocalSeoStrategy from "../Components/localSeoStrategy";
import LocalSeoProcess from "../Components/localSeoProcess";
import DeferredFooter from "@/components/CommonComponent/DeferredFooter";
import type { Metadata } from "next";
import { fetchMeta } from "@/app/action";

const localSeoMockApi = {
  blog: [
    {
      title: "Local SEO Cost in New York – What Businesses Should Expect?",
      summary:
        "Understand the expected cost of local SEO services for businesses competing in New York.",
      slug_link: "cost-of-local-seo-services-in-new-york",
      blog_date: "2025-08-04",
      read_time: "5 min read",
      image: "/blog/defaultImage.webp",
      image_alt: "Local SEO service cost in New York",
      category: { name: "Local SEO", category_slug: "local-seo" },
    },
    {
      title: "Local SEO Cost in New York – What Businesses Should Expect?",
      summary:
        "Explore local SEO pricing insights and what businesses should expect when planning their budget.",
      slug_link: "ecommerce-seo-services-usa",
      blog_date: "2025-08-04",
      read_time: "5 min read",
      image: "/blog/defaultImage.webp",
      image_alt: "Local SEO cost expectations for businesses",
      category: { name: "Local SEO", category_slug: "local-seo" },
    },
    {
      title:
        "Top 150 Local SEO Citation Sites for USA Businesses in 2026 (Free & Verified)",
      summary:
        "Discover 150 free and verified citation sites that help USA businesses improve local visibility.",
      slug_link: "local-seo-citations-usa",
      blog_date: "2025-11-12",
      read_time: "5 min read",
      image: "/blog/defaultImage.webp",
      image_alt: "Top local SEO citation sites for USA businesses",
      category: { name: "Local SEO", category_slug: "local-seo" },
    },
  ],
  news: [
    {
      title: "Google Expands Local Search Features",
      summary:
        "New local search features give businesses more ways to showcase services and connect with customers.",
      slug_link: "google-expands-local-search-features",
      blog_date: "2026-07-30",
      image: "/blog/defaultImage.webp",
      image_alt: "Google local search feature update",
      category: { name: "Google Updates", category_slug: "google-updates" },
    },
    {
      title: "AI Is Changing Local Search Discovery",
      summary:
        "AI-powered results are reshaping how nearby customers discover and compare local businesses.",
      slug_link: "ai-changing-local-search-discovery",
      blog_date: "2026-07-21",
      image: "/blog/defaultImage.webp",
      image_alt: "AI changes in local search discovery",
      category: { name: "Industry News", category_slug: "industry-news" },
    },
    {
      title: "Mobile Local Searches Continue to Rise",
      summary:
        "Recent search trends highlight the growing importance of fast, mobile-friendly local experiences.",
      slug_link: "mobile-local-searches-continue-to-rise",
      blog_date: "2026-07-11",
      image: "/blog/defaultImage.webp",
      image_alt: "Mobile local search trends",
      category: { name: "Search Trends", category_slug: "search-trends" },
    },
  ],
  // location_links: {
  //   title: "Explore Local SEO Services by Country",
  //   locations: [
  //     { name: "Local SEO Services in USA", slug: "usa" },
  //     { name: "Local SEO Services in UK", slug: "uk" },
  //     { name: "Local SEO Services in India", slug: "india" },
  //     { name: "Local SEO Services in Canada", slug: "canada" },
  //     { name: "Local SEO Services in Australia", slug: "australia" },
  //     { name: "Local SEO Services in UAE", slug: "uae" },
  //   ],
  // },
  package_title: "Local SEO Packages Designed for Every Stage of Business Growth",
  package_description:
    "<p>Whether you&#39;re a small local business, a growing multi-location brand, or an enterprise organization, our Local SEO packages are designed to match your business goals, competitive landscape, and target markets. Each plan combines Google Business Profile optimization, local keyword research, citation management, Google Maps SEO, reputation management, location page optimization, and ongoing performance reporting to help improve local visibility and generate qualified leads.</p>",
  packagecategory: [
    {
      title: "Local SEO Features",
      card: [
        {
          title: "Google Business Profile Optimization",
          basic_type: "true",
          advance_type: "true",
          professional_type: "true",
          premium_type: "true",
        },
        {
          title: "Target Locations",
          basic_type: "1",
          advance_type: "3",
          professional_type: "5",
          premium_type: "10+",
        },
        {
          title: "Local Keyword Tracking",
          basic_type: "10",
          advance_type: "25",
          professional_type: "50",
          premium_type: "100",
        },
        {
          title: "Citation Building",
          basic_type: "10",
          advance_type: "20",
          professional_type: "35",
          premium_type: "50",
        },
        {
          title: "Review & Reputation Strategy",
          basic_type: "false",
          advance_type: "true",
          professional_type: "true",
          premium_type: "true",
        },
        {
          title: "Location Page Optimization",
          basic_type: "false",
          advance_type: "1 Page",
          professional_type: "3 Pages",
          premium_type: "Custom",
        },
        {
          title: "Local Link Building",
          basic_type: "false",
          advance_type: "false",
          professional_type: "true",
          premium_type: "true",
        },
        {
          title: "Performance Reporting",
          basic_type: "Monthly",
          advance_type: "Monthly",
          professional_type: "Biweekly",
          premium_type: "Custom",
        },
      ],
    },
    {
      title: "Content & Authority",
      card: [
        {
          title: "Local Keyword Research",
          basic_type: "10 Keywords",
          advance_type: "25 Keywords",
          professional_type: "50 Keywords",
          premium_type: "Custom",
        },
        {
          title: "Location-Focused Content",
          basic_type: "false",
          advance_type: "1 Content",
          professional_type: "2 Contents",
          premium_type: "4 Contents",
        },
        {
          title: "Google Business Profile Posts",
          basic_type: "2 / Month",
          advance_type: "4 / Month",
          professional_type: "8 / Month",
          premium_type: "Custom",
        },
        {
          title: "Local Competitor Analysis",
          basic_type: "1 Competitor",
          advance_type: "3 Competitors",
          professional_type: "5 Competitors",
          premium_type: "Custom",
        },
        {
          title: "Local Backlink Outreach",
          basic_type: "false",
          advance_type: "false",
          professional_type: "true",
          premium_type: "true",
        },
        {
          title: "Schema Markup",
          basic_type: "Basic",
          advance_type: "Local Business",
          professional_type: "Advanced",
          premium_type: "Custom",
        },
      ],
    },
    {
      title: "Reporting & Support",
      card: [
        {
          title: "Local Ranking Report",
          basic_type: "Monthly",
          advance_type: "Monthly",
          professional_type: "Biweekly",
          premium_type: "Weekly",
        },
        {
          title: "Google Business Profile Insights",
          basic_type: "true",
          advance_type: "true",
          professional_type: "true",
          premium_type: "true",
        },
        {
          title: "Call & Conversion Tracking",
          basic_type: "false",
          advance_type: "Basic",
          professional_type: "Advanced",
          premium_type: "Custom",
        },
        {
          title: "Dedicated SEO Specialist",
          basic_type: "false",
          advance_type: "true",
          professional_type: "true",
          premium_type: "true",
        },
        {
          title: "Strategy Consultation",
          basic_type: "Quarterly",
          advance_type: "Bi-monthly",
          professional_type: "Monthly",
          premium_type: "Custom",
        },
        {
          title: "Email Support",
          basic_type: "true",
          advance_type: "true",
          professional_type: "Priority",
          premium_type: "Priority",
        },
      ],
    },
  ],
  case_studies: {
    title: "Local SEO Success Stories",
    description:
      "<p>Explore how focused Local SEO strategies can improve visibility, customer actions, and lead generation for different business types.</p>",
    card: [
      {
        content:
          "<h3>Multi-Location Healthcare Business</h3><p><strong>Challenge:</strong> The business struggled with inconsistent listings and limited Google Maps visibility across its locations.</p><p><strong>Strategy:</strong> We optimized each Google Business Profile, corrected local citations, improved location pages, and introduced a structured review strategy.</p><ul><li>Stronger visibility across target locations</li><li>More calls and direction requests</li><li>Improved consistency across business listings</li></ul>",
      },
      {
        content:
          "<h3>Local Home Services Company</h3><p><strong>Challenge:</strong> The company was not ranking for high-intent searches in its primary service areas.</p><p><strong>Strategy:</strong> We completed a Local SEO audit, mapped service-area keywords, strengthened on-page content, and built relevant local authority signals.</p><ul><li>Higher rankings for local service keywords</li><li>Growth in qualified organic enquiries</li><li>Improved Google Maps presence</li></ul>",
      },
      {
        content:
          "<h3>Regional Retail Brand</h3><p><strong>Challenge:</strong> Store pages were competing with each other and customers were finding outdated business information.</p><p><strong>Strategy:</strong> We rebuilt the location structure, standardized business data, optimized store profiles, and created localized content for each market.</p><ul><li>Better visibility for individual stores</li><li>More website visits from local searches</li><li>Improved customer engagement with store profiles</li></ul>",
      },
    ],
    content:
      "<p>Every campaign is tailored to the client’s locations, competition, audience, and measurable business goals.</p>",
  },
  testimonial_title: "Real Local SEO Success Stories from Businesses We Helped Grow",
  testimonial_description:
    "<p>See how businesses across different industries have improved their Google Business Profile performance, Google Maps visibility, local search rankings, and qualified lead generation through customized Local SEO strategies designed around their unique goals and target markets.</p>",
  clients_say: {
    cards: [
      {
        thumbnail: "https://img.youtube.com/vi/Hpskk_Skn_8/hqdefault.jpg",
        video: "https://www.youtube.com/watch?v=Hpskk_Skn_8",
        thumbnail_alt: "Local SEO client review",
        description:
          "W3era helped us dominate Google Maps and Local Search. Within a few months, our business became significantly more visible in our service area, leading to more phone calls, website visits, and qualified customer enquiries.",
        card1_title: "3X",
        card1_content: "Local Visibility",
        card2_title: "62%",
        card2_content: "More Qualified Leads",
      },
      {
        thumbnail: "https://img.youtube.com/vi/IrqY0OOj3Nk/hqdefault.jpg",
        video: "https://www.youtube.com/watch?v=IrqY0OOj3Nk",
        thumbnail_alt: "Multi-location Local SEO client review",
        description:
          "Their Local SEO strategy completely transformed our online presence. From optimizing our Google Business Profile to improving local keyword rankings, we now attract more high-intent customers every month.",
        card1_title: "45%",
        card1_content: "Organic Traffic Growth",
        card2_title: "38%",
        card2_content: "Increase in Local Leads",
      },
      {
        thumbnail: "https://img.youtube.com/vi/heha5zqgZ40/hqdefault.jpg",
        video: "https://www.youtube.com/watch?v=heha5zqgZ40",
        thumbnail_alt: "Google Business Profile client review",
        description:
          "The W3era team optimized our citations, Google Business Profile, and location pages while providing transparent reporting throughout the campaign. Our local rankings and customer enquiries continue to grow.",
        card1_title: "Top 3",
        card1_content: "Google Maps Rankings",
        card2_title: "4.9",
        card2_content: "Average Client Rating",
      },
    ],
  },
  contentsection3: {
    description:
      "<h2>Our Proven Local SEO Process for Sustainable Business Growth</h2><p>Every Local SEO campaign starts with knowing your business. You also need to understand your customers and local competition. We check your website and Google Business Profile. We also look at location pages, local citations, reviews, search visibility, and target service areas. This helps us spot key opportunities for big impact.Using these insights, we develop a customized Local SEO strategy tailored to your business goals.</p><p> Optimize your Google Business Profile. Boost visibility on Google Maps. Keep citations consistent. Focus on local keywords that matter. Improve content for your location. Use technical SEO fixes. Build strong local authority signals.Local SEO is an ongoing process, not a one-time task. We check rankings. We look at campaign performance. We refine our strategies. We adjust to changes in Google&#39;s local search. This keeps our visibility strong. It helps us get qualified leads and grow our business.</p>",
  },
  contentsection1: {
    description:
      "<h2>How Our Local SEO Strategy Improves Google Search & Maps Visibility</h2><p>Strong Local SEO visibility depends on how clearly Google understands your business, services, location, and reputation. Our strategy focuses on the key local signals that influence visibility across Google Search, Google Maps, and the Local Pack.</p>",
  },
  tags: [
    {
      id: 1,
      tag: "H2",
      title: "Google Maps SEO",
      page: "seo",
      category: { category_slug: "services" },
      slug_link: "google-maps-seo",
    },
    {
      id: 2,
      tag: "H2",
      title: "Google Business Profile Management",
      page: "seo",
      category: { category_slug: "services" },
      slug_link: "gmb-management",
    },
    {
      id: 3,
      tag: "H2",
      title: "Local Citation Building",
      page: "seo",
      category: { category_slug: "services" },
      slug_link: "citation-submissions",
    },
  ],
  engagementsection_s3: {
    title: "Ready to Win More Local Customers?",
    description:
      "<p>Talk to our Local SEO specialists and get a strategy tailored to your locations, competition, and growth goals.</p>",
    link_text1: "Talk to a Local SEO Expert",
    link_url1: "/contact-us/",
    link_text2: "Get a Free SEO Audit",
    link_url2: "get-a-free-seo-audit/",
  },
  banner: {
    image: "/images/Vikas_bharia.webp",
    image_alt: "Local SEO services by W3Era",
    title:
      "Local SEO Services That Grow Your Local Visibility,Rankings & Revenue",
    description:
      "<p>W3Era provides Local SEO services that help businesses improve visibility across Google Search, Google Maps, the Local Pack, and Google Business Profile. Our strategies strengthen key local signals such as location relevance, local keywords, citations, reviews, and localized content.</p><p class=\"mt-4\">We build tailored Local SEO strategies around your business, service areas, industry, and local competition—helping you attract more qualified local customers, calls, enquiries, website visits, and in-person opportunities.</p>",
    
    link_url: "https://www.w3era.com/contact-us/",
    link_text: "Book Strategy Call ",
    highlight_title: "3X",
    highlight_subtitle: "More Local Visibility",
  },
  breadcrumb: [{ label: "Local SEO" }],
  quicklinks: {
    title: "Explore Local SEO Resources",
    link_category: [
      {
        category: "Local SEO Services",
        card: [
          {
            title: "Google Maps SEO",
            link: "seo/services/google-maps-seo/",
          },
          {
            title: "Google Business Profile Management",
            link: "seo/services/gmb-management/",
          },
          {
            title: "Local Citation Building",
            link: "seo/services/citation-submissions/",
          },
        ],
      },
      {
        category: "SEO Solutions",
        card: [
          {
            title: "Local SEO Audit",
            link: "seo/services/seo-audit/",
          },
          {
            title: "Professional SEO Services",
            link: "professional-seo-services/",
          },
          {
            title: "Get a Free SEO Audit",
            link: "get-a-free-seo-audit/",
          },
        ],
      },
      {
        category: "Local SEO by Country",
        card: [
          {
            title: "Local SEO Services in USA",
            link: "local-seo/services/usa/",
          },
          {
            title: "Local SEO Services in UK",
            link: "local-seo/services/uk/",
          },
          {
            title: "Local SEO Services in India",
            link: "local-seo/services/india/",
          },
        ],
      },
    ],
  },
  engagementsection: {
    title: "Ready to Grow Your Business with Local SEO?",
    description:
      "<p>Want to improve your Google Business Profile? Need to rank higher on Google Maps? Looking to attract local customers or expand your business? Our Local SEO specialists can build a strategy just for you. Let&#39;s turn local search visibility into measurable traffic, leads, and long-term business growth.</p>",
    link_url1: "/get-a-free-quote/",
    link_text1: "Start Your Local SEO Campaign",
  },
  engagementcard: [
    {
      title: "15+",
      description: "Years of Local SEO Experience",
      image: "/images/revenue1.svg",
    },
    {
      title: "500+",
      description: "Businesses Helped Grow",
      image: "/images/revenue2.svg",
    },
    {
      title: "95%",
      description: "Client Retention Rate",
      image: "/images/revenue3.svg",
    },
   
  ],
  service_packages_faq: {
    title: "Frequently Asked Questions",
    card: [
      {
        title: "What do Local SEO services include?",
        description:
          "<p>Local SEO services improve your visibility across Google Search, Google Maps, and Google Business Profile by combining local keyword research, Google Business Profile optimization, Google Maps SEO, citation management, review management, location page optimization, LocalBusiness schema implementation, technical SEO, and ongoing performance tracking. Together, these strategies help businesses attract qualified local customers and improve local search rankings.</p>",
      },
      {
        title: "How do Local SEO services improve Google Maps rankings?",
        description:
          "<p>Google Maps rankings improve through optimized Google Business Profiles, accurate business information, consistent citations, positive customer reviews, location relevance, proximity signals, and local authority. A complete Google Maps SEO strategy increases your chances of appearing in Google&#39;s Local Pack and location-based search results.</p>",
      },
      {
        title: "Why is Google Business Profile important for Local SEO?",
        description:
          "<p>Google Business Profile is one of the strongest local ranking signals used by Google. A fully optimized profile with accurate business information, services, categories, photos, reviews, and regular updates helps improve visibility in Google Search and Google Maps while increasing customer trust and engagement.</p>",
      },
      {
        title: "What are local citations, and why do they matter?",
        description:
          "<p>Local citations are online mentions of your business name, address, and phone number (NAP) across trusted business directories and local websites. Consistent citations strengthen business credibility, improve local relevance, and help search engines verify your business information, supporting stronger local search rankings.</p>",
      },
      {
        title: "How long does it take to see results from Local SEO?",
        description:
          "<p>Most businesses begin seeing measurable improvements within three to six months. Results depend on factors such as competition, website authority, Google Business Profile optimization, citation quality, target locations, and the overall strength of your Local SEO strategy.</p>",
      },
      {
        title: "What is the difference between Local SEO and traditional SEO?",
        description:
          "<p>Traditional SEO focuses on improving visibility at a national or global level, while Local SEO targets customers searching within specific cities, neighborhoods, or service areas. Local SEO places greater emphasis on Google Business Profile optimization, Google Maps visibility, local citations, customer reviews, and location-specific content.</p>",
      },
      {
        title: "Can Local SEO help businesses with multiple locations?",
        description:
          "<p>Yes. Multi-location businesses benefit from Local SEO through individually optimized Google Business Profiles, dedicated location pages, consistent citation management, localized content, and market-specific optimization that improves visibility across every business location.</p>",
      },
      {
        title: "Which businesses benefit the most from Local SEO?",
        description:
          "<p>Local SEO benefits any business serving customers in specific geographic areas, including restaurants, healthcare providers, law firms, real estate agencies, contractors, home service businesses, retailers, educational institutions, franchises, and multi-location organizations.</p>",
      },



       {
        title: "How do I choose the right Local SEO company?",
        description:
          "<p>Choose a Local SEO company with proven experience in Google Business Profile optimization, Google Maps SEO, citation management, technical SEO, transparent reporting, and measurable business results. A reliable agency should build customized strategies based on your business goals, target locations, and competitive landscape.</p>",
      },
       {
        title: "Why should I invest in Local SEO instead of relying only on paid advertising?",
        description:
          "<p>Paid advertising generates traffic only while campaigns are active, whereas Local SEO builds long-term visibility across Google Search and Google Maps. A strong Local SEO strategy helps businesses generate sustainable organic traffic, qualified leads, customer enquiries, and long-term growth without depending entirely on advertising spend.</p>",
      },
    ],
  },
  local_seo_solutions: {
    heading:
      "<h2>Our Local SEO Solutions</h2><p>End-to-end Local SEO services to improve your local visibility and grow your business.</p>",
    cards: [
      {
        icon: "/service-img/icon1.svg",
        icon_alt: "Google Business Profile optimization",
        content:
          "<h3>Google Business Profile Optimization</h3><p>Optimize your profile to rank higher and attract more customers.</p>",
        link: "https://www.w3era.com/seo/services/gmb-management/",
      },
      {
        icon: "/service-img/icon2.svg",
        icon_alt: "Google Maps SEO",
        content:
          "<h3>Google Maps SEO</h3><p>Improve rankings in Google Maps and local search results.</p>",
        link: "https://www.w3era.com/seo/services/google-maps-seo/",
      },
      {
        icon: "/service-img/icon3.svg",
        icon_alt: "Local citation building",
        content:
          "<h3>Local Citation Building</h3><p>Build accurate citations and maintain NAP consistency.</p>",
        link: "https://www.w3era.com/seo/services/citation-submissions/",
      },
      {
        icon: "/service-img/icon1.svg",
        icon_alt: "Local SEO audit",
        content:
          "<h3>Local SEO Audit</h3><p>Find ranking issues, local gaps, and growth opportunities.</p>",
        link: "https://www.w3era.com/seo/services/seo-audit/",
      },
      {
        icon: "/service-img/icon2.svg",
        icon_alt: "Local keyword research",
        content:
          "<h3>Local Keyword Research</h3><p>Find high-intent keywords that attract nearby customers.</p>",
        link: "https://www.w3era.com/contact-us/",
      },
      {
        icon: "/service-img/icon3.svg",
        icon_alt: "Review and reputation management",
        content:
          "<h3>Review &amp; Reputation Management</h3><p>Generate positive reviews and manage your reputation.</p>",
        link: "https://www.w3era.com/contact-us/",
      },
      {
        icon: "/service-img/icon1.svg",
        icon_alt: "Local link building",
        content:
          "<h3>Local Link Building</h3><p>Earn relevant local backlinks and improve authority.</p>",
        link: "https://www.w3era.com/contact-us/",
      },
      {
        icon: "/service-img/icon2.svg",
        icon_alt: "Multi-location SEO",
        content:
          "<h3>Multi-Location SEO</h3><p>Optimize every location for stronger local visibility.</p>",
        link: "https://www.w3era.com/contact-us/",
      },
    ],
    button_text: "View All Local SEO Services",
    button_url: "/contact-us/",
  },
  why_choose_w3era: {
    title: "Why Businesses Choose W3era as Their Local SEO Partner",
    description:
      "<p>Businesses choose W3era. We offer Local SEO skills. Our execution is clear. You can measure the results. We improve Google Business Profiles and boost visibility on Google Maps. We build local authority and generate qualified leads. Our team creates Local SEO strategies just for you. These strategies fit your goals, target areas, and competition.</p>",
    card: [
      {
        title: "15+ Years of Local Search Experience",
        description:
          "<p>With over 15 years of digital marketing expertise, we&#39;ve helped businesses improve local visibility, strengthen Google Business Profile performance, and achieve sustainable growth through proven Local SEO strategies.</p>",
        icon: "/portfolio/15-year.png",
        icon_alt: "15 plus years of Local SEO experience",
      },
      {
        title: "Dedicated Local SEO Specialists",
        description:
          "<p>Work with experienced Local SEO professionals who understand Google Business Profile optimization, Google Maps SEO, local ranking factors, citation management, and location-based search behavior.</p>",
        icon: "/portfolio/leader.png",
        icon_alt: "Dedicated Local SEO specialists",
      },
      {
        title: "Transparent Reporting & Performance Tracking",
        description:
          "<p>Track every stage of your Local SEO campaign with detailed reporting on keyword rankings, Google Maps performance, local traffic, conversions, phone calls, and business growth.</p>",
        icon: "/portfolio/seo_suggestion.png",
        icon_alt: "Transparent Local SEO reporting",
      },
      {
        title: "Data-Driven Local SEO Strategies",
        description:
          "<p>Every campaign is built using local keyword research, competitor analysis, search intent, customer behavior, and location-specific opportunities to maximize long-term local visibility.</p>",
        icon: "/homePageIcons/Data-Driven Strategies.png",
        icon_alt: "Data-driven Local SEO strategy",
      },
      {
        title: "Customized Strategies for Every Business",
        description:
          "<p>Whether you&#39;re a local business, franchise, service-area company, or multi-location brand, we create Local SEO campaigns aligned with your industry, service areas, and business objectives.</p>",
        icon: "/portfolio/flxible.png",
        icon_alt: "Proven Local SEO results",
      },
      {
        title: "Focused on Rankings, Leads & Business Growth",
        description:
          "<p>Our goal goes beyond improving rankings. We help businesses generate qualified local traffic, increase customer enquiries, improve conversion opportunities, and achieve measurable business growth.</p>",
        icon: "/homePageIcons/Collaboration%20%26%20Growth.png",
        icon_alt: "Custom Local SEO plans",
      },
    ],
  },
  clutch_reviews: [
    {
      rating: 5,
      review:
        "W3era helped us improve our local rankings and generate more qualified customer enquiries.",
      position: "Local Business Owner",
    },
    {
      rating: 5,
      review:
        "The team delivered a clear Local SEO strategy with transparent reporting and measurable growth.",
      position: "Marketing Manager",
    },
    {
      rating: 4.9,
      review:
        "Our Google Maps visibility and local organic traffic improved significantly after working with W3era.",
      position: "Multi-Location Business Owner",
    },
  ],
  countries: {
    heading:
      "<h2>Local SEO Services Tailored for Different Markets</h2><p>Every country searches in its own way. Local ranking factors are different. Customer expectations vary. Competition looks different too. Our Local SEO strategies match each market. They help businesses increase Google Business Profile visibility. They also improve Google Maps rankings and local search performance. This leads to more qualified leads in their areas. Check out our country-specific Local SEO solutions. Discover the strategy that fits your target market best.</p>",
    cards: [
      {
        flag: "🇺🇸",
        country: "USA",
        image: "/local-seo/usa.webp",
        image_alt: "Local SEO Services in USA",
        content:
          "<h3>Local SEO Services in USA</h3><p>Improve your Google Business Profile visibility. Rank better on Google Maps. Build a stronger local search presence. Get more qualified customers in cities and service areas across the U.S.</p>",
        slug: "usa",
        link_url: "https://www.w3era.com/local-seo/services/usa/",
      },
      {
        flag: "🇬🇧",
        country: "UK",
        image: "/local-seo/uk.webp",
        image_alt: "Local SEO Services in UK",
        content:
          "<h3>Local SEO Services in UK</h3><p>Increase your visibility on Google Search and Maps. Attract more local customers in England, Scotland, Wales, and Northern Ireland. Use custom Local SEO strategies to help you.</p>",
        slug: "uk",
        link_url: "https://www.w3era.com/local-seo/services/uk/",
      },
      {
        flag: "🇮🇳",
        country: "India",
        image: "/local-seo/india.webp",
        image_alt: "Local SEO Services in India",
        content:
          "<h3>Local SEO Services in India</h3><p>Connect with more local customers. Enhance your Google Business Profile. Boost your local rankings. Grow your business in major cities and regional markets across India.</p>",
        slug: "india",
        link_url: "https://www.w3era.com/local-seo/services/india/",
      },
    ],
  },
  why_choose: {
    title: "Complete Local SEO Solutions Designed to Strengthen Every Part of Your Local Search Presence",
    description:
      "<p>Every business has local search challenges. They must improve their Google Business Profile. They should boost Google Maps rankings. Managing citations is important. They also need a strong online reputation. Many businesses expand to new locations. Our Local SEO solutions mix technical skills with smart strategies. We also focus on ongoing tweaks. This helps businesses gain local visibility. It attracts the right customers and leads to lasting growth. We make custom Local SEO strategies for every type of business. This covers single locations, service-area companies, franchises, and multi-location brands. Our plans fit your goals and target areas. They also consider your competition.</p>",
    card: [
      {
        title: "Google Maps SEO",
        description:
          "<p>Improve your visibility in Google Maps, the Local Pack, and location-based search results through location optimization, proximity signals, relevance improvements, and authority building.</p>",
        icon: "/service-img/google-maps-seo.svg",
        icon_alt: "Google Maps SEO map pin",
        cta_text: "Learn More",
        cta_url: "https://www.w3era.com/seo/services/google-maps-seo/",
      },
      {
        title: "Google Business Profile Management",
        description:
          "<p>Optimize your Google Business Profile to improve business information, categories, services, photos, reviews, and customer engagement while increasing local search visibility.</p>",
        icon: "/service-img/google-business-profile.svg",
        icon_alt: "Google Business Profile storefront",
        cta_text: "Learn More",
        cta_url: "https://www.w3era.com/seo/services/gmb-management/",
      },
      {
        title: "Citation Submission Services",
        description:
          "<p>Build and manage accurate business citations, maintain NAP consistency, and strengthen local authority across trusted business directories and local platforms.</p>",
        icon: "/service-img/citation-submission.svg",
        icon_alt: "Citation submission checklist",
        cta_text: "Learn More",
        cta_url: "https://www.w3era.com/seo/services/citation-submissions/",
      },
     
      {
        title: "Local SEO Packages",
        description:
          "<p>Explore customized Local SEO packages designed for startups, local businesses,franchises, multi-location companies, and growing brands looking to improve local rankings and customer acquisition.</p>",
        icon: "/service-img/local-seo-packages.svg",
        icon_alt: "Local SEO service package",
        cta_text: "Learn More",
        cta_url: "https://www.w3era.com/seo/pricing/local-seo-packages/",
      }
    ],
  },

  package_lead_banner: {
    image: "/blog/blog-banner-left.webp",
    image_alt: "Local SEO website optimization illustration",
    title: "Not Sure Which Local SEO Package Fits Your Business?",
    description:
      "<p>Every business has different goals, competition levels, and service areas. Our Local SEO specialists will evaluate your website, Google Business Profile, competitors, and local search opportunities before recommending the right strategy for your business.</p>",
    link_url1: "get-a-free-quote/",
    link_text1: "Get Your Free Local SEO Quote",
  },

  lead_banner: {
    title: "Ready to Grow Your Local Search Visibility?",
    description:
      "<p>Want to improve your Google Business Profile? Need to rank higher on Google Maps? Looking to attract more local customers or expand your services? Our Local SEO experts can create a plan just for you. Let’s make a tailored Local SEO plan. This will attract qualified leads, boost local rankings, and support lasting business growth.</p>",
    link_url1: "contact-us/",
    link_text1: "Get Your Free Local SEO Consultation",
    // link_url2: "/contact-us/",
    // link_text2: "Talk to an Expert",
  },
  process:
    '<h2>Our Proven Local SEO Process</h2><p>A strategic process that delivers higher local rankings and maximum results.</p><div class="process-scroll"><ol><li><span>01</span><strong>Local SEO Audit</strong></li><li><span>02</span><strong>Competitor Research</strong></li><li><span>03</span><strong>Keyword Research</strong></li><li><span>04</span><strong>GBP Optimization</strong></li><li><span>05</span><strong>Citation Building</strong></li><li><span>06</span><strong>On-Page Optimization</strong></li><li><span>07</span><strong>Review Strategy</strong></li><li><span>08</span><strong>Link Building</strong></li><li><span>09</span><strong>Reporting &amp; Analysis</strong></li></ol></div><a href="#process-details">View Process in Detail</a>',
  about: {
    content:
      "<h2>What Is Local SEO & Why Is It Essential for Business Growth?</h2><p>Local SEO is the process of improving your business & visibility in location-based search results across Google Search, Google Maps, and Google Business Profile. It helps businesses connect with nearby customers who are actively searching for their products or services, increasing qualified traffic, phone calls, store visits, and leads from their target service areas.Today&#39;s customers expect to find businesses quickly when searching for services in their city or neighborhood. Whether they&#39;re looking for a nearby restaurant, dentist, law firm, home service provider, or retail store, Google prioritizes businesses with strong local relevance, accurate business information, positive reviews, and optimized local signals.</p><p>Local SEO helps your business appear where it matters most—Google Search, the Local Pack, Google Maps, and other location-based search results. An effective Local SEO strategy combines Google Business Profile optimization, location-specific keyword targeting, local citations, on-page optimization, reputation management, and technical SEO to improve visibility and attract high-intent local customers.</p><p>At W3era, we create customized Local SEO strategies designed to help businesses strengthen their local presence, improve search rankings, and generate consistent leads from the areas they serve.</p>",
  },
  service_menu: [
    {
      card: [
        { title: "About", section_choice: "About" },
        { title: "Services", section_choice: "local-seo-solutions" },
        { title: "Locations", section_choice: "Locations" },
        { title: "Strategy", section_choice: "Strategy" },
        { title: "Process", section_choice: "Process" },
        { title: "Clients", section_choice: "Clients" },
        { title: "Testimonials", section_choice: "Testimonials" },
        { title: "FAQ", section_choice: "Faq" },
      ],
    },
  ],
  brands_title: "<h2>Trusted by Businesses Across Industries Worldwide</h2>",
  brands: [
    {
      cards: [
        {
          image: "/clients/w3era-client-vodafone-idea.avif",
          image_alt: "Client brand logo 1",
        },
        {
          image: "/clients/w3era-client-s.avif",
          image_alt: "Client brand logo 2",
        },
        {
          image: "/clients/w3era-client-pidilite.avif",
          image_alt: "Client brand logo 3",
        },
        {
          image: "/clients/w3era-client-mp-birla-group.avif",
          image_alt: "Client brand logo 4",
        },
        {
          image: "/clients/w3era-client-kristina-derby-consulting.avif",
           image_alt: "Client brand logo 5",
        },
        {
          image: "/clients/w3era-client-brake-world.avif",
            image_alt: "Client brand logo 6",
        },
        {
          image: "/clients/w3era-client-asian-paints.avif",
            image_alt: "Client brand logo 7",
        },
        {
          image: "/clients/w3era-client-ashiana.avif",
            image_alt: "Client brand logo 8",
        },
        {
          image: "/clients/w3era-client-bajaj.avif",
           image_alt: "Client brand logo 9",
        },
        {
          image: "/clients/w3era-client-voltas.avif",
           image_alt: "Client brand logo 10",
        },
      ],
    },
  ],
};

const getLocalSeoMockData = async () => localSeoMockApi;



export default async function LocalSeoPage() {
  const data = await getLocalSeoMockData();
  const slug: string = "local-seo";

  const breadcrumb = (
    <>
      <Link href="/" className="text-[#1090D0] hover:underline font-medium">
        Home
      </Link>
      {data.breadcrumb.map((item, idx) => (
        <React.Fragment key={item.label}>
          <span aria-hidden="true" className="text-slate-400">
            /
          </span>
          <span
            className={
              idx === data.breadcrumb.length - 1
                ? "capitalize text-[#333333] font-medium"
                : "capitalize text-[#535353]"
            }
          >
            {item.label}
          </span>
        </React.Fragment>
      ))}
    </>
  );

  const brandCards = (data.brands?.[0] as any)?.cards ?? (data.brands?.[0] as any)?.card;
  const apiClients = Array.isArray(brandCards)
    ? brandCards.map((c: any) => ({
        image: c.image,
        image_alt: c.image_alt || "W3Era Client",
      }))
    : undefined;

  return (
    <>
      <Header />
      <DownNavbar />
      <Navbar />

      <div className="w3-svc-root">
        <main id="main-content">
          <ServiceHeroV2
            title={data.banner.title}
            description={data.banner.description}
            badgeText="Local SEO & Google Maps Specialists"
            primaryCtaLabel="Get a Free Audit"
            primaryCtaHref="#service-proposal-form"
            secondaryCtaLabel={data.banner.link_text || "Book Strategy Call"}
            secondaryCtaHref={data.banner.link_url || "/get-a-free-quote/"}
            trustPoints={[
              "3X More Local Visibility",
              "Google Business Profile Experts",
              "50+ Countries Served",
            ]}
            breadcrumb={breadcrumb}
          />

          <ClientTrustV2 apiClients={apiClients} />

          <LocalSeoMap data={data.about} />

          <LocalSeoSolutions props={data.why_choose} />

          <div id="Locations">
            <LocalSeoCountries
              heading={data.countries.heading}
              cards={data.countries.cards}
            />
          </div>

          <div id="Strategy">
            <LocalSeoStrategy description={data.contentsection1.description} />
          </div>

          <div id="Process">
            <LocalSeoProcess description={data.contentsection3.description} />
          </div>

          <ServiceProofAndContentV2
            cluth={data.clutch_reviews}
            quicklinks={data.quicklinks}
            faqData={{
              title: data.service_packages_faq.title,
              cards: data.service_packages_faq.card,
            }}
            slug={slug}
          />
        </main>
      </div>

      <DeferredFooter />
    </>
  );
}
export async function generateMetadata(): Promise<Metadata> {
  const slug = "local-seo/services";

  try {
    const metaData = await fetchMeta(slug);

    return {
      title: metaData?.title || "Local SEO Services | W3era",
      description:
        metaData?.description ||
        "W3era provides Local SEO services that improve Google Business Profile visibility, Google Maps rankings, and local search performance.",
      keywords: metaData?.keywords || "",
      openGraph: metaData?.openGraph
        ? {
            type: metaData.openGraph.type || "website",
            title: metaData.openGraph.title || metaData?.title || "",
            description:
              metaData.openGraph.description || metaData?.description || "",
            url: metaData.openGraph.url || "",
            siteName: metaData.openGraph.siteName || "W3era",
            images:
              metaData.openGraph.images?.map((image: any) => ({
                url: image?.url || "",
                width: parseInt(image?.width) || undefined,
                height: parseInt(image?.height) || undefined,
                alt: image?.alt || "",
              })) || [],
            locale: metaData.openGraph.locale || "",
            authors: metaData.openGraph.authors || [],
            publishedTime: metaData.openGraph.publishedTime || "",
          }
        : undefined,
      robots: {
        index: metaData?.robots?.index ?? false,
        follow: metaData?.robots?.follow ?? false,
      },
      icons: metaData?.icons
        ? {
            icon: [
              {
                url: metaData.icons.icon,
                sizes: "32x32",
                type: "image/png",
              },
              {
                url: metaData.icons.icon,
                sizes: "192x192",
                type: "image/png",
              },
            ],
            shortcut: metaData.icons.shortcut,
            apple: metaData.icons.apple,
          }
        : undefined,
      twitter: metaData?.twitter
        ? {
            card: metaData.twitter.card || "summary_large_image",
            title: metaData.twitter.title || metaData?.title || "",
            description:
              metaData.twitter.description || metaData?.description || "",
            creator: metaData.twitter.creator || "",
            images: metaData.twitter.images || "",
          }
        : undefined,
      alternates: {
        canonical: "https://www.w3era.com/local-seo/services/",
      },
    };
  } catch {
    return {
      title: "W3era® | Performance Driven Digital Marketing Company",
      description:
        "A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.",
    };
  }
}
