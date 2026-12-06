import Image from "next/image";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";

// const Button = dynamic(() => import("@/components/CommonComponent/button"));

const ContentSec2 = ({ props }: any) => {

  const pricingData = {
    title: "Flexible Pricing & Packages, Tailored to Your Business Goals",
    description:
      "Every business has different growth objectives, and our flexible SEM pricing plans are designed to match your specific needs. Whether you're focused on SEO, Google Ads, or a complete Search Engine Marketing strategy, we offer result-driven packages that deliver maximum value for your investment.",
    pricing: [
      {
        title: "SEO Packages",
        price: "Starting from $499",
        link: "https://www.w3era.com/seo/pricing/seo-packages/",
        linkText: "Explore SEO Packages",
      },
      {
        title: "Google Ads Packages",
        price: "Starting from $499",
        link: "https://www.w3era.com/ppc-services-packages/",
        linkText: "Explore Google Ads Packages",
      },
      {
        title: "Local SEO Packages",
        price: "Starting from $399",
        link: "https://www.w3era.com/seo/pricing/local-seo-packages/",
        linkText: "Explore Social Media Marketing Packages",
      },
      {
        title: "Website Development Packages",
        price: "Explore Website Design & Development Packages",
        link: "https://www.w3era.com/web-development-package/",
        linkText: "",
      },
    ],
    customPackage: {
      text: "Need custom pricing?",
      description:
        " Let’s design a custom search marketing plan that aligns with your goals.",
      cta: {
        text: "Get a Free Consultation Now",
        link: "https://meetings.hubspot.com/sakshi-jass?uuid=ae684c90-b22d-4aed-a972-4de20bef7f87",
      },
    },
    tools: {
      title: "Supercharge Your Digital Growth with W3era's Proprietary Tools",
      description:
        "Unlock the full potential of your digital marketing strategy with our advanced SEO and marketing tools. Designed to deliver data-driven insights, competitor analysis, and website optimisations, our proprietary tools empower businesses to improve rankings, boost traffic, and maximise conversions.",
      items: [
        {
          title: "SEO Audit Tool",
          description:
            "Identify and fix technical SEO issues to enhance search performance.",
          link: "https://www.w3era.com/seo-tools/",
        },
        {
          title: "Keyword Research Tool",
          description:
            "Find high-impact keywords for better organic and paid search results.",
          link: "https://www.w3era.com/seo-tools/keywords-research-tool/",
        },
        {
          title: "Competitor Analysis Tool",
          description:
            "Gain insights into competitor strategies, backlinks, and traffic sources.",
          link: "",
        },
        {
          title: "Website Speed Optimisation Tool",
          description:
            "Improve load times and Core Web Vitals for a seamless user experience.",
          link: "https://www.w3era.com/seo-tools/pagespeed-insights-checker/",
        },
        {
          title: "Backlink Checker",
          description:
            "Analyse your site's link profile and uncover new link-building opportunities.",
          link: "https://www.w3era.com/seo-tools/backlink-checker/",
        },
      ],
    },
  };



  return (
    <div className="pt-20 space-y-5">
      <div className="w-[98%] xl:w-[95%]  px-4 leading-10  contentsection1 bg-white 2xl:w-[76%] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-start font-bold text-[#333333] mb-4">
            {pricingData.title}
          </h2>
          <p className="text-[1rem] leading-6 text-start 2xl:text-[1.2rem] text-gray-600  mx-auto">
            {pricingData.description}
          </p>
        </div>

        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingData.pricing.map((item, index) => (
              <div
                key={index}
                className="bg-white py-7 px-3 flex justify-between items-center rounded-lg shadow-md hover:shadow-lg transition-shadow bg-no-repeat bg-center bg-cover bg-[url('/w3era-homepage-package-background.webp')]">
                <div>
                  <h3 className="lg:text-[1rem]! xl:text-[1rem]! 2xl:text-[1.2rem]! md:text-[1rem]! font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  {item.price && (
                    <p className="text-[#1090D0] mb-4 text-base">{item.price}</p>
                  )}
                </div>
                <div>
                  <Link
                    href={item.link}
                    aria-label={item.title}
                    className="group relative inline-flex items-center justify-center"
                  >
                    <div className="relative z-10 p-1 rounded-full">
                      <div
                        className="absolute inset-0 rounded-full bg-[#FDDCE4] opacity-80 
        group-hover:bg-[#EF1649] group-hover:opacity-100
        transition-all duration-300 ease-in-out z-0"
                      ></div>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="relative z-10 h-7 w-7 text-[#EF1649] 
        group-hover:text-white 
        transition-colors duration-300 ease-in-out"
                        fill="currentColor"
                      >
                        <path d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z" />
                      </svg>
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1090D0] p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg mb-8 sm:mb-12 md:mb-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6 mx-auto">
            {/* Text Content */}
            <div className="text-center md:text-start w-full md:w-auto">
              <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-white mb-1 sm:mb-2">
                {pricingData.customPackage.text}
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-white opacity-90 max-w-2xl md:max-w-none">
                {pricingData.customPackage.description}
              </p>
            </div>

            {/* CTA Button */}
            <div className=" md:w-auto shrink-0 mt-4 md:mt-0">
              <a
                href={pricingData.customPackage.cta.link}
                className="inline-block bg-white hover:bg-gray-50 active:bg-gray-100 text-[#EF1649] font-medium text-sm sm:text-base md:text-lg py-2 sm:py-3 px-5 sm:px-6 rounded-full transition-all duration-200 whitespace-nowrap w-full md:w-auto text-center shadow-xs hover:shadow-md"
                target="_blank"
                rel="noopener noreferrer"
              >
                {pricingData.customPackage.cta.text}
              </a>
            </div>
          </div>
        </div>

        <div className="mb-16 px-4 md:px-8">
          {props?.length > 0 && (
            <div className="flex flex-col lg:flex-row items-start gap-12">
              {/* Left Section */}
              <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-5xl font-bold text-homeblack mb-6 md:mb-10 leading-snug md:leading-none">
                  {props[0].title}
                </h2>
                <div
                  className="text-base md:text-base text-homegrey leading-relaxed md:leading-6 mb-8 md:mb-12"
                  dangerouslySetInnerHTML={{ __html: props[0].description }}
                />
                <div className="hidden lg:block">
                  <Image
                    src="/superchargeHome.webp"
                    alt="W3era proprietary SEM tools"
                    width={600}
                    height={400}
                    className="rounded-xl shadow-md"
                  />
                </div>
              </div>

              {/* Right Section */}
              <div className="lg:w-1/2 flex flex-col gap-4">
                {props[0].cards.map((tool: any) => (
                  <div
                    key={tool.id}
                    className="flex justify-start items-center gap-4 bg-white px-5 py-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-center items-center">
                      <Image
                        src={tool.icon}
                        alt={tool.icon_alt}
                        width={80}
                        height={80}
                        className="shrink-0 w-10 h-10  sm:w-8 sm:h-8 md:w-[30px] md:h-[30px] lg:w-[50px] 2xl:h-[50px]"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h3 className="lg:text-[1.1rem]! xl:text-[1.2rem]! 2xl:text-[1.3rem]! md:text-[1rem]! text-[15px]! font-semibold text-gray-900 mb-1">
                        {tool.link ? (
                          <a
                            href={tool.link}
                            className="hover:text-[#1090D0] transition-colors inline-flex items-center gap-1"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {tool.title}
                            {/* <BsArrowRightCircleFill className="ml-1 text-[#1090D0]" /> */}
                            <GoArrowRight className="ms-1" />
                          </a>
                        ) : (
                          <span>{tool.title}</span>
                        )}
                      </h3>
                      <p className="text-gray-600 text-sm md:text-base">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* <div className="w-[98%] xl:w-[95%]  px-4 text-[20px] leading-10  contentsection1 bg-white 2xl:w-[76%] mx-auto">
        <div className="flex justify-center flex-col">
          <Link href={"/seo-tools"}>
            <Button content={"Explore All Tools"} />
          </Link>
        </div>
      </div> */}
    </div>
  );
};

export default ContentSec2;
