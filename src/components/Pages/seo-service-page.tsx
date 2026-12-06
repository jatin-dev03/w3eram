import Packages from "@/components/serviceComponent/LocalizedPackages";
import Blogs from "@/components/CommonComponent/blogs";
import CommonBanner from "@/components/CommonComponent/Common-Banner";
import CustomerChoose from "@/components/CommonComponent/CustomerChoose";
import Packages1 from "@/components/CommonComponent/Packages/index";
import { default as Revenue, default as Review } from "@/components/CommonComponent/revenue";
import Choose from "@/components/Home/Choose";
import Data from "@/components/Json/Data.json";
import WebsiteReport from "@/components/OtherComponent/websiteReport";
import Other from "@/components/Pages/OtherPage";
import SeoService from "@/components/seoService";
import About from "@/components/serviceComponent/about";
import Banner from "@/components/serviceComponent/banner";
import CluthRating from "@/components/serviceComponent/cluthRating";
import Cricial from "@/components/serviceComponent/crucial";
import Engagement1 from "@/components/serviceComponent/Engagement1";
import LeadBanner from "@/components/serviceComponent/LeadBanner";
import MarketingServices from "@/components/serviceComponent/marketingServices";
import Visiblity from "@/components/serviceComponent/visiblity";
import { StyledWrapper } from "@/components/Styled";
import { BASE_URL } from "@/util/api";
import Link from "next/link";
import React, { Suspense, cache } from "react";
import { GoArrowUpRight } from "react-icons/go";
import {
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
} from "./ServiceComponents/SeoServiceDynamic";
import LazyLoading from "./LazyLoading";
import LearnMoreSidebar from "./ServiceComponents/LearnMoreSidebar";
import ContentWithLearnMore from "./ServiceComponents/ContentWithLearnMore";
import SeoServicesRedesignView from "./SeoServicesRedesign/SeoServicesRedesignView";
import ServicePageV2View from "./ServiceV2/ServicePageV2View";
import { getStaticEndpoint } from "@/lib/static-data";
import { htmlContent } from "@/util/html";
import SeoServicesComparison from "./_static_ServicePages/Seo_Services_Comparison";
import EssentialSeoTools from "./_static_ServicePages/EssentialSeoTools";
import ReadyToImproveSeo from "./_static_ServicePages/ReadyToImproveSeo";
import AiDrivenSeoApproach from "./_static_ServicePages/AiDrivenSeoApproach";

const fetchOptionalJson = async (endpoint: string) => {
  try {
    return await getStaticEndpoint(endpoint);
  } catch (error) {
    console.error(`Error loading static endpoint: ${endpoint}`, error);
    return null;
  }
};

const getClutchData = cache(async () => fetchOptionalJson("clutch/"));

const getQuickLinksData = cache(async (slug: string) =>
  fetchOptionalJson(`quick-link/slug/?slug=${slug}/`)
);

const getLocationData = cache(async (slug: string) => {
  if (!(slug.includes("seo/company") || slug.includes("seo/services"))) {
    return null;
  }

  const locationPart = slug.split("/").pop();
  const isCompany = slug.includes("seo/company");
  const endpoint = `location/seo-${isCompany ? "company" : "services"}-${locationPart}`;

  return fetchOptionalJson(endpoint);
});

const getLocationsData = cache(async (slug: string) => {
  if (!["seo/company", "seo/services"].includes(slug.replace(/\/+$/, ""))) {
    return null;
  }

  const data = await fetchOptionalJson("location/seo-company/");
  return data?.data || null;
});

async function DeferredClutchSection() {
  const cluth = await getClutchData();

  if (!cluth) {
    return null;
  }

  return (
    <div className="bg-lightblue lg:py-12 xl:py-20 ">
      <div className="w-[98%] xl:w-[95%] bg-white 2xl:w-[90%] rounded-xl lg:p-6 mx-auto ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="w-full cards-shadow rounded-xl relative">
            <CluthRating props={cluth} />
          </div>
          <div className="w-full cards-shadow rounded-xl relative ">
            <UpworkReviews />
          </div>
        </div>
      </div>
    </div>
  );
}

