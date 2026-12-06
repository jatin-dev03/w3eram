"use client";
import { Useapi } from "@/helpers/apiContext";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BsTwitterX } from "react-icons/bs";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaPinterest,
  FaYoutube,
} from "react-icons/fa";
import { FiTool } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md"; 
import { PiSuitcaseSimpleDuotone } from "react-icons/pi";
import { FiSearch } from "react-icons/fi";
import CallPopup from "./call-popup";
import { usePathname } from "next/navigation";

const SearchComponent = dynamic(
  () => import("@/components/CommonComponent/SearchComponent"),
  { ssr: false }
);

const Header = () => {
  const { toggleDropdown } = Useapi();
  const { basic_details } = Useapi();
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const handleToggle = (menu: string) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const normalized = (pathname || "").replace(/\/+$/, ""); // remove trailing slash(es)

  // this handles /digital-marketing-services, /en/digital-marketing-services, etc.
  const isDigitalMarketing =
    normalized === "/digital-marketing-services" ||
    normalized.endsWith("/digital-marketing-services") ||
    normalized.includes("/digital-marketing-services?") ||
    normalized.includes("/digital-marketing-services/");

  const salesNumberFinal = isDigitalMarketing
    ? basic_details?.basic_details?.[0]
      ? basic_details.basic_details[0].country === "US"
        ? basic_details.basic_details[0].us_number || ""
        : basic_details.basic_details[0].phonenumber || ""
      : ""
    : basic_details?.basic_details?.[0]
      ? basic_details.basic_details[0].country === "US"
        ? basic_details.basic_details[0].us_number || ""
        : basic_details.basic_details[0].phonenumber || ""
      : "";

  // Hide other departments on the target page by passing empty strings
  const careersNumber = isDigitalMarketing ? "" : "+91-8306229633";
  const academyNumber = isDigitalMarketing ? "" : "+91-9887555600";
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header
        className="bg-purple text-white"
        onMouseLeave={() => handleToggle("")}
        onMouseEnter={() => {
          toggleDropdown("");
        }}
      >
        <div className="w-full px-4 xl:w-[95%] 2xl:w-[80%] mx-auto">
          <div className="flex justify-between  2xl:justify-between items-center ">
            <div className="block 2xl:block my-3">
              <div className="flex gap-2 sm:gap-2 text-[19px]">
                <Link
                  target="_blank"
                  aria-label="Go to  w3era facebook page"
                  title="Go to Home w3era facebook page"
                  href={basic_details?.basic_details[0]?.facebook_url || ""}
                >
                  <FaFacebook />
                </Link>
                <Link
                  target="_blank"
                  aria-label="Go to w3era instagram Page "
                  title="Go to w3era instagram Page"
                  href={basic_details?.basic_details[0].instagram_url || ""}
                >
                  <FaInstagram />
                </Link>
                <Link
                  target="_blank"
                  aria-label="Go to w3era Linkedin Page"
                  title="Go to w3era Linkedin Page"
                  href={basic_details?.basic_details[0].linkedin_url || ""}
                >
                  <FaLinkedinIn />
                </Link>
                <Link
                  target="_blank"
                  aria-label="Go to w3era Twitter Page"
                  title="Go to w3era Twitter Page"
                  href={basic_details?.basic_details[0].twitter_url || ""}
                >
                  <BsTwitterX />
                </Link>
                {/* <Link target='_blank' aria-label="Go to w3era Skype Page" title="Go to w3era Skype Page" href={basic_details?.basic_details[0].skype_url || ''}><FaSkype /></Link> */}
                {basic_details?.basic_details[0]?.email && (
                  <Link
                    target="_blank"
                    aria-label="Go to w3era Email Page"
                    title="Go to w3era Email Page"
                    href={`mailto:${basic_details.basic_details[0].email}`}
                  >
                    <MdOutlineEmail />
                  </Link>
                )}{" "}
                <Link
                  target="_blank"
                  aria-label="Go to w3era Youtube Page"
                  title="Go to w3era Youtube Page"
                  href={basic_details?.basic_details[0].youtube_url || ""}
                >
                  <FaYoutube />
                </Link>
                <Link
                  target="_blank"
                  aria-label="Go to w3era Pinterest Page"
                  title="Go to w3era Pinterest Page"
                  href={basic_details?.basic_details[0].pinterest_url || ""}
                >
                  <FaPinterest />
                </Link>
                <Link
                  target="_blank"
                  aria-label="Go to w3era Gmb Page"
                  title="Go to w3era Gmb Page"
                  href={basic_details?.basic_details[0].gmb_url || ""}
                >
                  <IoLocationOutline />
                </Link>
              </div>
            </div>
            <div className="flex text-white gap-4 py-3 items-center text-[14px] xl:text-[16px]">
              <div className="items-center 2xl:font-semibold hidden lg:flex gap-5 2xl:gap-5">
                {/* About Us Dropdown */}
                <div className="relative">
                  <div
                    onMouseOver={() => handleToggle("about-us")}
                    onClick={() => handleToggle("about-us")}
                    className="flex items-center gap-1 cursor-pointer"
                  >
                    About Us
                    {openDropdown === "about-us" ? (
                      <Image
                        src={"/images/down-arrow-header.svg"}
                        width={14}
                        height={11}
                        alt={"w3era digital marketing company"}
                        className="cursor-pointer mt-1"
                      />
                    ) : (
                      <Image
                        src={"/images/up-arrow-header.svg"}
                        width={14}
                        height={11}
                        alt={"w3era digital marketing company"}
                        className="cursor-pointer mt-1"
                      />
                    )}
                  </div>
                  {openDropdown === "about-us" && (
                    <div
                      className="absolute top-10 left-0 z-50 bg-white text-homeblack border-2 border-lightpink rounded-md w-[460px] shadow-lg flex"
                      onMouseLeave={() => handleToggle("")}
                    >
                      <div className="w-1/2 border-r border-lightpink">
                        <Link href="/about-us/awards/" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Our Awards
                          </div>
                        </Link>
                        <Link href="/about-us" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Who we are
                          </div>
                        </Link>
                        <Link href="/life-at-w3era" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Life at W3era
                          </div>
                        </Link>
                        <Link href="/write-for-us" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Write For Us
                          </div>
                        </Link>
                        <Link href="/faq" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Know More
                          </div>
                        </Link>
                      </div>

                      <div className="w-1/2">
                        <Link href="/testimonials" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Testimonials
                          </div>
                        </Link>
                        <Link href="/case-studies" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Case Study
                          </div>
                        </Link>
                        <Link href="/our-client-list" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Our Clients
                          </div>
                        </Link>
                        <Link href="/career" target="_blank">
                          <div className="hover:bg-pink hover:text-white px-5 py-3">
                            Career
                          </div>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
                {/* Blog Dropdown */}
                <div className="relative">
                  <div
                    onMouseEnter={() => handleToggle("blog")}
                    onClick={() => handleToggle("blog")}
                    className="flex items-center gap-1 cursor-pointer"
                  >
                    Resources
                    <Image
                      src={
                        openDropdown === "blog"
                          ? "/images/down-arrow-header.svg"
                          : "/images/up-arrow-header.svg"
                      }
                      width={14}
                      height={11}
                      alt="w3era blog menu arrow"
                      className="cursor-pointer mt-1"
                    />
                  </div>

                  {openDropdown === "blog" && (
                    <div
                      className="absolute top-10 left-0 z-50 bg-white text-homeblack border-2 border-lightpink rounded-md w-[220px] shadow-lg"
                      onMouseLeave={() => handleToggle("")}
                    >
                      <Link href="/blog" target="_blank">
                        <div className="hover:bg-pink hover:text-white px-5 py-3">
                          Blog
                        </div>
                      </Link>
                      <Link href="/news" target="_blank">
                        <div className="hover:bg-pink hover:text-white px-5 py-3">
                          News
                        </div>
                      </Link>
                      <Link href="/mentions" target="_blank">
                        <div className="hover:bg-pink hover:text-white px-5 py-3">
                          Our Mentions
                        </div>
                      </Link>
                     
                      {/* <Link href="/web-stories" target="_blank">
                        <div className="hover:bg-pink hover:text-white px-5 py-3">Web Story</div>
                      </Link> */}
                    </div>
                  )}
                </div>

                <Link
                  target="_blank"
                  href="/contact-us"
                  aria-label="Go to contact Page"
                  title="Go to Home Page"
                >
                  <div>Contact Us</div>
                </Link>
              </div>
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  className="text-white transition-colors duration-200 flex items-center gap-2 font-semibold"
                  aria-label="Search"
                >
                  <FiSearch className="w-5 h-5 pointer-events-auto" /> Search
                </button>
                {isSearchOpen && (
                  <SearchComponent
                    hideTrigger
                    initialOpen
                    onClose={() => setIsSearchOpen(false)}
                  />
                )}
              </div>

              {/* <CallPopup salesNumber={basic_details?.basic_details[0]
                      ? basic_details?.basic_details[0]?.country === 'US'
                        ? basic_details?.basic_details[0]?.us_number || ''
                        : basic_details?.basic_details[0]?.phonenumber || ''
                      : ''} careersNumber="+91-8306229633" academyNumber="+91-9929154770" /> */}
              <CallPopup
                salesNumber={salesNumberFinal}
                careersNumber={careersNumber}
                academyNumber={academyNumber}
              />

              <div className="relative hidden  sm:flex w-fit gap-3">
                <Link
                  href="/career"
                  target="_blank"
                  aria-label="career"
                  className="relative overflow-hidden inline-flex items-center justify-center px-6 py-[9px] bg-white text-pink font-semibold rounded-md group transition-all duration-300 min-w-[120px]"
                >
                  <span className="transition-all duration-300 group-hover:mr-6">
                    Careers
                  </span>
                  <PiSuitcaseSimpleDuotone className="absolute right-4 text-[20px] opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Link>

                {/* <Link href="https://academy.w3era.com/" target="_blank" aria-label="Explore SEO tools" title="Explore SEO tools">
          <button className="relative overflow-hidden bg-orange flex items-center justify-center px-6 py-[9px] text-white rounded-lg group transition-all duration-300 min-w-[140px]">
            <span className="transition-all duration-300 group-hover:mr-6">
              <span className="hidden sm:inline">Learn With Us</span>
            </span>
            <TbSchool className="absolute right-4 text-[20px] opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </button>
        </Link> */}

                <Link
                  href="https://wranker.com/"
                  target="_blank"
                  aria-label="Explore SEO tools"
                  title="Explore SEO tools"
                  className="relative overflow-hidden inline-flex items-center justify-center px-6 py-[9px] bg-pink text-white rounded-lg group transition-all duration-300 min-w-[140px]"
                >
                  <span className="transition-all duration-300 group-hover:mr-6">
                    <span className="hidden sm:inline">New SEO Tools</span>
                    <span className="sm:hidden">SEO Tools</span>
                  </span>
                  <FiTool className="absolute right-4 text-[20px] opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
