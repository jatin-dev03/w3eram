import CommonBanner from "@/components/CommonComponent/Common-Banner";
import DownNavbar from "@/components/CommonComponent/DownNavbar";
import Footer from "@/components/CommonComponent/footer";
import Header from "@/components/CommonComponent/header";
import Navbar from "@/components/CommonComponent/navbar";
import Packages from "@/components/CommonComponent/Packages/index";
import CluthRating from "@/components/serviceComponent/cluthRating";
import IndustriesServe from "@/components/serviceComponent/IndustriesServe";
import OurProcess from "@/components/serviceComponent/OurProcess";
import Quickfascts from "@/components/serviceComponent/Quickfascts";
import QuickLinks from "@/components/serviceComponent/quickLinks";
import JsonData from "@/Data/Webdevelopment.json";
import ClientsCount from "@/components/CommonComponent/ClientsCount";
import Service from "@/components/Service";
import Organization from "@/components/serviceComponent/Organization";
import ServiceWork from "@/components/serviceComponent/ServiceWork";
import Technology from "@/components/serviceComponent/Technology";
import WebCustomerChoise from "@/components/serviceComponent/WebDevelopmentCustomerChoose";
import Link from "next/link";
import Image from "next/image";
import { GoArrowUpRight } from "react-icons/go";
import BlogNewsTabs from "../CommonComponent/tabs";
const WebDevelopmentService = ({ data, cluth, quickLinks }: any) => {
  return (
    <div>
      <Header />
      <DownNavbar />
      <Navbar />
      <CommonBanner
        status={"true"}
        title={data?.title}
        description={data?.description}
        image={data?.image}
        btntext={data?.link_text}
        btnlink={data?.link_url}
        image_alt={data?.image_alt || "Web Development Services "}
      />
      <Service />
      <IndustriesServe />
      <Quickfascts />
      <Organization />
      <Technology />
      <OurProcess data={JsonData.ourprocess} />
      <ServiceWork />
      <div className="w-full py-10 md:py-16 text-white bg_rev bg-cover bg-right bg-no-repeat relative overflow-hidden">
        <div className="w-full xl:w-[95%] 2xl:w-[75%] text-center lg:text-left text-white mx-auto px-4 relative z-10">
          <div className="w-full md:max-w-[60%] lg:max-w-[55%] xl:max-w-[50%]">
            <h2 className="mt-4 font-bold text-[22px] md:text-[28px] lg:text-[32px] xl:text-[36px] leading-tight">
              Need Revenue? Let Us Do It For You!
            </h2>
            <p className="mt-4 text-[16px] lg:text-[18px] text-white/95 leading-relaxed">
              W3ra ensures to drive your stable revenue to your goal. With
              transparent communication, 18+ years of experience, and a team
              that is extremely accountable for each step, we know how to cover
              the gap.
            </p>
          </div>
          <div className="w-full mt-12 flex justify-center lg:justify-start gap-4 lg:flex-nowrap flex-wrap  ">
            <div className=" w-[97%] sm:w-[307px] h-[164px] flex text-white bg-white/10 px-6  rounded-md items-center gap-3">
              <div className="min-w-[108px] min-h-[108px] bg-white/10  rounded-xl flex justify-center items-center">
                <Image
                  src={"/images/revenue1.svg"}
                  alt="revenue1"
                  height={55}
                  width={57}
                />
              </div>
              <div className=" leading-[29px]">
                <p className="  text-[28px] lg:text-[38px] xl:text-[48px] font-bold">
                  1M+
                </p>
                <p className=" mt-3 font-medium text-[18px] lg:text-[22px]">
                  Ecommerce Transactions
                </p>
              </div>
            </div>

            <div className=" w-[97%] sm:w-[307px] h-[164px] text-white  flex bg-white/10  px-6  rounded-md items-center gap-3">
              <div className="min-w-[108px] min-h-[108px] bg-white/10 rounded-xl flex justify-center items-center">
                <Image
                  src={"/images/revenue2.svg"}
                  alt="revenue2"
                  height={55}
                  width={57}
                />
              </div>
              <div className=" leading-[29px]">
                <p className="  text-[28px] lg:text-[38px] xl:text-[48px] font-bold">
                  3M+
                </p>
                <p className=" mt-3 font-medium text-[18px] lg:text-[22px]">
                  Qualified Leads
                </p>
              </div>
            </div>
            <div className=" w-[97%]  sm:w-[307px] h-[164px] flex text-white  gap-3 bg-white/10 px-6 rounded-md items-center ">
              <div className="min-w-[108px] min-h-[108px] bg-white/10 rounded-xl flex justify-center items-center">
                <Image
                  src={"/images/revenue3.svg"}
                  alt="revenue3"
                  height={55}
                  width={57}
                />
              </div>
              <div className=" leading-[29px]">
                <p className="  text-[28px] lg:text-[38px] xl:text-[48px] font-bold">
                  10K+
                </p>
                <p className=" mt-3 font-medium text-[18px] lg:text-[22px]">
                  Happy <br /> Clients
                </p>
              </div>
            </div>
          </div>
        <div className='w-full mt-8 flex flex-wrap justify-center lg:justify-start gap-3  items-center'>
        <Link href='/get-a-free-strategy-review'>
                            <span className="text-white text-[18px] gap-3 flex items-center border-2 rounded-full p-[2px]  border-lightpink
            font-medium  group  transition-all duration-300">
                                <span className="w-[45px] h-[45px] flex bg-white/10 justify-center items-center rounded-full
              border-lightpink border transform transition-transform duration-300  group-hover:rotate-45 group-hover:translate-x-2">
                                    <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-white" />
                                </span>
                                <span className="transform mr-4 transition-transform  duration-300 group-hover:translate-x-2">
                                    <span className="block text-[20px] font-normal max-[1450px]:text-[16px] max-[650px]:text-[14px]">Get a Free Strategy Review</span>
                                </span>
                            </span>
                </Link>
                      
                  <ClientsCount/>
        </div>
      </div>
    </div>
           <WebCustomerChoise />
            
            {
                data?.our_package.length > 0 &&
                <Packages props={data?.our_package} />
            }
                <div className='xl:w-[95%] py-12 bg-white 2xl:w-[72%] rounded-xl mx-auto'>
            <CluthRating props={cluth} />
            </div>
            {quickLinks?.link_category.length > 0 && <QuickLinks props={quickLinks?.link_category} title={quickLinks?.title} />}
            {/* <Blogs props={data?.blog} /> */}
                  <BlogNewsTabs blogs={data?.blog} news={data?.news} />
            <Footer /> 
        </div>
    )
}

export default WebDevelopmentService;