async function DeferredOfficeLocationsSection({ slug }: { slug: string }) {
  const locationData = await getLocationData(slug);

  if (
    locationData?.pagetype !== "city" ||
    !["Gurgaon", "Pune", "Bangalore", "Mumbai", "Noida", "Delhi"].includes(locationData?.city?.name)
  ) {
    return null;
  }

  return (
    <div className="bg-white w-full pb-4 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-lightblue rounded-xl p-6 lg:p-8 shadow-md">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-6 text-homeblack">
            Our Offices in {locationData.city.name}
          </h3>

          {locationData.city.name === "Gurgaon" && (
            <div className="space-y-4 text-center">
              <p className="text-lg font-medium">Address-1: 5th Floor, DLF Two Horizon Centre, Harizan Colony, DLF Phase 5, Sector 43, Gurugram, Haryana 122002</p>
              <p className="text-lg font-medium">Address-2: 5th floor, Blue 1 Square, Udyog Vihar Phase 4 Rd, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana 122016</p>
            </div>
          )}

          {locationData.city.name === "Pune" && (
            <p className="text-lg font-medium text-center">Address: 1st Floor, Futura, Magarpatta Rd, Kirtane Baugh, Magarpatta, Hadapsar, Pune, Maharashtra 411028</p>
          )}

          {locationData.city.name === "Bangalore" && (
            <p className="text-lg font-medium text-center">Address: WeWork Galaxy, Ground Floor, 43, Residency Rd, Residency Plaza, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560025</p>
          )}

          {locationData.city.name === "Mumbai" && (
            <p className="text-lg font-medium text-center">Address: WeWork Raheja Platinum, Ground floor, Raheja Platinum, Road, off Andheri - Kurla Road, Sag Baug, Marol, Andheri East, Mumbai, Maharashtra 400059</p>
          )}

          {locationData.city.name === "Noida" && (
            <p className="text-lg font-medium text-center">Address: WeWork Berger Delhi One, Floor 19, C-001/A2, Sector 16B, Noida, Uttar Pradesh 201301</p>
          )}

          {locationData.city.name === "Delhi" && (
            <p className="text-lg font-medium text-center">Address: Wework, Eldeco Centre, Block A, Shivalik Colony, Malviya Nagar, New Delhi, Delhi 110017</p>
          )}
        </div>
      </div>
    </div>
  );
}

async function DeferredQuickLinksSection({ slug }: { slug: string }) {
  const quicklinks = await getQuickLinksData(slug);

  if (!quicklinks) {
    return null;
  }

  return (
    <div className="QuickLinks" id="QuickLinks">
      <QuickLinks props={quicklinks?.link_category} title={quicklinks?.title} />
    </div>
  );
}

