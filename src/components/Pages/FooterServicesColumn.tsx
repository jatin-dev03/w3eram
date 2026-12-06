"use client"

import Link from 'next/link';
import { useEffect, useRef, useState } from "react";
import { FaMinus } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";

export default function FooterServicesColumn() {
    const dropdownRef = useRef<HTMLDivElement | null>(null);
    const [openDropdown, setOpenDropdown] = useState<number | null>(null);

    const toggleDropdown = (index: number) => {
        setOpenDropdown(openDropdown === index ? null : index);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpenDropdown(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className=' w-full   sm:w-1/4' ref={dropdownRef}>
            <div className='flex gap-2 items-center'>
                <p className='text-[21px] flex  font-medium w-full  sm:border-b-2'>
                    Our Services <FaMinus className=' mt-2 mx-2 sm:hidden' />
                </p>
            </div>
            <div className="group relative">
                  
                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[170px]"></span>
                </div>
            <div className='text-[14px] sm:text-[16px] font-medium flex flex-col gap-2 py-3'>
                <div className="" onMouseLeave={() => setOpenDropdown(null)}>
                    <div className=' cursor-pointer group relative' onMouseEnter={() => toggleDropdown(0)} >
                        <Link target="_blank" href={'/seo/services/'} className="lg:flex hidden  items-center gap-1 hover:no-underline">
                            Search Engine Optimization Services<IoMdArrowDropdown />
                        </Link>
                        <div className="flex items-center lg:hidden gap-1 hover:no-underline">
                            Search Engine Optimization Services<IoMdArrowDropdown />
                        </div>
                        <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>
                    </div>
                    {openDropdown === 0 && (
                        <div
                            className="mx-8 bg-white text-homeblack rounded-lg z-20 capitalize p-6  absolute transition-opacity duration-200" >
                            <ul className="flex  flex-col gap-3" >
                                <Link target="_blank" href={'/seo/services/'} className="flex lg:hidden items-center gap-1 hover:no-underline">
                                    Search Engine Optimization Services
                                </Link>
                                 <Link target="_blank" href={'/seo/services/usa/'}><li className="hover:text-pink cursor-pointer "> SEO Service USA</li></Link>
                                <Link target="_blank" href={'/seo/services/on-page-seo'}><li className="hover:text-pink cursor-pointer ">On Page SEO Services</li></Link>
                                <Link target="_blank" href={'/seo/services/off-page-seo'}><li className="hover:text-pink cursor-pointer ">Off Page SEO Service</li></Link>
                                <Link target="_blank" href={'/seo/services/guest-posting'}><li className="hover:text-pink cursor-pointer ">Guest Posting Services</li></Link>
                                <Link target="_blank" href={'/seo/services/link-building'}><li className="hover:text-pink cursor-pointer ">Link Building Service</li></Link>
                                <Link target="_blank" href={'/seo/services/mobile-seo'}><li className="hover:text-pink cursor-pointer ">Mobile SEO Service</li></Link>
                                <Link target="_blank" href={'/seo/services/enterprise-seo'}><li className="hover:text-pink cursor-pointer ">Enterprise SEO Service</li></Link>
                                <Link target="_blank" href={'/seo/services/local-seo'}><li className="hover:text-pink cursor-pointer ">Local SEO Service</li></Link>
                                <Link target="_blank" href={'/seo/services/smb-seo/'}><li className="hover:text-pink cursor-pointer ">Small Business SEO Service</li></Link>
                                <Link target="_blank" href={'/seo/services/ecommerce-seo'}><li className="hover:text-pink cursor-pointer ">E-Commerce SEO service</li></Link>
                                <Link target="_blank" href={'/seo/services/white-label-seo'}><li className="hover:text-pink cursor-pointer ">White Label SEO Service</li></Link>
                                 
                            </ul>
                        </div>
                    )}
                </div>
                <div>
                    <div className='flex gap-1 items-center cursor-pointer group relative' onMouseEnter={() => toggleDropdown(1)}>
                        <span className='hidden lg:flex gap-1 items-center cursor-pointer hover:no-underline'>
                            Search Marketing Packages<IoMdArrowDropdown />
                        </span>
                        <div className="flex items-center lg:hidden gap-1 hover:no-underline">
                            Search Marketing Packages<IoMdArrowDropdown />
                        </div>
                        <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>
                    </div>
                    {openDropdown === 1 && (
                        <div
                            className="mx-8 bg-white text-homeblack rounded-lg capitalize p-6 z-20 absolute overflow-y-auto h-1/2 transition-opacity duration-200" onMouseLeave={() => setOpenDropdown(null)}>
                            <ul className="flex  flex-col gap-3">
                                <Link target="_blank" href={'/sem/packages'}><li className="hover:text-pink cursor-pointer">SEM Packages</li></Link>
                                <Link target="_blank" href={'/seo/pricing/seo-packages'}><li className="hover:text-pink cursor-pointer">SEO Packages</li></Link>
                                {/* <Link target="_blank" href={'/app-store-aso-packages'}><li className="hover:text-pink cursor-pointer">App Store Packages</li></Link> */}
                                <Link target="_blank" href={'/content-marketing-packages'}><li className="hover:text-pink cursor-pointer">Content Marketing Packages</li></Link>
                                <Link target="_blank" href={'/cro-packages'}><li className="hover:text-pink cursor-pointer">CRO Packages</li></Link>
                                <Link target="_blank" href={'/seo/pricing/ecommerce-seo-packages/'}><li className="hover:text-pink cursor-pointer">Ecommerce Packages</li></Link>
                                <Link target="_blank" href={'/guest-posting-service-packages'}><li className="hover:text-pink cursor-pointer">Guest Posting Service Packages</li></Link>
                                <Link target="_blank" href={'/link-building-packages'}><li className="hover:text-pink cursor-pointer">Link Building  Packages</li></Link>
                                <Link target="_blank" href={'/seo/pricing/local-seo-packages'}><li className="hover:text-pink cursor-pointer">Local SEO Packages</li></Link>
                                <Link target="_blank" href={'/mobile-seo-packages'}><li className="hover:text-pink cursor-pointer">Mobile SEO Packages</li></Link>
                                <Link target="_blank" href={'/orm-packages'}><li className="hover:text-pink cursor-pointer">ORM Packages</li></Link>
                                <Link target="_blank" href={'/wordpress-development-packages'}><li className="hover:text-pink cursor-pointer">WordPress Development Packages</li></Link>
                                <Link target="_blank" href={'/website-migration-package'}><li className="hover:text-pink cursor-pointer">Website Migration Packages</li></Link>
                                <Link target="_blank" href={'/web-development-package'}><li className="hover:text-pink cursor-pointer">Web Development Packages</li></Link>
                                <Link target="_blank" href={'/small-business-seo-packages'}><li className="hover:text-pink cursor-pointer">Small Business SEO Packages</li></Link>
                            </ul>
                        </div>
                    )}                   
                </div>
                <div>
                    <div className='flex gap-1 items-center cursor-pointer group relative' onMouseEnter={() => toggleDropdown(3)}>
                        <Link target="_blank" href={'/web-development-services'} className=" hidden lg:flex gap-1 hover:no-underline items-center ">
                            Web Development Services <IoMdArrowDropdown />
                        </Link>
                        <div className="flex gap-1 lg:hidden hover:no-underline items-center ">
                            Web Development Services <IoMdArrowDropdown />
                        </div>
                        <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>
                    </div>
                    {openDropdown === 3 && (
                        <div
                            className="mx-8 bg-white text-homeblack rounded-lg capitalize p-6 z-20 absolute transition-opacity duration-200" onMouseLeave={() => setOpenDropdown(null)}>
                            <ul className="flex  flex-col gap-3">
                                <Link target="_blank" href={'/web-development-services'}><li className="lg:hidden hover:text-pink cursor-pointer">Web Development Services</li></Link>
                                <Link target="_blank" href={'/wordpress-development-services'}><li className="hover:text-pink cursor-pointer">WordPress Development Services</li></Link>
                                <Link target="_blank" href={'/magento-web-development-services'}><li className="hover:text-pink cursor-pointer">Magneto Development Services</li></Link>
                                <Link target="_blank" href={'/asp-dot-net-development-services'}><li className="hover:text-pink cursor-pointer">ASP.NET Development Services</li></Link>
                                <Link target="_blank" href={'/laravel-development-services'}><li className="hover:text-pink cursor-pointer">Laravel Development Services</li></Link>
                            </ul>
                        </div>
                    )}
                </div>
                <div>
                    <div className='flex gap-1 items-center cursor-pointer group relative' >
                        <Link target="_blank" href={'/sem/services/search-engine-reputation-management/'} className="hover:no-underline">
                            Reputation Management
                        </Link>
                        <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[160px]"></span>
                    </div>
                </div>
                <div>
                    <div className='flex gap-1 items-center group relative cursor-pointer' onMouseEnter={() => toggleDropdown(5)}>
                        <Link target="_blank" aria-label="Go to ppc Page" title="Go to ppc Page" href={'/sem/services/google-ads-services/'} className=" hidden lg:flex gap-1 items-center hover:no-underline">
                            Pay Per Click (PPC)<IoMdArrowDropdown />
                        </Link>
                        <div className="flex gap-1 lg:hidden items-center hover:no-underline">
                            Pay Per Click (PPC)<IoMdArrowDropdown />
                        </div>
                        <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>
                    </div>
                    {openDropdown === 5 && (
                        <div
                            className="mx-8 bg-white text-homeblack rounded-lg capitalize p-6 z-20 absolute transition-opacity duration-200" onMouseLeave={() => setOpenDropdown(null)}>
                            <ul className="flex  flex-col gap-3">
                                <Link target="_blank" href={'/sem/services/google-ads-services/'}><li className="hover:text-pink cursor-pointer">Pay Per Click (PPC)</li></Link>
                                <Link target="_blank" href={'/google-my-business-ads'}><li className="hover:text-pink cursor-pointer">Google My Business Ads</li></Link>
                                <Link target="_blank" href={'/google-shopping-ads'}><li className="hover:text-pink cursor-pointer">Google Shopping Ads</li></Link>
                                <Link target="_blank" href={'/ppc-company-in-usa'}><li className="hover:text-pink cursor-pointer">PPC Company In USA</li></Link>
                                <Link target="_blank" href={'/ppc-company-in-florida'}><li className="hover:text-pink cursor-pointer">PPC Company In Florida</li></Link>
                            </ul>
                        </div>
                    )}
                </div>
                <div>
                    <div className='flex gap-1 items-center group relative cursor-pointer' onMouseEnter={() => toggleDropdown(6)}>
                        <Link target="_blank" href={'/web-design-services'} className=" hidden lg:flex gap-1 items-center hover:no-underline">
                            Web Design Services<IoMdArrowDropdown />
                        </Link>
                        <div className="flex lg:hidden gap-1 items-center hover:no-underline">
                            Web Design Services<IoMdArrowDropdown />
                        </div>
                        <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>
                    </div>
                    {openDropdown === 6 && (
                        <div
                            className="mx-8 bg-white text-homeblack rounded-lg capitalize p-6 z-20 absolute transition-opacity duration-200" onMouseLeave={() => setOpenDropdown(null)}>
                            <ul className="flex  flex-col gap-3">
                                <Link target="_blank" href={'/web-design-services'}><li className=" lg:hidden hover:text-pink cursor-pointer"> Web Design Services</li></Link>
                                <Link target="_blank" href={'/logo-design-services'}><li className="hover:text-pink cursor-pointer">Logo Designing Services</li></Link>
                                <Link target="_blank" href={'/mobile-responsive-designing-services'}><li className="hover:text-pink cursor-pointer">Mobile Responsive Design</li></Link>
                            </ul>
                        </div>
                    )}
                </div>
                <div>
                    <div className='flex gap-1 items-center group relative cursor-pointer' onMouseEnter={() => toggleDropdown(7)} >
                        <Link target="_blank" href={'/seo/services/content-seo/'} className="hidden lg:flex gap-1 items-center hover:no-underline">
                            Content SEO Services
                        </Link>
                        <div className="flex lg:hidden gap-1 items-center hover:no-underline">
                            Content SEO Services
                        </div>
                        <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[170px]"></span>
                    </div>
                </div>
                <div className="group relative">
                    <Link target="_blank" aria-label="Go to SEM Services Page" title="Go to SEM Services Page" href={'/sem/services'} className="hover:no-underline">
                        SEM Services
                    </Link>
                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[170px]"></span>
                </div>
                <div className="group relative">
                    <Link target="_blank" href={'/seo/services/gmb-management/'}
                        aria-label="Go to  Google Business Profile Page" title="Go to  Google Business Profile Page"
                        className="hover:no-underline">
                        Google Business Profile
                    </Link>
                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[170px]"></span>
                </div>
                
                <div className="w-fit mt-4 md:mt-8 bg-white text-homeblack rounded-md p-3 md:p-3 2xl:p-4 group relative">
                    <a
                        href="https://www.upwork.com/agencies/671438752084221952/"
                        rel="nofollow noopener noreferrer"
                        target="_blank"
                        aria-label="Hire us on Upwork"
                        className="flex flex-col items-center gap-2 hover:no-underline"
                    >
                        <span className="nav-logo w-[150px]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 102 28"
                                role="img"
                                aria-hidden="true"
                                className="w-full fill-current text-black transition-colors duration-300"
                            >
                                <path d="M28.18,19.06A6.54,6.54,0,0,1,23,16c.67-5.34,2.62-7,5.2-7s4.54,2,4.54,5-2,5-4.54,5m0-13.34a7.77,7.77,0,0,0-7.9,6.08,26,26,0,0,1-1.93-5.62H12v7.9c0,2.87-1.3,5-3.85,5s-4-2.12-4-5l0-7.9H.49v7.9A8.61,8.61,0,0,0,2.6,20a7.27,7.27,0,0,0,5.54,2.35c4.41,0,7.5-3.39,7.5-8.24V8.77a25.87,25.87,0,0,0,3.66,8.05L17.34,28h3.72l1.29-7.92a11,11,0,0,0,1.36,1,8.32,8.32,0,0,0,4.14,1.28h.34A8.1,8.1,0,0,0,36.37,14a8.12,8.12,0,0,0-8.19-8.31"></path>
                                <path d="M80.8,7.86V6.18H77.2V21.81h3.65V15.69c0-3.77.34-6.48,5.4-6.13V6c-2.36-.18-4.2.31-5.45,1.87"></path>
                                <polygon points="55.51 6.17 52.87 17.11 50.05 6.17 45.41 6.17 42.59 17.11 39.95 6.17 36.26 6.17 40.31 21.82 44.69 21.82 47.73 10.71 50.74 21.82 55.12 21.82 59.4 6.17 55.51 6.17"></polygon>
                                <path d="M67.42,19.07c-2.59,0-4.53-2.05-4.53-5s2-5,4.53-5S72,11,72,14s-2,5-4.54,5m0-13.35A8.1,8.1,0,0,0,59.25,14,8.18,8.18,0,1,0,75.6,14a8.11,8.11,0,0,0-8.18-8.31"></path>
                                <path d="M91.47,14.13h.84l5.09,7.69h4.11l-5.85-8.53a7.66,7.66,0,0,0,4.74-7.11H96.77c0,3.37-2.66,4.65-5.3,4.65V0H87.82V21.82h3.64Z"></path>
                            </svg>
                        </span>
                        <div className="relative text-center">
                            <span className="text-[1rem] font-medium">
                                Top Rated Company on Upwork
                            </span>
                            <span className="absolute left-0 bottom-[-2px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-full"></span>
                        </div>
                    </a>
                </div>

            </div>
        </div>
    )
}
