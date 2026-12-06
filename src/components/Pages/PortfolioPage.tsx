import Link from 'next/link';
import { BASE_URL } from '@/util/api';
import Footer from '@/components/CommonComponent/footer';
import Header from '@/components/CommonComponent/header';
import Navbar from '@/components/CommonComponent/navbar';
import DownNavbar from '@/components/CommonComponent/DownNavbar';
import Button from '@/components/CommonComponent/button';
import PortfolioFilter from '@/components/OtherComponent/ClientComponent/PortfolioFilter';
import W3eraAtAGlance from '@/components/OtherComponent/W3eraAtAGlance';
import Portfolio_client from '@/components/OtherComponent/Portfolio_client';
import Image from 'next/image';
import CluthRating from "@/components/serviceComponent/cluthRating";
import { Review } from '@/Data/portfolio'
import { testimonials } from '@/Data/portfolio'
import { why_choose } from '@/Data/portfolio'
import { awards } from '@/Data/awards'
import { Recognitions } from '@/Data/awards'
import CaseStudies from "@/components/serviceComponent/case-studies";
import TestimonialCard from '@/components/OtherComponent/testimonialCard'
import IndustryPortfolio from '@/components/OtherComponent/IndustryPortfolio'
import Portfolio_employee from '@/components/OtherComponent/Portfolio_employee'
import Technique2 from '@/components/serviceComponent/Technique2'
import Choose from "@/components/Home/Choose";
import W3eraSEOTools from '@/components/OtherComponent/W3eraSEOTools';
import W3eraAcademy from '@/components/OtherComponent/W3eraAcademy';
import DigitalGrowthCTA from '@/components/OtherComponent/DigitalGrowthCTA';
import Portfolio_Services from '@/components/OtherComponent/portfolio_Services';
import Portfolio_help from '@/components/OtherComponent/Portfolio_help';
import ProjectSnapshot from '@/components/OtherComponent/ProjectSnapshot';
import Portfoilo_KeyMetrics from '@/components/OtherComponent/Portfoilo_KeyMetrics';
import Portfoilo_cover from '@/components/OtherComponent/Portfoilo_cover';


async function getPortfolio() {
  const res = await fetch(`${BASE_URL}portfolio/`,
     { cache: 'force-cache' }
    );
  if (!res.ok) {
    throw new Error('Failed to fetch portfolio data');
  }
  return res.json();
}