async function DeferredLocationLinksSection({ slug }: { slug: string }) {
  const [locationData, locations] = await Promise.all([
    getLocationData(slug),
    getLocationsData(slug),
  ]);

  return (
    <>
      {locationData?.pagetype === "country" && (
        <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full mb-10">
          <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
            <p className="text-homeblack font-bold text-center mb-5">
              {slug.includes("services") ? <Link href="/seo/services/usa/">Serving brands across the US</Link> : "Top SEO Companies in India"}
            </p>
            <div className="flex justify-center flex-wrap gap-4">
              {locationData.cities.map((city: any) => (
                <Link
                  key={city.id}
                  href={`/${slug.includes("services") ? "seo/services" : "seo/company"}/${city.slug.replace(
                    `seo-${slug.includes("services") ? "services" : "company"}-`,
                    ""
                  )}`}
                  className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                  bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                    text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                >
                  {city.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {locationData?.pagetype === "city" && (
        <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full mb-10">
          <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
            <p className="text-homeblack font-bold text-center mb-5">
              {slug.includes("services") ? <Link href="/seo/services/usa/">Serving brands across the US</Link> : "Top SEO Companies in India"}
            </p>
            <div className="flex justify-center flex-wrap gap-4">
              {locationData.other_cities_in_same_country.map((city: any) => (
                <Link
                  key={city.id}
                  href={`/${slug.includes("services") ? "seo/services" : "seo/company"}/${city.slug.replace(
                    `seo-${slug.includes("services") ? "services" : "company"}-`,
                    ""
                  )}`}
                  className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                  bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                    text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                >
                  {city.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {["seo/company", "seo/services"].includes(slug?.replace(/\/+$/, "")) &&
        Array.isArray(locations) &&
        locations.length > 0 && (
          <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full mb-10">
            <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
              <p className="text-homeblack font-bold text-center mb-5">
                Best SEO Company – Find Out Tops the List
              </p>
              <div className="flex justify-center flex-wrap gap-4">
                {locations.map((country: any) => (
                  <React.Fragment key={country.id}>
                    <Link
                      href={`/${country.slug.replace(/-/g, "/")}`}
                      className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                      bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                        text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                    >
                      {country.name}
                    </Link>

                    {country.cities?.map((city: any) => {
                      let path = `/${city.slug.replace(/-/g, "/")}`;

                      if (path.startsWith("/seo/services/")) {
                        const parts = path.split("/");
                        if (parts.length > 4) {
                          const cityParts = parts.slice(3);
                          path = `/${parts[1]}/${parts[2]}/${cityParts.join("-")}/`;
                        } else {
                          path = `${path}/`;
                        }
                      } else {
                        path = `${path}/`;
                      }

                      return (
                        <Link
                          key={city.id}
                          href={path}
                          className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
            bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
            text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                        >
                          {city.name}
                        </Link>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        )}
    </>
  );
}

async function SeoServicesRedesignWithData({
  data,
  cluth,
  quicklinks,
  locations,
  slug,
  breadcrumbNode,
}: any) {
  const [resolvedQuicklinks, resolvedLocations] = await Promise.all([
    quicklinks ? Promise.resolve(quicklinks) : getQuickLinksData(slug),
    Array.isArray(locations) && locations.length > 0
      ? Promise.resolve(locations)
      : getLocationsData(slug),
  ]);

  return (
    <SeoServicesRedesignView
      data={data}
      cluth={cluth}
      quicklinks={resolvedQuicklinks}
      locations={resolvedLocations}
      breadcrumbNode={breadcrumbNode}
    />
  );
}

const SerServiceIndia = ({ data, currency, cluth, slug, type, quicklinks, locations, locationData, headings }: any) => {
  const caseStudiesData = Array.isArray(data?.CaseStudies)
    ? data.CaseStudies[0]
    : data?.CaseStudies;

 const essentialSeoToolsData = data?.service_type?.find(
    (item: any) => item.servicetype_formate === "formate3"
  );

   const w3eraDrive = data?.service_type?.find(
    (item: any) => item.servicetype_formate === "formate4"
  );


  console.log("slug wise data is coming", w3eraDrive)


  const ctaClasses =
    "text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300";

  const CTAContent = ({ content }: { content: string }) => (
    <>
      <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
      </span>
      <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
        {content}
      </span>
    </>
  );

  const breadcrumbParts = slug.split("/");
  const generateBreadcrumb = breadcrumbParts.map((part: any, index: number) => {
    const path = breadcrumbParts.slice(0, index + 1).join("/");
    const isLast = index === breadcrumbParts.length - 1;
    return (
      <span key={index} className="flex items-center gap-2">
        <span>&gt;</span>
        {isLast ? (
          <span className="capitalize text-gray-500">
            {part.replace(/-/g, " ")}
          </span>
        ) : (
          <Link
            href={`/${path}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue hover:text-pink hover:underline capitalize"
          >
            {part.replace(/-/g, " ")}
          </Link>
        )}
      </span>
    );
  });

  const indiaLeadBannerMockData = {
    title: "Ready to Grow Your Local Visibility Across India?",
    description:
      "Discover how our Local SEO experts can improve your Google Business Profile, Google Maps rankings, and local search visibility across India. Get a customized Local SEO strategy designed to generate more qualified leads, calls, website visits, and long-term business growth.",
    link_text1: "Get Your Free Local SEO Consultation",
    link_url1: "contact-us/",
    trustLine:
      "Trusted by 500+ businesses • 15+ years of SEO expertise • No long-term commitment",
  };

  const isSeoServicesHub = slug?.replace(/\/+$/, "") === "seo/services";

  return (
    <>
      {type == "service" && isSeoServicesHub && (
        <Suspense
          fallback={
            <SeoServicesRedesignView
              data={data}
              cluth={cluth}
              quicklinks={quicklinks}
              locations={locations}
              breadcrumbNode={generateBreadcrumb}
            />
          }
        >
          <SeoServicesRedesignWithData
            data={data}
            cluth={cluth}
            quicklinks={quicklinks}
            locations={locations}
            slug={slug}
            breadcrumbNode={generateBreadcrumb}
          />
        </Suspense>
      )}
      {(type == "service" && !isSeoServicesHub) || type == "package" ? (
        <ServicePageV2View
          type={type}
          data={data}
          currency={currency}
          cluth={cluth}
          quicklinks={quicklinks}
          slug={slug}
          headings={headings}
          locationData={locationData}
          locations={locations}
        />
      ) : null}
      {false && type == "service" && !isSeoServicesHub && (
        <div>
          <Banner
            image={data?.image}
            title={data?.title}
            link2={data?.link_url}
            text2={data?.link_text}
            link1={"/get-a-free-quote/"}
            text1={"Get a free quote"}
            description={data?.description}
            image_alt={data?.image_alt}
            highlight_title={data?.highlight_title}
            highlight_subtitle={data?.highlight_subtitle}
            cluth={cluth}
            slug={slug}
          />


          {/* <BannerSection data={data} cluth={cluth} slugs={slug}/> */}
          {/* bread curms------------------------------------------------ */}
          <div className=" border-b border-slate-200 pb-4">
            <div className="w-[98%]  xl:w-[95%] flex gap-2 py-4 h-[50px]  item-center 2xl:w-[76%] rounded-xl lg:p-6  mx-auto">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue hover:text-pink hover:underline flex items-center"
              >
                Home
              </Link>
              <div className="flex gap-[2px] items-center">
                {generateBreadcrumb}
              </div>
            </div>
          </div>

           {/* <SeoServicesComparison/> */}


           {/* <ReadyToImproveSeo /> */}
        


          {/* {

            slug == "seo/services/uk" && (
              <>
                <LazyLoading height="420px">
                  <div className="Brands" id="Brands">
                    <Client title={data?.brands_title} props={data?.brands[0]} slug={slug} />
                  </div>
                </LazyLoading>


                {data?.service_type?.find(
                  (item: any) => item.servicetype_formate === "formate1"
                ) && (
                    <div className="Service_Section" id="Service_Section">
                      <Technique2
                        props={data.service_type.find(
                          (item: any) => item.servicetype_formate === "formate1"
                        )}
                      />
                    </div>
                  )}



                  {data?.service_card3?.some(
            (card: any) => card?.serivce_card_formate === "formate3"
          ) && (
              <div className="service_card3_f3" id="service_card3_f3">
                {data?.service_card3
                  ?.filter(
                    (card: any) => card?.serivce_card_formate === "formate3"
                  )
                  .map((filteredCard: any, index: number) => (
                    <Choose key={index} props={filteredCard} button_url={data.button_url} button_text={data.button_text} />
                  ))}
              </div>
            )}



          {!["seo/glossary"].includes(slug) && (
  <Certificate slug={slug} />
)}


<LazyLoading height="520px">
            {cluth ? (
              <div className="bg-lightblue lg:py-10 xl:py-10 ">
                <div className="w-[98%] xl:w-[95%] bg-white 2xl:w-[90%] rounded-xl lg:p-6 mx-auto ">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    <div className="w-full cards-shadow rounded-xl relative">
                      <CluthRating props={cluth} />
                    </div>
                    <div className="w-full cards-shadow rounded-xl relative ">
                      <UpworkReviews />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Suspense fallback={null}>
                <DeferredClutchSection />
              </Suspense>
            )}
          </LazyLoading>


 

               <LazyLoading height="760px">
              <div className="Testimonials" id="Testimonials">
                <ClientSays
                  title={data?.testimonial_title}
                  description={data?.testimonial_description}
                  props={data?.clients_say}
                />
              </div>
            </LazyLoading>
              
              
              



 <div className="engagementsection_s2" id="engagementsection_s2">
            {data?.engagementsection
              ?.filter((item: any) => item.section === "s2")
              .map((item: any, index: number) => (
                <LeadBanner key={index} props={item} />
              ))}
          </div>



{data?.service_type?.find(
            (item: any) => item.servicetype_formate === "formate2"
          ) && (
              <div className="Growth_Section" id="Growth_Section">
                <Technique1
                  props={data.service_type.find(
                    (item: any) => item.servicetype_formate === "formate2"
                  )}
                />
              </div>
            )}
              



{data?.service_card3?.some(
            (card: any) => card?.serivce_card_formate === "formate2"
          ) && (
              <div className="Industry" id="Industry">
                {data?.service_card3
                  ?.filter(
                    (card: any) => card?.serivce_card_formate === "formate2"
                  )
                  .map((filteredCard: any, index: number) => (
                    <IndustriesSeo
                      key={index}
                      industries={filteredCard?.card}
                      title={filteredCard?.title}
                      subtitle={filteredCard?.subtitle}
                    />
                  ))}
              </div>
            )}




 {data?.packagecategory.length > 0 && (
            <div className="Packages" id="Packages">
              <Packages
                props={data?.packagecategory}
                currency={currency}
                headtitle={data?.package_title}
                desc={data?.package_description}
                cta={data?.package_cta}
                fallbackCtaUrl={data?.button_url || data?.link_url || "/get-a-free-quote"}
                fallbackCtaText={data?.button_text || data?.link_text || "Get a Quote Now!"}
              />
            </div>
          )}

              



  <div className="engagementsection_s1" id="engagementsection_s1">
            {data?.engagementsection
              ?.filter((item: any) => item.section === "s1")
              .map((item: any, index: number) => (
                <Review cards={data.engagementcard} props={item} key={index} />
              ))}
          </div>






{quicklinks !== undefined ? (
            quicklinks ? (
              <div className="QuickLinks" id="QuickLinks">
                <QuickLinks
                  props={quicklinks?.link_category}
                  title={quicklinks?.title}
                />
              </div>
            ) : null
          ) : (
            <Suspense fallback={null}>
              <DeferredQuickLinksSection slug={slug} />
            </Suspense>
          )}





<div className="Blogs">
                <BlogNewsTabs blogs={data?.blog} news={data?.news} />
              </div>





                {data?.service_packages_faq?.card?.length > 0 && (
            <div className="Faq" id="Faq">
              <Faq
                props={data?.service_packages_faq?.card || []}
                title={data?.service_packages_faq?.title}
              />
            </div>
          )}

              </>)} */}










          {!["seo/glossary"].includes(slug)  && (
            <Certificate slug={slug} />
          )}

    
           <LazyLoading height="88px">
            <ServiceStickyMenu serviceMenu={data?.service_menu} slug={slug} />
          </LazyLoading>
    


          {/* cluth rating----------------------------------------------- */}
        
   <LazyLoading height="520px">
            {cluth ? (
              <div className="bg-lightblue lg:py-10 xl:py-10 ">
                <div className="w-[98%] xl:w-[95%] bg-white 2xl:w-[90%] rounded-xl lg:p-6 mx-auto ">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    <div className="w-full cards-shadow rounded-xl relative">
                      <CluthRating props={cluth} />
                    </div>
                    <div className="w-full cards-shadow rounded-xl relative ">
                      <UpworkReviews />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Suspense fallback={null}>
                <DeferredClutchSection />
              </Suspense>
            )}
          </LazyLoading>
       
          {/* about section  */}


       
       

            {!["seo/services/uk","seo/services/usa"].includes(slug) && (
              <div>
              {(data?.aboutservice?.title ||
                data?.aboutservice?.subtitle ||
                data?.aboutservice?.description) && (
                  <div className="About" id="About">

                    <About props={data?.aboutservice} />

                  </div>
                )}
            </div>
            )

            }

      
      





          {/* video content section ---------------------------------------------- */}

          {data?.videocontent && (
            <LazyLoading height="640px">
              <VideoSection data={data?.videocontent} />
            </LazyLoading>
          )}

          {/* Testimonial------------------------------------------------- */}
          {!["seo/glossary"
            
          ].includes(slug)  && (
            <LazyLoading height="760px">
              <div className="Testimonials" id="Testimonials">
                <ClientSays
                  title={data?.testimonial_title}
                  description={data?.testimonial_description}
                  props={data?.clients_say}
                />
              </div>
            </LazyLoading>
          )}

          {/* brands section ---------------------------------------- */}
        
        
            <LazyLoading height="420px">
              <div className="Brands" id="Brands">
                <Client title={data?.brands_title} props={data?.brands[0]} slug={slug} />
              </div>
            </LazyLoading>
   
   


          {/* case studies-----------------------------------------  */}

          {caseStudiesData?.card?.length > 0 && (
            <div className="CaseStudies" id="CaseStudies">
              <CaseStudies props={caseStudiesData} />
            </div>
          )}
          
       
       
           <div>
           {data?.packagecategory.length > 0 && (
            <div className="Packages" id="Packages">
              <Packages
                props={data?.packagecategory}
                currency={currency}
                headtitle={data?.package_title}
                desc={data?.package_description}
                cta={data?.package_cta}
               
              />
            </div>
          )}
         </div>
      
      

    




          {/* data?.CaseStudies?.card && */}
          
          

            <div >

              {data?.service_type?.find(
                (item: any) => item.servicetype_formate === "formate1"
              ) && (
                  <div className="Service_Section" id="Service_Section">
                    <Technique2
                      props={data.service_type.find(
                        (item: any) => item.servicetype_formate === "formate1"
                      )}
                    />
                  </div>
                )}
            </div>
          
          


          {/* packages-------------------------- */}

          {/* engagement section 2 can see here seo/pricing/seo-packages/ */}
         
           <div className="engagementsection_s2" id="engagementsection_s2">
            {data?.engagementsection
              ?.filter((item: any) => item.section === "s2")
              .map((item: any, index: number) => (
                <LeadBanner key={index} props={item} />
              ))}
          </div>
       

         

            <div>
{data?.service_card3?.some(
            (card: any) => card?.serivce_card_formate === "formate3"
          ) && (
              <div className="service_card3_f3" id="service_card3_f3">
                {data?.service_card3
                  ?.filter(
                    (card: any) => card?.serivce_card_formate === "formate3"
                  )
                  .map((filteredCard: any, index: number) => (
                    <Choose key={index} props={filteredCard} button_url={data.button_url} button_text={data.button_text} />
                  ))}
              </div>
            )}
            </div>
         

          {locationData?.pagetype === "city" &&
            ['Gurgaon', 'Pune', 'Bangalore', 'Mumbai', 'Noida', 'Delhi'].includes(locationData.city.name) && (
              <div className="bg-white w-full pb-4 px-4">
                <div className="max-w-6xl mx-auto">
                  <div className="bg-lightblue rounded-xl p-6 lg:p-8 shadow-md">
                    <h3 className="text-2xl lg:text-3xl font-bold text-center mb-6 text-homeblack">
                      Our Offices in {locationData.city.name}
                    </h3>

                    {locationData.city.name === "Gurgaon" && (
                      <div className="space-y-4 text-center">
                        <p className="text-lg font-medium">Address-1: 5th Floor, DLF Two Horizon Centre, Harizan Colony, DLF Phase 5, Sector 43, Gurugram, Haryana 122002</p>
                        <p className="text-lg font-medium">Address-2: 5th floor, Blue 1 Square, Udyog Vihar Phase 4 Rd, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana 122016</p>
                      </div>
                    )}

                    {locationData.city.name === "Pune" && (
                      <p className="text-lg font-medium text-center">Address: 1st Floor, Futura, Magarpatta Rd, Kirtane Baugh, Magarpatta, Hadapsar, Pune, Maharashtra 411028</p>
                    )}

                    {locationData.city.name === "Bangalore" && (
                      <p className="text-lg font-medium text-center">Address: WeWork Galaxy, Ground Floor, 43, Residency Rd, Residency Plaza, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560025</p>
                    )}

                    {locationData.city.name === "Mumbai" && (
                      <p className="text-lg font-medium text-center">Address: WeWork Raheja Platinum, Ground floor, Raheja Platinum, Road, off Andheri - Kurla Road, Sag Baug, Marol, Andheri East, Mumbai, Maharashtra 400059</p>
                    )}

                    {locationData.city.name === "Noida" && (
                      <p className="text-lg font-medium text-center">Address: WeWork Berger Delhi One, Floor 19, C-001/A2, Sector 16B, Noida, Uttar Pradesh 201301</p>
                    )}

                    {locationData.city.name === "Delhi" && (
                      <p className="text-lg font-medium text-center">Address: Wework, Eldeco Centre, Block A, Shivalik Colony, Malviya Nagar, New Delhi, Delhi 110017</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          {!locationData && (
            <Suspense fallback={null}>
              <DeferredOfficeLocationsSection slug={slug} />
            </Suspense>
          )}

          {slug == "seo/services/keywords-research" && (
            <div>
              {data?.pricing_packages?.some(
                (pkg: any) => pkg?.package_formate === "formate3"
              ) && (

                  <div className="pricing_packages" id="pricing_packages">
                    <Table props={data?.pricing_packages || []} />
                  </div>

                )}
            </div>
          )}

          {/* growth section */}

        
 <div>
           {data?.service_type?.find(
            (item: any) => item.servicetype_formate === "formate2"
          ) && (
              <div className="Growth_Section" id="Growth_Section">
                <Technique1
                  props={data.service_type.find(
                    (item: any) => item.servicetype_formate === "formate2"
                  )}
                />
              </div>
            )}
         </div>
         
          {/* <div className='service_type_f1' id='service_type_f1'>
              {
                data?.service_type[0] &&
                <Technique2 props={data?.service_type[0]} />
              }
            </div> */}
          {/* constent section 2 */}

          {data?.contentsection1?.description && (
            <ContentWithLearnMore
              description={data?.contentsection1?.description}
              tags={data?.tags || []}
            />
          )}







          {/* {["local-seo/usa", "local-seo/india", "local-seo/uk","local-seo/usa","local-seo/uk","local-seo/india","local-seo/services/usa","local-seo/services/india","local-seo/services/uk"].includes(slug) && (

     <LeadBanner    props={indiaLeadBannerMockData}  />

    )} */}

          <div
            className="engagementsection_s3  border-lightblue"
            id="engagementsection_s3"
          >
            {data?.engagementsection
              ?.filter((item: any) => item.section === "s3")
              .map((item: any, index: number) => (
                <Engagement1 key={index} props={item} />
              ))}
          </div>



          {data?.contentsection2?.description && (
            <div className="flex flex-col md:flex-row md:items-start   xl:w-[95%] 2xl:w-[80%] mx-auto px-6 py-10 lg:py-10">

              {/* LEFT CONTENT */}
              <StyledWrapper className="w-full flex-1 min-w-0">
                <div
                  className="text-[20px] leading-10 contentsection2 bg-white"
                  id="contentsection2"
                  dangerouslySetInnerHTML={htmlContent(data?.contentsection2?.description)}
                />
              </StyledWrapper>

              {/* RIGHT SIDEBAR */}
              {!data?.contentsection1?.description && (
                <aside className="hidden md:block md:w-[280px] lg:w-[320px] xl:w-[340px] shrink-0">
                  <LearnMoreSidebar tags={data?.tags || []} />
                </aside>
              )}

            </div>

          )}

          {/* content section 1-------------------------------------------- */}
          {/* content secttion 3---------------------- */}
          {data?.contentsection3?.description && (
            <StyledWrapper>
              <div
                className=" text-[20px] leading-10  contentsection3 bg-white  xl:w-[95%] 2xl:w-[80%] mx-auto px-6 py-5 lg:py-10"
                id="contentsection3"
                dangerouslySetInnerHTML={htmlContent(data?.contentsection3?.description)}
              />
            </StyledWrapper>
          )}


          {essentialSeoToolsData && (
            <div className="Service_Section" id="Essential_Tools_Section">
              <EssentialSeoTools data={essentialSeoToolsData} />
            </div>
          )}

           {w3eraDrive && (
            <div className="Service_Section" id="Ai_Driven_Approach_Section">
               <AiDrivenSeoApproach  data={w3eraDrive}/>
            </div>
          )}

       




















          {/* about service data ------------------------------- */}

          {data?.service_card2.length > 0 && (
            <div className="service_card2" id="service_card2">
              <MarketingServices props={data?.service_card2[0]} />
            </div>
          )}

          {slug != "seo/services/keywords-research" && (
            <div>
              {data?.pricing_packages?.some(
                (pkg: any) => pkg?.package_formate === "formate3"
              ) && (
                  <div className="pricing_packages" id="pricing_packages">
                    <Table props={data?.pricing_packages || []} />
                  </div>
                )}
            </div>
          )}

          {data?.service_card3?.some(
            (card: any) => card?.serivce_card_formate === "formate1"
          ) && (
              <div className="service_card3_f1" id="service_card3_f1">
                {data?.service_card3
                  ?.filter(
                    (card: any) => card?.serivce_card_formate === "formate1"
                  )
                  .map((filteredCard: any, index: number) => (
                    // <Choose key={index} props={filteredCard} />
                    <MarketingServices key={index} props={filteredCard} />
                  ))}
              </div>
            )}

          {data?.service_card1.length > 0 && (
            <div className="service_card1" id="service_card1">
              <SeoService props={data?.service_card1[0]} />
            </div>
          )}

          {/* add 19) table type here */}
         
            <div className="engagementsection_s1" id="engagementsection_s1">
            {data?.engagementsection
              ?.filter((item: any) => item.section === "s1")
              .map((item: any, index: number) => (
                <Review cards={data.engagementcard} props={item} key={index} />
              ))}
          </div>
          




      
           <div>
           {data?.service_card3?.some(
            (card: any) => card?.serivce_card_formate === "formate2"
          ) && (
              <div className="Industry" id="Industry">
                {data?.service_card3
                  ?.filter(
                    (card: any) => card?.serivce_card_formate === "formate2"
                  )
                  .map((filteredCard: any, index: number) => (
                    <IndustriesSeo
                      key={index}
                      industries={filteredCard?.card}
                      title={filteredCard?.title}
                      subtitle={filteredCard?.subtitle}
                    />
                  ))}
              </div>
            )}
         </div>
     

      

           <div>
           {data?.service_packages_faq?.card?.length > 0 && (
            <div className="Faq" id="Faq">
              <Faq
                props={data?.service_packages_faq?.card || []}
                title={data?.service_packages_faq?.title}
              />
            </div>
          )}
         </div>
       



          {!["local-seo/usa", "local-seo/india", "local-seo/uk", "local-seo-usa", "local-seo-usa", "local-seo-usa", "local-seo/services/usa", "local-seo/services/uk", "local-seo/services/india"].includes(slug) && (

            <LazyLoading height="360px">
              <NewsLetter />
            </LazyLoading>

          )}



          {/* <LazyLoading height="360px">
              <NewsLetter />
            </LazyLoading> */}

            <div>
            {quicklinks !== undefined ? (
            quicklinks ? (
              <div className="QuickLinks" id="QuickLinks">
                <QuickLinks
                  props={quicklinks?.link_category}
                  title={quicklinks?.title}
                />
              </div>
            ) : null
          ) : (
            <Suspense fallback={null}>
              <DeferredQuickLinksSection slug={slug} />
            </Suspense>
          )}
        </div>

      



          {
            ![
              "local-seo/usa",
              "local-seo/india",
              "local-seo/uk",
              "local-seo-uk",
              "local-seo-usa",
              "local-seo-india",
               "local-seo/services/usa",
              "local-seo/services/uk",
              "local-seo/services/india",

            ].includes(slug) && (
              <div className="Blogs">
                <BlogNewsTabs blogs={data?.blog} news={data?.news} />
              </div>
            )
          }

          {/* {showPopup &&
            // slug?.includes("services") &&
            // locationData?.city?.slug === "travel-seo" && (f typeof countryMockData;
            slug === "seo/services/travel-seo" && (
                <motion.div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-9999"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setShowPopup(false)}
                >
                    <motion.div
                        className="relative bg-white rounded-2xl shadow-2xl p-0 overflow-hidden w-full max-w-[680px]"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute mr-4 -right-3 bg-white shadow-lg w-10 h-10 flex items-center justify-center rounded-full text-gray-800 text-xl hover:rotate-90 hover:bg-gray-100 transition-all"
                            onClick={() => setShowPopup(false)}
                            aria-label="Close Popup"
                        >
                            x
                        </button>
                        <Image
                            src="/Exclusive-Marketing.webp"
                            alt="Exclusive Marketing Offer"
                            width={680}
                            height={500}
                            priority
                        />
                    </motion.div>
                </motion.div>
            )} */}


          {slug === "seo/services/travel-seo" && <PopUp />}


          {locationData?.pagetype === "country" && (
            <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full mb-10">
              <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
                <p className="text-homeblack font-bold text-center mb-5">
                  {/* {`Top ${slug.includes("services") ? "SEO Companies" : "SEO Companies"
                      } in ${locationData.country.name}`} */}
                  {slug.includes("services") ? <Link href="/seo/services/usa/">Serving brands across the US</Link> : "Top SEO Companies in India"}
                </p>
                <div className="flex justify-center flex-wrap gap-4">
                  {locationData.cities.map((city: any) => (
                    <Link
                      key={city.id}
                      href={`/${slug.includes("services")
                        ? "seo/services"
                        : "seo/company"
                        }/${city.slug.replace(
                          `seo-${slug.includes("services") ? "services" : "company"
                          }-`,
                          ""
                        )}`}
                      className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                        bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                          text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {locationData?.pagetype === "city" && (
            <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full mb-10">
              <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
                <p className="text-homeblack font-bold text-center mb-5">
                  {/* {`Top ${slug.includes("services") ? "SEO Companies" : "SEO Companies"
                      } in ${slug.includes("services") ? "USA" : "India"}`} */}
                  {slug.includes("services") ? <Link href="/seo/services/usa/">Serving brands across the US</Link> : "Top SEO Companies in India"}
                </p>
                <div className="flex justify-center flex-wrap gap-4">
                  {locationData.other_cities_in_same_country.map(
                    (city: any) => (
                      <Link
                        key={city.id}
                        href={`/${slug.includes("services")
                          ? "seo/services"
                          : "seo/company"
                          }/${city.slug.replace(
                            `seo-${slug.includes("services") ? "services" : "company"
                            }-`,
                            ""
                          )}`}
                        className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                        bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                          text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                      >
                        {city.name}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {["seo/company", "seo/services"].includes(slug?.replace(/\/+$/, "")) &&
            Array.isArray(locations) &&
            locations.length > 0 && (
              <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full mb-10">
                <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
                  <p className="text-homeblack font-bold text-center mb-5">
                    Best SEO Company – Find Out Tops the List
                  </p>
                  <div className="flex justify-center flex-wrap gap-4">
                    {locations?.map((country: any) => (
                      <React.Fragment key={country.id}>
                        <Link
                          href={`/${country.slug.replace(/-/g, "/")}`}
                          className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                            bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                              text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                        >
                          {country.name}
                        </Link>

                        {country.cities?.map((city: any) => {
                          let path = `/${city.slug.replace(/-/g, "/")}`;

                          if (path.startsWith("/seo/services/")) {
                            const parts = path.split("/");
                            if (parts.length > 4) {
                              const cityParts = parts.slice(3);
                              path = `/${parts[1]}/${parts[2]}/${cityParts.join(
                                "-"
                              )}/`;
                            } else {
                              path = `${path}/`;
                            }
                          } else {
                            path = `${path}/`;
                          }
                          return (
                            <Link
                              key={city.id}
                              href={path}
                              className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                  bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                  text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                            >
                              {city.name}
                            </Link>
                          );
                        })}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}
          {!locationData && !locations && (
            <Suspense fallback={null}>
              <DeferredLocationLinksSection slug={slug} />
            </Suspense>
          )}
        </div>
      )}
      {false && type == "package" && (
        <div className="w-full">
          <CommonBanner
            title={data?.title}
            status={"true"}
            description={data?.description}
            image={data?.image}
            image_alt={data?.image_alt}
            btntext={data?.link_text}
            btnlink={data?.link_url}
          />
          {/* {
              data?.packagecategory.length > 0 &&
              <div className='Packages'>
                <Packages props={data?.packagecategory} />
              </div>
            } */}
          {data?.clients_say && <ClientSays props={data?.clients_say} />}
          <div className="w-full bg-blue py-10 text-white!  lg:py-16">
            <div className=" md:w-[75%] mx-auto xl:w-[50%]">
              <p className=" text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]">
                Get A Top Rank on Google Search Results, Qualified Leads and
                Increased Sales
              </p>
              <div className="flex flex-wrap mt-8 justify-center gap-4">
                <Link href="/get-a-free-quote" target="_blank" rel="noopener noreferrer" className={ctaClasses}>
                  <CTAContent content="Get a Quote Now!" />
                </Link>
                {/* <Link href="/get-a-free-strategy-review"></Link> */}
                <Link href="/get-a-free-strategy-review" target="_blank" rel="noopener noreferrer" className={ctaClasses}>
                  <CTAContent content="Analyse your Website for Free!" />
                </Link>
              </div>
            </div>
          </div>
          {data?.contentsection1?.description && (
            <div className="w-full mx-auto xl:w-[95%] contentsection1  2xl:w-[80%] flex flex-col gap-4 px-6  py-12">
              <StyledWrapper>
                <div
                  className=""
                  dangerouslySetInnerHTML={htmlContent(data?.contentsection1?.description)}
                />
              </StyledWrapper>
            </div>
          )}
          {data?.packagecard1.card?.length > 0 && (
            <Visiblity props={data?.packagecard1} />
          )}
          <Revenue props={Data.revenue} cards={Data.revenue.cards} />
          {data?.service_packages_faq?.title &&
            data?.service_packages_faq?.card?.length > 0 && (
              <div className="Faq">
                <Faq
                  props={data?.service_packages_faq?.card}
                  title={data?.service_packages_faq?.title}
                />
              </div>
            )}
          <WebsiteReport />
          <div className="Choose">
            <CustomerChoose />
          </div>
          {slug == "keywords-research" &&
            data?.pricing_packages?.some(
              (pkg: any) => pkg?.package_formate === "formate3"
            ) && (
              <div className="pricing_packages" id="pricing_packages">
                <Table props={data?.pricing_packages || []} />
              </div>
            )}
          {data?.our_package.length > 0 && (
            <Packages1 props={data?.our_package} />
          )}

          {data?.packagecard2.card?.length > 0 && (
            <Cricial props={data?.packagecard2} />
          )}
          <div className="bg-blue text-white w-full py-12 lg:py-16">
            <div className=" mx-auto w-full md:w-[75%] lg:w-[55%]">
              <p className=" text-[28px] leading-tight md:leading-normal mb-4 md:text-[38px] font-semibold text-center">
                Want to know the SEO score of your website for free?
              </p>
              <p className="text-[18px] text-center leading-[21px]">
                Try our free Website Analyzer Tool that will show you the SEO
                report. In this report, you will discover whether your website
                is optimized for the keywords you have used.
              </p>
              <div className="flex justify-center items-center mt-9">
                <Link href={"/get-a-free-quote"} className={ctaClasses}>
                  <CTAContent content="Get a Free SEO Report" />
                </Link>
              </div>
            </div>
          </div>
          {quicklinks && (

            <QuickLinks
              props={quicklinks?.link_category}
              title={quicklinks?.title}
            />

          )}
          <Blogs props={data?.blog} />
        </div>
      )}
      {type == "other_pages" && <Other other={data} />}
    </>
  );
};
export default SerServiceIndia;
