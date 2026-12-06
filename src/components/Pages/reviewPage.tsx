import { fetchMeta } from "@/app/action";
import { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/CommonComponent/header";
import Navbar from "@/components/CommonComponent/navbar";
import { BASE_URL } from "@/util/api";
import dynamic from "next/dynamic";
const DownNavbar = dynamic(
  () => import("@/components/CommonComponent/DownNavbar")
);
const Footer = dynamic(() => import("@/components/CommonComponent/footer"));
import CommonBanner from "@/components/CommonComponent/Common-Banner";
import { getStaticEndpoint } from "@/lib/static-data";
import CluthRating from "@/components/serviceComponent/cluthRating";
import { HiOutlineArrowTopRightOnSquare } from "react-icons/hi2";
import Slider from "@/components/case-studyComponent/reviewCard";
import HearClientSay from "@/components/case-studyComponent/Hear_client_say";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import Certificate from "@/components/Home/Certificate";
import Button from "@/components/CommonComponent/button";
import Card from "@/components/case-studyComponent/cards"

async function SchemaScript() {
  const metaData = await fetchMeta("/");
  const schemaData = metaData?.scripts[0].content;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}

async function getCaseStudyData() {
  return getStaticEndpoint('case-study/').catch(() => null);
}

const data = [
  {
    image: "/case-study/review1.webp",
    link: "/case-study/review2.webp",
  },
  {
    image: "/case-study/review2.webp",
    link: "/case-study/review2.webp",
  },
  {
    image: "/case-study/review3.webp",
    link: "https://www.ambitionbox.com/reviews/w3era-reviews",
  },
];
export default async function Home({ cluth, reviewData }: any) {

  const caseStudyData = await getCaseStudyData();

  return (
    <>
      <Suspense fallback={null}>
        <SchemaScript />
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      <CommonBanner
        title={"W3era Reviews – See What Our Clients Say About Us"}
        description={
          "Trusted by Global Brands & Businesses for Over 15 Years. At W3era, we take pride in delivering exceptional digital marketing services that drive measurable results for 10,000+ clients worldwide."
        }
        image={"/case-study/review-banner.webp"}
      />
      <div className="">
        <div className="mt-10 sm:mt-0 lg:py-12 xl:py-16 w-[98%] bg-[url('/case-study/background-review.webp')] gap-5 xl:w-[95%] px-6 xl:px-4 2xl:w-[80%] bg-no-repeat bg-center mx-auto">
          <h2 className="text-center text-homeblack">
            Verified Reviews from <br /> Top Platforms
          </h2>
          <p className="text-center text-homegrey">
            We believe in transparency. That’s why we proudly showcase reviews
            from trusted platforms like:
          </p>
          <div className="flex flex-col md:flex-row mt-8 gap-4 items-center md:items-center">
            <div className="w-full md:flex-1 rounded-lg">
              <Image
                src="/case-study/overall-rating.webp"
                className="object-cover h-auto w-full"
                height={426}
                width={746}
                alt="tick"
              />
            </div>

            <div className="w-full md:flex-1 grid grid-cols-2 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((elem: any, index: number) => (
                <div
                  className="flex justify-center items-center bg-white shadow-sm rounded-lg min-h-[100px] sm:min-h-[120px] md:min-h-[137px]"
                  key={index}
                >
                  <Image
                    src={`/case-study/rating${elem}.webp`}
                    className="object-contain"
                    height={120}
                    width={120}
                    alt={`rating ${elem}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className=" lg:py-12 xl:py-20">
        <Certificate />
      </div>
      <div className="bg-lightblue lg:py-12 xl:py-20">
        <div className="w-[98%] xl:w-[95%]   bg-white 2xl:w-[76%]  rounded-xl  lg:p-6  CluthRating mx-auto">
          <CluthRating props={cluth} />
        </div>
      </div>
      {/* <Slider props={reviewData} /> */}
      <Slider />
      <div className="w-full mx-auto xl:w-[95%] 2xl:w-[80%] px-6 py-12">
        {caseStudyData.case_study?.map((section: any, index: number) => (
          <Card key={index} props={section} />
        ))}
      </div>
      <HearClientSay props={reviewData} />
      <div className="bg-grey lg:py-12 xl:py-16">
        <div className="w-[98%] gap-5 xl:w-[95%]  flex justify-between  px-6 xl:px-4 2xl:w-[80%]    lg:p-6 mx-auto">
          <div>
            <h2 className="text-homeblack ">
              Why Clients Love Working with W3era
            </h2>
            <div className="flex items-start gap-4 mt-3">
              <Image
                src="/case-study/Group.webp"
                className="mt-2"
                height={32}
                width={32}
                alt="tick"
              />
              <div>
                <h3 className="text-homeblack">Proven Results</h3>
                <p className="text-homegrey">
                  10,000+ clients served, 3,500+ active campaigns running.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mt-3">
              <Image
                src="/case-study/Group.webp"
                className="mt-2"
                height={32}
                width={32}
                alt="tick"
              />
              <div>
                <h3 className="text-homeblack">Global Reach</h3>
                <p className="text-homegrey">
                  Worked with businesses in the USA, UK, India, Australia, UAE,
                  and beyond.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mt-3">
              <Image
                src="/case-study/Group.webp"
                className="mt-2"
                height={32}
                width={32}
                alt="tick"
              />
              <div>
                <h3 className="text-homeblack">Data-Driven Strategies</h3>
                <p className="text-homegrey">
                  Every campaign is backed by research & analytics.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mt-3">
              <Image
                src="/case-study/Group.webp"
                className="mt-2"
                height={32}
                width={32}
                alt="tick"
              />
              <div>
                <h3 className="text-homeblack">Dedicated Support</h3>
                <p className="text-homegrey">
                  Our experts ensure seamless communication and measurable
                  results.
                </p>
              </div>
            </div>
          </div>
          <div className="w-1/2">
            <Image
              src="/case-study/why-review.webp"
              className="mt-2"
              height={561}
              width={630}
              alt="tick"
            />
          </div>
        </div>
      </div>
      <div className=" lg:py-12 xl:py-20 my-6">
        <div className="w-[98%] xl:w-[95%] 2xl:w-[76%] border border-blue bg-white rounded-xl p-4 md:p-6 lg:p-10 mx-auto CluthRating">
          <h2 className="text-homeblack text-center text-lg sm:text-xl md:text-2xl">
            Leave Your Review & Share Your Experience
          </h2>
          <p className="text-homegrey text-center text-sm sm:text-base mt-2">
            We value your feedback! If you’ve worked with us, please share your
            review on Google, Clutch, or Trustpilot.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {data.map((elem, index) => (
              // <Link href={elem?.link} key={index} className="w-full flex justify-center sm:w-auto">
                <div key={index} className="bg-white w-full sm:min-w-[250px] max-w-[300px] py-3 px-4 flex justify-around items-center gap-2 rounded-full text-blue hover:text-pink shadow-lg transition duration-300">
                  <div  className="w-14 sm:w-20 h-auto shrink-0">
                    <Image
                      src={elem?.image}
                      height={60}
                      width={80}
                      alt="tick"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  {/* <HiOutlineArrowTopRightOnSquare className="text-2xl font-semibold" /> */}
                </div>
              // </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-linear-to-r/srgb from-blue-600 to-blue-800 py-16 px-4 sm:px-6 lg:px-8">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
    <div className="flex items-center justify-center">
      <Image
        src="/case-study/review_last.webp"
        alt="Digital Marketing Help"
        width={447}
        height={347}
        className="object-cover"
      />
    </div>

    <div className="relative w-full flex flex-col justify-center pl-5">
    <div className="flex items-start space-x-4">
    <div className="w-1 bg-[#D4ECF7] h-full"></div>

      <div className="space-y-4 ml-4">
        <h2 className="text-2xl sm:text-3xl font-semibold! leading-10! text-gray-800">
          Need help <br /> with digital marketing?
        </h2>

        <div className="pt-5">
        <Button target="_blank" href={'/contact-us'}
            content="Contact Us today!"
          />
        </div>
      </div>
      </div>
    </div>
  </div>
</div>

      <Footer />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const metaData = await fetchMeta("/home");
    // console.log(metaData);
    return {
      title:
        metaData?.title ||
        "W3era® | Performance Driven Digital Marketing Company",
      description:
        metaData?.description ||
        "A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.",
      keywords: metaData?.keywords || "",
      openGraph: metaData?.openGraph
        ? {
            title: metaData.openGraph.title,
            description: metaData.openGraph.description,
            type: metaData.openGraph.type,
            url: metaData.openGraph.url,
            siteName: metaData.openGraph.siteName,
            // msapplication-TileImage:metaData.icons.apple,
            images: metaData.openGraph.images?.map((image: any) => ({
              url: image?.url,
              width: parseInt(image?.width),
              height: parseInt(image?.height),
              alt: image?.alt,
            })),
            locale: metaData.openGraph.locale,
            authors: metaData.openGraph.authors || [],
            publishedTime: metaData.openGraph.publishedTime || "",
          }
        : undefined,
      robots: {
        index: metaData?.robots?.index ?? false,
        follow: metaData?.robots?.follow ?? false,
      },
      // icons: metaData?.icons
      //   ? {
      //     // icon: metaData.icons.icon,
      //     icon: [
      //       {
      //         url: metaData.icons.icon,
      //         sizes: "32x32",
      //         type: "image/png",
      //       },
      //       {
      //         url: metaData.icons.icon,
      //         sizes: "192x192",
      //         type: "image/png",
      //       },
      //     ],
      //     shortcut: metaData.icons.shortcut,
      //     apple: metaData.icons.apple,
      //     // other: [
      //     //   {
      //     //     rel: "msapplication-TileImage",
      //     //     url: metaData.icons.apple,
      //     //   },
      //     // ],
      //   }
      //   : undefined,
      twitter: metaData?.twitter
        ? {
            card: metaData.twitter.card,
            title: metaData.twitter.title,
            description: metaData.twitter.description,
            creator: metaData.twitter.creator,
            images: metaData.twitter.images,
          }
        : undefined,
    };
  } catch (error) {
    // //console.error('Error fetching meta data:', error);
    return {
      title: "W3era® | Performance Driven Digital Marketing Company",
      description:
        "A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.",
    };
  }
}