export default async function PortfolioPage() {
  const portfolio = await getPortfolio();

  // console.log(portfolio,"jjjk");

  const caseStudyData = portfolio.find((item: any) => item.title === "PPC")?.CaseStudies?.[0] || null;

  const GrowthData = portfolio.find((item: any) => item.title === "PPC")?.Growth_Section?.[0] || null;

  const SeoToolData = portfolio.find((item: any) => item.title === "PPC")?.Service_Card2 || null;

  const DepartmentData = portfolio.find((item: any) => item.title === "PPC")?.Service_Card1 || null;

  const IndustryData = portfolio.find((item: any) => item.title === "PPC")?.Service_Card3 || null;

  const EmployeeData = portfolio.find((item: any) => item.title === "PPC")?.ouremployees || null;

  return (
    <div>
      <div className="w-full">
        <Header />
        <DownNavbar />
        <Navbar />
       <Portfoilo_cover/>

<div className="mt-10 ">
        <div className="lg:py-12 xl:py-16 w-[98%] bg-[url('/case-study/background-review.webp')] bg-no-repeat bg-center gap-5 xl:w-[95%] px-6 xl:px-4 2xl:w-[80%]     mx-auto">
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
      <div className=" bg-lightblue lg:py-12 xl:py-20">
      <div className="w-[98%] xl:w-[95%]   bg-white 2xl:w-[76%]  rounded-xl  lg:p-6  CluthRating mx-auto">
        <CluthRating props={Review}/>
        </div>
      </div>
      <div  className='lg:py-12 xl:py-20'>
                    <div className='w-full lg:w-[95%] 2xl:w-[77%] mx-auto'>
                        <h2 className='text-center text-homeblack my-10'>{awards.title}</h2>
                        <div className="grid grid-cols-1  sm:grid-cols-2  gap-8 p-6">
                            {awards?.cards?.map((award: any, index: number) => (
                                <div key={index} className=" rounded-xl bg-grey group hover:shadow-sm hover:border-t hover:border-slate-200 hover:bg-white duration-300  p-8 flex flex-col items-start">
                                    <div className='flex justify-between w-full'>
                                        <Image height={74} width={85} src={award.image} alt={award.title} className=" w-auto mb-4 duration-300 group-hover:-translate-y-3" />
                                        <Image height={43} width={90} src={'/awards/awards6.webp'} alt={award.title} className=" w-auto mb-4" />
                                    </div>
                                    <h3 className=" text-[22px] !lg:text-[26px] font-semibold">{award.title}</h3>
                                    <div className=" text-homeblack mt-2 font-semibold text-[18px]">
                                        Awarded by: <span className='text-blue'>{award.awarded}</span>
                                    </div>
                                    <p className="text-[18px] text-homegrey mt-2">{award.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='bg-grey py-16 '>
                        <div className='w-full lg:w-[95%] px-3 mb-8 2xl:w-[77%] mx-auto'>
                            <h2 className='text-center text-homeblack'>{Recognitions?.title}</h2>
                            <p className='text-center text-homegrey'>{Recognitions.description}</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 w-full lg:w-[95%] 2xl:w-[77%] mx-auto">
                            {Recognitions?.cards.map((cert, index) => (
                                <div key={index} className=" rounded-xl mb-10 group relative hover:shadow-md p-6 mt-12 bg-white flex flex-col items-start">
                                    <div className='absolute bg-white flex justify-center group-hover:-translate-y-3 group-hover:shadow-2xl duration-300 items-center  p-5 min-w-[128px] h-[79px]   
                            rounded-lg border-lightblue border-[3px] -top-10 '>
                                        <Image
                                            src={cert.image}
                                            alt={cert.title}
                                            width={57}
                                            height={62}
                                            className=" w-fit"
                                        />
                                    </div>
                                    <h3 className="text-lg font-semibold mt-12">{cert.title}</h3>
                                    <p className=" text-[18px] text-gray-600 mt-2">{cert.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
      </div>
      <div className=" lg:py-12 xl:py-20">
        <W3eraAtAGlance/>
      </div>

      <div>
        <Portfolio_help/>
      </div>

      <div>
        <Portfolio_Services/>
      </div>

      <div>
        <ProjectSnapshot/>
      </div>

      <div>
        <Portfoilo_KeyMetrics/>
      </div>

      {/* our client  */}
      <div>
        <Portfolio_client/>
      </div>

      <div>
      {caseStudyData && <CaseStudies props={caseStudyData} />}
      </div>

      <div className="lg:py-12 xl:py-20 py-10">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 text-center">Our Web Development Portfolio </h2>
          <PortfolioFilter initialPortfolio={portfolio} />
      </div>

      <div>
        <TestimonialCard props={testimonials}/>
      </div>

      <div>
        <IndustryPortfolio industries={IndustryData}/>
      </div>

      <div>
        <Technique2 props={GrowthData}/>
      </div>
      <div>
        <Portfolio_employee props={DepartmentData} employee={EmployeeData}/>
      </div>

      <div>
        <Choose props={why_choose}/>
      </div>

      <div>
        <W3eraSEOTools props={SeoToolData}/>
      </div>

      <div>
        <W3eraAcademy/>
      </div>

      <div>
        <DigitalGrowthCTA/>
      </div>

        {/* <div className="w-full px-4 xl:px-9 mx-auto bg-white pb-16">
          <PortfolioFilter initialPortfolio={portfolio} />
        </div> */}
        <div className="w-full bg-blue py-10 text-white lg:py-16">
          <div className="md:w-[75%] mx-auto xl:w-[50%]">
            <h2 className="text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]">
              Get A Top Rank on Google Search Results, Qualified Leads and Increased Sales
            </h2>
            <div className="flex flex-wrap mt-8 justify-center gap-4">
              <Button href={'/get-a-free-quote'} content={'Get a Quote Now!'} />
              <Button href={'/get-a-free-strategy-review'} content={'Analyse your Website for Free!'} />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}