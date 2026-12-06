// "use client"
// import Navbar from '@/components/CommonComponent/navbar'
// import Image from 'next/image'
// import Revenue from '@/components/CommonComponent/revenue'
// import { useEffect, useState } from 'react'
// import { usePathname } from 'next/navigation';
// import Blogs from '@/components/CommonComponent/blogs'
// import React from 'react'
// import QuickLinks from '@/components/serviceComponent/quickLinks'
// import Faq from '@/components/Home/faqComp'
// import Button from '@/components/CommonComponent/button'
// import MarketingServices from '@/components/serviceComponent/marketingServices'
// import TrustedPartner from '@/components/CommonComponent/trustedPartner'
// import CluthRating from '@/components/serviceComponent/cluthRating'
// import CommonBanner from '@/components/CommonComponent/Common-Banner'
// import { motion, AnimatePresence } from 'framer-motion'
// import Packages from '@/components/CommonComponent/Packages/index'
// import Link from 'next/link'
// // import Other from '@/componentsPage'
// import CustomerChoose from '@/components/CommonComponent/CustomerChoose';
// import { StyledWrapper } from '@/components/Styled'
// import DownNavbar from '@/components/CommonComponent/DownNavbar'
// import { IoArrowDown } from 'react-icons/io5';
// import Data from '@/components/Json/Data.json'
// import axios from 'axios'
// import { BASE_URL } from '@/util/api'
// import BlogNewsTabs from './CommonComponent/tabs'
// const Seo = ({ result, cluth }: any) => {
//     const [data, setdata] = useState<any>()
    
//     const pathname = usePathname();
//     const segments = pathname!.replace(/\/$/, '').split('/');
//     const [isOpen, setIsOpen] = useState(true);
//     const [isLearnOpen, setIsLearnOpen] = useState(false);
//     const [clients, setclients] = useState<any>()
//     const [err, seterr] = useState<any>(false)
//     const [quicklinks, setquicklinks] = useState<any>()
//     const [locations, setLocations] = useState<any>(null);

    // const fetchclients = async () => {
    //     try {
    //         const response1 = await axios.get(`${BASE_URL}our-clients/`);
    //         setclients(response1?.data?.client[0])
    //     } catch (error: any) {
    //         // console.log('clients  error', error);
    //     }
    // };

    // const fetchLocations = async () => {
    //     try {
    //         const response = await axios.get(`${BASE_URL}location/seo-company/`);
    //         setLocations(response?.data?.data);
    //     } catch (error: any) {
    //         console.log("locations error", error);
    //     }
    // };

    // useEffect(() => {
    //     setdata(result?.data)
    //     fetchclients()
    // }, [result])
    // useEffect(() => {
    //     fetchLocations()
    // }, [])

//     const [path_name, setPathName] = useState('');
//     const [headings, setHeadings] = useState<any>([]);

//     const scrollToSection = (targetId: string) => {
//         setTimeout(() => {
//             const targetElement = document.getElementById(targetId);
//             if (targetElement) {
//                 targetElement.scrollIntoView({
//                     behavior: 'smooth',
//                     block: 'center' // Ensures it scrolls to the exact position
//                 });
//                 // Optionally highlight the section briefly after scroll
//                 targetElement.classList.add('highlight');
//                 setTimeout(() => {
//                     targetElement.classList.remove('highlight');
//                 }, 1500); // Remove highlight after 1.5 sec
//             }
//         }, 100); // Small delay to ensure the element is available
//     };

//     useEffect(() => {
//         setPathName(window.location.href);

//         // Collect all non-null descriptions
//         const descriptionsWithKeys = [
//             { key: "aboutservice", description: data?.aboutservice?.description },
//             { key: "contentsection1", description: data?.contentsection1?.description },
//             { key: "contentsection2", description: data?.contentsection2?.description },
//             { key: "contentsection3", description: data?.contentsection3?.description },
//         ].filter(item => item.description); // Remove empty descriptions

//         if (descriptionsWithKeys.length > 0) {
//             const extractedHeadings: any[] = [];

//             descriptionsWithKeys.forEach(({ key, description }) => {
//                 const parser = new DOMParser();
//                 const doc = parser.parseFromString(description, "text/html");
//                 const headingElements = doc.querySelectorAll("h2, h3");

//                 const sectionHeadings = Array.from(headingElements).map((heading: any) => {
//                     let text = heading.innerText.trim(); // Trim spaces
//                     if (!text) return null; // Skip if no text

//                     // Generate a unique slug by adding the section key
//                     const slug = `${key}-${text}`
//                         .toLowerCase()
//                         .replace(/\s+/g, '-') // Replace spaces with dashes
//                         .replace(/[^\w-]+/g, '') // Remove special characters
//                         .replace(/^-+|-+$/g, ''); // Remove leading/trailing dashes

//                     if (!slug) return null; // Ensure slug is not empty

//                     heading.id = slug;
//                     heading.classList.add(slug); // Add class for better targeting
//                     return { id: slug, text, tag: heading.tagName };
//                 }).filter(Boolean); // Remove null values
//                 extractedHeadings.push(...sectionHeadings);
//                 // Update the description content (optional)
//                 data[key].description = doc.body.innerHTML;
//             });
//             setHeadings(extractedHeadings);
//         }
//     }, [
//         data?.contentsection1?.description,
//         data?.contentsection2?.description,
//         data?.contentsection3?.description,
//         data?.aboutservice?.description
//     ]);

//     const toggleVisibility = () => {
//         setIsOpen(!isOpen);
//     };
//     if (err) {
//         return (<div className='w-full'>
//             {/* <Header /> */}
//             <DownNavbar />
//             <Navbar />
//             <div className='w-full flex justify-center items-center bg-lightblue'>
//                 <div className='flex flex-col justify-center items-center max-h-[500px] xl:w-[95%]  2xl:w-[75%] px-6 mx-auto'>
//                     {/* Ensure the image path is correct */}
//                     <Link href={'/'}>
//                         <Image src='/images/loader.gif' height={500} width={500} alt='Loading Animation' />
//                     </Link>
//                     <p className='text-[48px] font-extrabold  text-center mt-6 drop-shadow-lg'>
//                         404 Page Not Found
//                     </p>
//                     <div className='mt-8 pb-24 flex gap-4'>
//                         <Link href="/" passHref>
//                             <Button content='Home' />
//                         </Link>
//                         <Link href="/blog" passHref>
//                             <Button content='Blog' />
//                         </Link>
//                     </div>
//                 </div>
//             </div>
//         </div>)
//     }
//     return (
//         <div >
//             {
//                 <div>
//                     {result?.pagetype == 'service' &&
//                         <div className=''>
//                             <CommonBanner status={'true'} title={data?.title} description={data?.description} image={data?.image}
//                                 btntext={data?.link_text} btnlink={data?.link_url} image_alt={data?.image_alt} />
//                             <div>
//                                 <h2 className='text-homeblack text-center mt-10 text-3xl font-bold'>
//                                     Our Valued Clients
//                                 </h2>
//                             </div>
//                             <div className='flex my-8 gap-4 border-b border-slate-200 py-10 justify-center xl:flex-nowrap flex-wrap'>
//                                 {
//                                     clients?.client_list?.slice(0, 6).map((elem: any, i: number) => {
//                                         return (
//                                             <div key={i} className="flex w-[145px] xl:w-[165px]  h-[120px] p-6 group sm:size-[181px] justify-center items-center border border-slate-100 rounded-sm">
//                                                 <Image
//                                                     src={elem?.image}
//                                                     alt={elem?.image_alt}
//                                                     height={95}
//                                                     width={160}
//                                                     className="grayscale  md:max-w-[160px] group-hover:grayscale-0 transition duration-100 ease-in-out"
//                                                 />
//                                             </div>
//                                         )
//                                     })
//                                 }
//                             </div>
//                             <div className='flex gap-4 capitalize py-12 flex-wrap justify-center w-full lg:w-[95%] 2xl:w-[77%] mx-auto'>
//                                 <Link rel="stylesheet" className='mt-4' href="/seo/services/" >
//                                     <span className='bg-lightblue  p-3 px-5 rounded-lg hover:text-white  hover:bg-blue cursor-pointer font-bold '>
//                                         service
//                                     </span>
//                                 </Link>
//                                 <Link rel="stylesheet" className='mt-4' href="/seo/company/" >
//                                     <span className='bg-lightblue  p-3 px-5 rounded-lg hover:text-white  hover:bg-blue cursor-pointer font-bold '> Company </span>
//                                 </Link>
//                                 <Link rel="stylesheet" className='mt-4' href="/seo/pricing/" >
//                                     <span className='bg-lightblue  p-3 px-5 rounded-lg hover:text-white  hover:bg-blue cursor-pointer font-bold '>pricing </span>
//                                 </Link>
//                                 <Link rel="stylesheet" className='mt-4' href="/seo/services/local-seo/" >
//                                     <span className='bg-lightblue  p-3 px-5 rounded-lg hover:text-white  hover:bg-blue cursor-pointer font-bold '>local seo </span>
//                                 </Link>
//                                 <Link rel="stylesheet" className='mt-4' href="/seo/services/mobile-seo/" >
//                                     <span className='bg-lightblue  p-3 px-5 rounded-lg hover:text-white  hover:bg-blue cursor-pointer font-bold '>mobile seo </span>
//                                 </Link>
//                                 <Link rel="stylesheet" className='mt-4' href="/seo/services/ecommerce-seo/" >
//                                     <span className='bg-lightblue  p-3 px-5 rounded-lg hover:text-white  hover:bg-blue cursor-pointer font-bold '> ecommere seo </span>
//                                 </Link>
//                                 <Link rel="stylesheet" className='mt-4' href="/seo/services/enterprise-seo/" >
//                                     <span className='bg-lightblue  p-3 px-5 rounded-lg hover:text-white  hover:bg-blue cursor-pointer font-bold '>enterprise seo </span>
//                                 </Link>
//                                 <Link rel="stylesheet" className='mt-4' href="/seo-tools/" >
//                                     <span className='bg-lightblue  p-3 px-5 rounded-lg hover:text-white  hover:bg-blue cursor-pointer font-bold '> Seo Tool</span>
//                                 </Link>
//                             </div>
//                             {
//                                 data?.aboutservice?.title || data?.aboutservice?.subtitle || data?.aboutservice?.description ? (
//                                     <div className='bg-white mt-12 mb-8 flex xl:w-[95%]  2xl:w-[80%] px-4  mx-auto'>
//                                         <div className='md:w-2/3'>
//                                             <h2 className='text-homeblack  text-center font-bold '>
//                                                 {data?.aboutservice?.title || ''}
//                                             </h2>
//                                             <div className='flex justify-between mt-6 items-start lg:gap-16'>
//                                                 {data?.aboutservice?.image && (
//                                                     <div className=' hidden bg-blue rounded-xl py-3  lg:block min-w-[477px]'>
//                                                         <Image
//                                                             src={data?.aboutservice?.image || ''}
//                                                             height={300}
//                                                             width={545}
//                                                             alt={data?.aboutservice?.image_alt}
//                                                             className='max-h-[300px]'
//                                                         />
//                                                     </div>
//                                                 )}
//                                                 <StyledWrapper>
//                                                     <div className='w-full '>
//                                                         <h3 className='text-homeblack text-[18px] lg:text-[20px] font-semibold leading-[29px]'>
//                                                             {data?.aboutservice?.subtitle || ''}
//                                                         </h3>
//                                                         <div
//                                                             className='text-homegrey  text-[18px] mt-4'
//                                                             dangerouslySetInnerHTML={{ __html: data?.aboutservice?.description ?? '' }}
//                                                         />
//                                                     </div>
//                                                 </StyledWrapper>
//                                             </div>
//                                         </div>
//                                         <div className=" hidden  md:block w-1/4 mx-auto space-y-2 ">
//                                             <div className=" leading-tight w-full px-4 rounded-lg text-textGrey text-[18px] ">
//                                                 <div className="flex justify-between items-center w-full  text-black">
//                                                     <p className="text-[20px] border-b-2 border-pink pb-1 text-homeblack font-medium mb-4">Table of Contents</p>
//                                                     <div className='h-[30px] w-[30px] flex justify-center items-center  bg-homegrey text-white  rounded-full'>
//                                                         <IoArrowDown
//                                                             className={`text-[20px] duration-200 cursor-pointer ${isOpen ? 'rotate-180' : ''}`}
//                                                             onClick={toggleVisibility}
//                                                         />
//                                                     </div>
//                                                 </div>
//                                                 <AnimatePresence>
//                                                     {isOpen && (
//                                                         <motion.div
//                                                             initial={{ height: 0, opacity: 0 }}
//                                                             animate={{ height: 'auto', opacity: 1 }}
//                                                             exit={{ height: 0, opacity: 0 }}
//                                                             transition={{ duration: 0.3 }}
//                                                             className='max-h-[90vh] overflow-y-auto lg:border-r-2 border-grey'
//                                                         >
//                                                             <motion.ul
//                                                                 className="flex flex-col  gap-3 list-disc px-5"
//                                                                 initial={{ opacity: 0 }}
//                                                                 animate={{ opacity: 1 }}
//                                                                 exit={{ opacity: 0 }}
//                                                                 transition={{ duration: 0.3 }}
//                                                             >
//                                                                 {headings.map((heading: any, index: number) => (
//                                                                     <motion.li
//                                                                         key={heading.id}
//                                                                         className={`pl-${heading.tag === "H3" ? 4 : 3} hover:text-blue cursor-pointer`}
//                                                                         onClick={(e) => {
//                                                                             e.preventDefault();
//                                                                             scrollToSection(heading.id);
//                                                                         }}
//                                                                         initial={{ opacity: 0 }}
//                                                                         animate={{ opacity: 1 }}
//                                                                         exit={{ opacity: 0 }}
//                                                                         transition={{ delay: index * 0.2, duration: 0.3 }}
//                                                                     >
//                                                                         {heading.text}
//                                                                     </motion.li>
//                                                                 ))}
//                                                             </motion.ul>
//                                                         </motion.div>
//                                                     )}
//                                                 </AnimatePresence>
//                                             </div>
//                                             <div className=" leading-tight w-full px-4 rounded-lg text-textGrey text-[18px] ">
//                                                 <div className="flex justify-between items-center w-full  text-black">
//                                                     <p className="text-[20px] border-b-2 border-pink pb-1 text-homeblack font-medium mb-4">Learn More</p>
//                                                     <div className='h-[30px] w-[30px] flex justify-center items-center  bg-homegrey text-white  rounded-full'>
//                                                         <IoArrowDown
//                                                             className={`text-[20px] duration-200 cursor-pointer ${isLearnOpen ? 'rotate-180' : ''}`}
//                                                             onClick={() => setIsLearnOpen(!isLearnOpen)}
//                                                         />
//                                                     </div>
//                                                 </div>
//                                                 <AnimatePresence>
//                                                     {isLearnOpen && (
//                                                         <motion.div
//                                                             initial={{ height: 0, opacity: 0 }}
//                                                             animate={{ height: 'auto', opacity: 1 }}
//                                                             exit={{ height: 0, opacity: 0 }}
//                                                             transition={{ duration: 0.3 }}
//                                                             className='max-h-[90vh] overflow-y-auto lg:border-r-2 border-grey'
//                                                         >
//                                                             <motion.ul
//                                                                 className="flex flex-col  gap-3 list-disc px-5"
//                                                                 initial={{ opacity: 0 }}
//                                                                 animate={{ opacity: 1 }}
//                                                                 exit={{ opacity: 0 }}
//                                                                 transition={{ duration: 0.3 }}
//                                                             >
//                                                                 {data.tags.map((heading: any, index: number) => (
//                                                                     <motion.a
//                                                                         key={heading?.id}
//                                                                         href={`/${heading?.page}/${heading?.category?.category_slug}/${heading?.slug_link}`}
//                                                                         className={`pl-${heading?.tag === "H3" ? 4 : 3} hover:text-blue cursor-pointer`}
//                                                                         initial={{ opacity: 0 }}
//                                                                         animate={{ opacity: 1 }}
//                                                                         exit={{ opacity: 0 }}
//                                                                         transition={{ delay: index * 0.2, duration: 0.3 }}
//                                                                     >
//                                                                         {heading?.title}
//                                                                     </motion.a>
//                                                                 ))}
//                                                             </motion.ul>
//                                                         </motion.div>
//                                                     )}
//                                                 </AnimatePresence>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 ) : null
//                             }
//                             <div className='w-full  bg-blue py-10 text-white  lg:py-16'>
//                                 <div className=' md:w-[75%] mx-auto xl:w-[50%]'>
//                                     <p className='text-[22px] px-3 md:text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]'>Start your
//                                         journey to digital success today with W3era&apos;s
//                                         SEO services, SEO tools, and SEO academy.
//                                     </p>
//                                 </div>
//                             </div>
//                             {
//                                 data?.contentsection1?.description &&
//                                 <div className='w-full mx-auto xl:w-[95%]  2xl:w-[80%] flex  gap-4 px-6  py-12'>

//                                     <StyledWrapper>
//                                         <div
//                                             className=" "
//                                             dangerouslySetInnerHTML={{ __html: data?.contentsection1?.description ?? '' }}
//                                         />
//                                     </StyledWrapper>
//                                 </div>
//                             }
//                             <div className='w-full px-3 lg:px-4 bg-blue py-10 text-white  lg:py-16'>
//                                 <div className=' md:w-[75%] mx-auto xl:w-[50%]'>
//                                     <p className=' text-[24px] md:text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]'>
//                                         Learn more about our SEO services and how we can take your website to the next level.
//                                     </p>

//                                 </div>
//                             </div>

//                             {data?.contentsection2?.description &&
//                                 <div className='xl:w-[95%]  2xl:w-[80%] px-6 mx-auto py-12 flex flex-col gap-8  lg:py-16'>
//                                     <StyledWrapper>
//                                         <div className='' dangerouslySetInnerHTML={{ __html: data?.contentsection2?.description ?? '' }} />
//                                     </StyledWrapper>
//                                 </div>
//                             }
//                             <div className='w-full bg-blue py-10 text-white  lg:py-16'>
//                                 <div className=' md:w-[75%] mx-auto xl:w-[50%]'>
//                                     <p className='text-[22px] md:text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]'>Get A Top Rank on Google Search Results,
//                                         Qualified Leads and Increased Sales
//                                     </p>
//                                     <div className='flex flex-wrap mt-8 justify-center gap-4'>
//                                         <Link href='/get-a-free-quote'>
//                                             <Button content={'Get a Quote Now!'} />
//                                         </Link>
//                                         <Link href='/request-a-free-seo-analysis'>
//                                             <Button content={'Analyse your Website for Free!'} />
//                                         </Link>
//                                     </div>
//                                 </div>
//                             </div>
//                             {data?.contentsection3?.description && (
//                                 <div className='w-full mx-auto xl:w-[95%]  2xl:w-[80%] flex flex-col gap-4 px-6 xl:px-2 py-12'>
//                                     <div>
//                                         {/* <p className='text-[28px] text-homeblack font-semibold lg:text-[38px]'>{data?.contentsection3?.title}</p> */}
//                                         <StyledWrapper>
//                                             <div className='
//                                         ' dangerouslySetInnerHTML={{ __html: data.contentsection3.description ?? '' }} />
//                                         </StyledWrapper>
//                                     </div>
//                                 </div>
//                             )}
//                             {
//                                 data?.service_card2.length > 0 &&
//                                 <MarketingServices props={data?.service_card2[0]} />
//                             }
//                             {data?.service_type.length > 0 && (
//                                 <div className='Techniques'>
//                                     <TrustedPartner props={data?.service_type[0]} />
//                                 </div>
//                             )}
//                             <Revenue props={Data.revenue} cards={Data.revenue.cards} />

//                             <div className='choose'>
//                                 <CustomerChoose />
//                             </div>
//                             {
//                                 data?.our_package.length > 0 &&
//                                 <div className='packages'>
//                                     <Packages props={data?.our_package} />
//                                 </div>
//                             }
//                             <div className='xl:w-[95%]  py-12 bg-white 2xl:w-[72%] rounded-xl p-6  mx-auto'>
//                                 <CluthRating props={cluth} />
//                             </div>
                            // {
                            //     data?.service_packages_faq?.title && data?.service_packages_faq?.card &&
                            //     <div className='faq'>
                            //         <Faq props={data?.service_packages_faq?.card || []} title={data?.service_packages_faq.title} />
                            //     </div>
                            // }
//                             {quicklinks && quicklinks?.link_category > 0 && <QuickLinks props={quicklinks?.link_category} title={quicklinks?.title} />}
//                             {
//                                 data?.service_card3.length > 0 &&
//                                 <MarketingServices props={data?.service_card3[0]} />
//                             }
//                             <div className='blogs'>
//                                 {/* <Blogs props={data?.blog} /> */}
//                                 <BlogNewsTabs blogs={data?.blog} news={data?.news} />
//                             </div>

//                             <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full mb-10">
//                                 <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
//                                     <p className="text-homeblack font-bold text-center mb-5">
//                                         Best SEO Company – Find Out Tops the List
//                                     </p>
//                                     <div className="flex justify-center flex-wrap gap-4">
//                                         {locations?.map((country: any) => (
//                                             <React.Fragment key={country.id}>
//                                                 <Link
//                                                     href={`/${country.slug.replace(/-/g, "/")}`}
//                                                     className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
//                            bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
//                             text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
//                                                 >
//                                                     {country.name}
//                                                 </Link>

//                                                 {country.cities?.map((city: any) => {
//                                                     let path = `/${city.slug.replace(/-/g, "/")}`;

//                                                     if (path.startsWith("/seo/services/")) {
//                                                         const parts = path.split("/");
//                                                         if (parts.length > 4) {
//                                                             const cityParts = parts.slice(3);
//                                                             path = `/${parts[1]}/${parts[2]}/${cityParts.join(
//                                                                 "-"
//                                                             )}/`;
//                                                         } else {
//                                                             path = `${path}/`;
//                                                         }
//                                                     } else {
//                                                         path = `${path}/`;
//                                                     }

//                                                     return (
//                                                         <Link
//                                                             key={city.id}
//                                                             href={path}
//                                                             className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
//                  bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
//                  text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
//                                                         >
//                                                             {city.name}
//                                                         </Link>
//                                                     );
//                                                 })}
//                                             </React.Fragment>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>

//                         </div>
//                     }
//                 </div>
//             }
//         </div>
//     )
// }
// export default Seo

 


"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Quote,
  Sparkles,
} from "lucide-react";
import CommonBanner from '@/components/CommonComponent/Common-Banner'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import Faq from '@/components/Home/faqComp';
type CtaLink = {
  href: string;
  label: string;
};

type ServiceItem = {
  title: string;
  description: string;
  cta?: CtaLink;
  links?: CtaLink[];
};

type PracticeColumn = {
  title: string;
  tone: "good" | "bad";
  points: string[];
};

type SectionData = {
  id: string;
  navLabel: string;
  title: string;
  description: string;
  items: ServiceItem[];
  moreLabel?: string;
  moreLinks?: CtaLink[];
  blogs?: CtaLink[];
  practices?: PracticeColumn[];
  warning?: string;
};

const heroStats: ReadonlyArray<{
  value: string;
  label: string;
  compact?: boolean;
}> = [
  { value: "1M+", label: "Leads Generated" },
  { value: "3X", label: "Average ROI" },
  { value: "Clutch", label: "Top Digital Agency", compact: true },
];

const ctaSteps = [
  "Schedule a free consultation and tell us your goals",
  "Receive a comprehensive SEO audit of your site",
  "Choose your focus area: Core, Local, E-Commerce, or Industry",
  "Collaborate with strategists, writers, and technical specialists",
  "Track progress with real-time reporting and full transparency",
] as const;

const sections: SectionData[] = [
  {
    id: "s1",
    navLabel: "Core SEO",
    title: "Core SEO Services",
    description:
      "W3era's flagship SEO offerings, the foundational services every business needs before specialising in any specific area.",
    items: [
      {
        title: "SEO Services, Full-Service Organic Growth",
        description:
          "Our end-to-end SEO service is designed for businesses that want a single, accountable partner to manage their entire organic growth strategy. From initial keyword research and content planning to link acquisition, technical auditing, and monthly performance reporting, we handle every moving part so your team can stay focused on running the business. Every campaign is built around your specific goals, your competitive landscape, and the search behaviour of your target audience. W3era's full-service model eliminates the guesswork and delivers consistent, measurable results month after month.",
        cta: { href: "https://www.w3era.com/seo/services/", label: "Explore SEO Services" },
      },
      {
        title: "SEO Optimization Company, Why the Partner Matters",
        description:
          "Most businesses have tried SEO and been disappointed. The difference between failure and success almost always comes down to the quality of the partner. W3era brings certified expertise, structured processes, transparent reporting, and a proven track record spanning 10,000+ clients across 35+ countries. We don't make promises we can't back with data. Every engagement starts with a clear strategy, runs on accountable milestones, and reports on the metrics that actually drive business value, not just vanity rankings.",
        cta: { href: "https://www.w3era.com/seo/company/", label: "Learn About W3era" },
      },
      {
        title: "SEO Consulting Services, Strategy Before Execution",
        description:
          "Not every business is ready for full-service SEO, and that is perfectly fine. W3era's consulting service gives you a clear, prioritised SEO roadmap that you can action yourself or hand directly to your in-house team. We analyse your website's current performance, audit your competitors, identify your highest-opportunity keywords, and then tell you precisely what to do and in what order.",
        cta: {
          href: "https://www.w3era.com/seo/services/seo-consulting/",
          label: "Book SEO Consulting",
        },
      },
      {
        title: "SEO Audit Services, Find What Is Holding You Back",
        description:
          "An SEO audit is the diagnostic report your website needs before any strategy can be built. W3era's audit examines over 200 on-page, technical, and off-page signals to identify exactly why your rankings are stagnant and what to fix first to see the fastest improvement.",
        cta: {
          href: "https://www.w3era.com/seo/services/seo-audit/",
          label: "Request an SEO Audit",
        },
      },
    ],
    moreLabel: "More Services",
    moreLinks: [
      { href: "https://www.w3era.com/seo/services/enterprise-seo/", label: "Enterprise SEO" },
      { href: "https://www.w3era.com/seo/services/smb-seo/", label: "Small Business SEO" },
      { href: "https://www.w3era.com/seo/services/b2b-seo/", label: "B2B SEO" },
      { href: "https://www.w3era.com/seo/services/white-label-seo/", label: "White Label SEO" },
      { href: "https://www.w3era.com/seo/services/seo-migration/", label: "SEO Migration" },
    ],
    blogs: [
      { href: "https://www.w3era.com/blog/seo/what-is-seo-and-why-is-it-important/", label: "What is SEO and Why Is It Important?" },
      { href: "https://www.w3era.com/blog/seo/what-are-seo-services/", label: "What Are SEO Services?" },
      { href: "https://www.w3era.com/blog/seo/seo-services-benefits-business-need-now/", label: "SEO Services Benefits Every Business Needs Now" },
      { href: "https://www.w3era.com/blog/seo/why-seo-services-are-essential-for-every-business/", label: "Why SEO Services Are Essential for Every Business" },
      { href: "https://www.w3era.com/blog/seo/choose-the-best-seo-company/", label: "How to Choose the Best SEO Company" },
      { href: "https://www.w3era.com/blog/seo/w3era-ultimate-seo-partner/", label: "W3era, Your Ultimate SEO Partner" },
      { href: "https://www.w3era.com/blog/seo/seo-pricing-guide/", label: "SEO Pricing Guide" },
      { href: "https://www.w3era.com/blog/seo/how-to-create-a-successful-seo-budget-plan/", label: "How to Create a Successful SEO Budget Plan" },
    ],
  },
  {
    id: "s2",
    navLabel: "On-Page & Content",
    title: "On-Page & Content SEO",
    description:
      "Content is the foundation of every ranking. This section covers how to create, optimise, and structure content so it matches what your audience is searching for and what search engines reward.",
    items: [
      {
        title: "On-Page SEO Services, Optimise Every Page",
        description:
          "On-page SEO covers everything that happens directly on your web pages. W3era's on-page SEO service optimises meta titles and descriptions for higher click-through rates, structures header tag hierarchies, builds internal linking frameworks, and ensures image alt text and URL structures are aligned with your target keywords.",
        cta: { href: "https://www.w3era.com/seo/services/on-page-seo/", label: "Explore On-Page SEO" },
      },
      {
        title: "Content SEO Services, Content That Ranks and Converts",
        description:
          "W3era's Content SEO service combines editorial quality with technical precision. We identify the exact topics your audience is searching for, plan content that fills the gaps in your existing coverage, and produce copy that is optimised for featured snippets, People Also Ask boxes, and long-tail keyword clusters.",
        cta: { href: "https://www.w3era.com/seo/services/content-seo/", label: "Explore Content SEO" },
      },
      {
        title: "Keyword Research Services, The Foundation of Every Strategy",
        description:
          "W3era's keyword research service identifies the precise search terms your potential customers use, including high-volume primary keywords, long-tail variations with lower competition, and question-based queries that your content can directly answer.",
        cta: {
          href: "https://www.w3era.com/seo/services/keywords-research/",
          label: "Explore Keyword Research",
        },
      },
      {
        title: "Semantic SEO Services, Rank for Meaning, Not Just Words",
        description:
          "W3era's Semantic SEO service builds topic clusters with pillar pages and supporting content, integrates semantically related keywords to demonstrate depth and expertise, and implements schema markup to help search engines understand the relationships between different pieces of content on your site.",
        cta: { href: "https://www.w3era.com/seo/services/semantic-seo/", label: "Explore Semantic SEO" },
      },
    ],
    moreLabel: "More Services",
    moreLinks: [
      { href: "https://www.w3era.com/seo/services/guest-posting/", label: "Guest Posting" },
      { href: "https://www.w3era.com/seo/services/article-submission/", label: "Article Submission" },
      { href: "https://www.w3era.com/seo/services/blog-commenting/", label: "Blog Commenting" },
    ],
    blogs: [
      { href: "https://www.w3era.com/blog/seo/complete-guide-to-on-page-seo/", label: "Complete Guide to On-Page SEO" },
      { href: "https://www.w3era.com/blog/seo/on-page-seo-checklist/", label: "On-Page SEO Checklist" },
      { href: "https://www.w3era.com/blog/seo/seo-on-page-audit/", label: "SEO On-Page Audit Guide" },
      { href: "https://www.w3era.com/blog/seo/on-page-vs-off-page-seo/", label: "On-Page vs Off-Page SEO" },
      { href: "https://www.w3era.com/blog/seo/title-tag-optimization-click-worthy-titles/", label: "Title Tag Optimization for Click-Worthy Titles" },
      { href: "https://www.w3era.com/blog/seo/seo-content-writing-tips-for-ranking/", label: "SEO Content Writing Tips for Ranking" },
      { href: "https://www.w3era.com/blog/seo/how-to-do-keyword-research/", label: "How to Do Keyword Research" },
      { href: "https://www.w3era.com/blog/seo/what-is-semantic-seo/", label: "What Is Semantic SEO?" },
    ],
  },
  {
    id: "s3",
    navLabel: "Off-Page & Links",
    title: "Off-Page SEO & Link Building",
    description:
      "Authority is the currency of search rankings. This section covers the activities that build your site's authority and reputation through high-quality backlinks and credible brand mentions.",
    items: [
      {
        title: "Off-Page SEO Services, Build Authority Beyond Your Site",
        description:
          "Off-page SEO encompasses everything that happens outside the boundaries of your website that signals trust, authority, and relevance to search engines. W3era's off-page SEO service takes a systematic, white-hat approach to building the external signals that directly influence how your pages rank.",
        cta: { href: "https://www.w3era.com/seo/services/off-page-seo/", label: "Explore Off-Page SEO" },
      },
      {
        title: "Link Building Services, Quality Over Quantity",
        description:
          "A single link from a high-authority, topically relevant website carries more ranking power than hundreds of low-quality links from irrelevant directories. W3era's link building team uses proven white-hat outreach techniques to earn placements on websites that genuinely improve your authority.",
        cta: { href: "https://www.w3era.com/seo/services/link-building/", label: "Explore Link Building" },
      },
      {
        title: "Guest Posting Services, Earn Links and Reach New Audiences",
        description:
          "Guest posting on high-authority, relevant websites earns you a quality contextual backlink and puts your brand in front of a new audience. W3era's guest posting service manages the entire process, from identifying suitable publications to outreach and placement logistics.",
        cta: { href: "https://www.w3era.com/seo/services/guest-posting/", label: "Explore Guest Posting" },
      },
      {
        title: "Citation Submission Service, Consistent NAP, Higher Local Authority",
        description:
          "Citations are a critical local ranking signal. W3era's citation submission service audits your existing citation profile, corrects inconsistencies, and submits your accurate business details to high-quality directories relevant to your industry and geography.",
        cta: { href: "https://www.w3era.com/seo/services/citation-submissions/", label: "Explore Citations" },
      },
    ],
    blogs: [
      { href: "https://www.w3era.com/blog/seo/link-building-complete-guide/", label: "Link Building Complete Guide" },
      { href: "https://www.w3era.com/blog/seo/link-building-strategies/", label: "Link Building Strategies" },
      { href: "https://www.w3era.com/blog/seo/7-types-linkable-assets-for-link-building/", label: "7 Types of Linkable Assets" },
      { href: "https://www.w3era.com/blog/seo/broken-link-building-complete-playbook/", label: "Broken Link Building Playbook" },
      { href: "https://www.w3era.com/blog/seo/skyscraper-technique-link-building/", label: "Skyscraper Technique for Link Building" },
      { href: "https://www.w3era.com/blog/seo/resource-page-link-building-guide/", label: "Resource Page Link Building Guide" },
      { href: "https://www.w3era.com/blog/seo/ethical-link-building-the-beginners-guide/", label: "Ethical Link Building Beginner's Guide" },
      { href: "https://www.w3era.com/blog/seo/guide-to-removing-toxic-backlinks/", label: "Guide to Removing Toxic Backlinks" },
    ],
  },
  {
    id: "s4",
    navLabel: "Technical SEO",
    title: "Technical SEO",
    description:
      "Even the best content will not rank if search engines cannot crawl and index it efficiently. Technical SEO is the engineering layer that ensures your site meets modern performance and accessibility standards.",
    items: [
      {
        title: "Technical SEO Services, Build on a Solid Foundation",
        description:
          "W3era's technical SEO service covers XML sitemap creation and submission, robots.txt optimisation, canonical tag implementation, structured data and schema markup, Core Web Vitals optimisation, HTTPS compliance, and log file analysis.",
        cta: { href: "https://www.w3era.com/seo/services/technical-seo/", label: "Explore Technical SEO" },
      },
      {
        title: "Website Speed Optimization Services, Every Second Counts",
        description:
          "W3era's speed optimisation service addresses image compression and next-gen format conversion, browser and server caching, CSS and JavaScript minification and deferral, server response time reduction, and CDN configuration.",
        cta: {
          href: "https://www.w3era.com/seo/services/technical-seo/website-speed-optimization/",
          label: "Explore Speed Optimisation",
        },
      },
      {
        title: "Mobile SEO Services, Mobile-First Is Not Optional",
        description:
          "W3era's Mobile SEO service includes a responsive design audit, mobile-specific page speed optimisation, touch-friendly navigation review, and AMP implementation where appropriate.",
        cta: { href: "https://www.w3era.com/seo/services/mobile-seo/", label: "Explore Mobile SEO" },
      },
    ],
    moreLabel: "Platform-Specific Technical SEO",
    moreLinks: [
      { href: "https://www.w3era.com/seo/services/woocommerce-seo/", label: "WooCommerce SEO" },
      { href: "https://www.w3era.com/seo/services/magento-seo/", label: "Magento SEO" },
    ],
    blogs: [
      { href: "https://www.w3era.com/blog/seo/technical-seo-complete-guide/", label: "Technical SEO Complete Guide" },
      { href: "https://www.w3era.com/blog/seo/technical-seo-checklist/", label: "Technical SEO Checklist" },
      { href: "https://www.w3era.com/blog/seo/core-web-vitals-guide/", label: "Core Web Vitals Guide" },
      { href: "https://www.w3era.com/blog/seo/what-is-robots-txt/", label: "What Is Robots.txt?" },
      { href: "https://www.w3era.com/blog/seo/structured-data-markup/", label: "Structured Data Markup" },
      { href: "https://www.w3era.com/blog/seo/mobile-seo-checklist/", label: "Mobile SEO Checklist" },
      { href: "https://www.w3era.com/blog/seo/javascript-seo-guide/", label: "JavaScript SEO Guide" },
      { href: "https://www.w3era.com/blog/seo/website-migration-without-losing-rankings/", label: "Website Migration Without Losing Rankings" },
    ],
  },
  {
    id: "s5",
    navLabel: "Local SEO",
    title: "Local SEO",
    description:
      "When someone searches for a service near them or in a specific city, local SEO determines whether your business appears or your competitor's does.",
    items: [
      {
        title: "Local SEO Services, Dominate Your Area",
        description:
          "W3era's Local SEO service covers the full local search stack, from local keyword research to Google Business Profile optimisation, citation cleanup, review strategy, and hyperlocal content.",
        cta: { href: "https://www.w3era.com/seo/services/local-seo/", label: "Explore Local SEO" },
      },
      {
        title: "Google My Business Management Services, Own Your Google Listing",
        description:
          "W3era manages your profile with regular posts, photo optimisation, Q&A management, review response management, and category optimisation so Google understands exactly what services you offer and where.",
        cta: { href: "https://www.w3era.com/seo/services/gmb-management/", label: "Explore GMB Management" },
      },
      {
        title: "Google Maps SEO Services, Rank in the Map Pack",
        description:
          "Getting into the local pack requires the right mix of profile authority, citation consistency, review volume and quality, and proximity signals. W3era has systematic processes for helping businesses win those placements.",
        cta: {
          href: "https://www.w3era.com/seo/services/google-maps-seo/",
          label: "Explore Google Maps SEO",
        },
      },
    ],
    moreLabel: "More Services",
    moreLinks: [
      { href: "https://www.w3era.com/seo/services/franchise-seo/", label: "Franchise SEO" },
      { href: "https://www.w3era.com/seo/services/local-seo/", label: "Local Services SEO" },
      { href: "https://www.w3era.com/seo/services/citation-submissions/", label: "Citation Submission" },
    ],
    blogs: [
      { href: "https://www.w3era.com/blog/local-seo/ultimate-local-seo-checklist/", label: "Ultimate Local SEO Checklist" },
      { href: "https://www.w3era.com/blog/seo/differences-between-local-seo-and-hyperlocal-seo/", label: "Local SEO vs Hyperlocal SEO" },
      { href: "https://www.w3era.com/blog/seo/how-to-rank-on-google-maps-the-complete-guide/", label: "How to Rank on Google Maps" },
      { href: "https://www.w3era.com/blog/seo/google-my-business-optimization-checklist/", label: "Google My Business Optimisation Checklist" },
      { href: "https://www.w3era.com/blog/local-seo/google-business-profile-mistakes-that-hurt-your-local-rankings/", label: "GBP Mistakes That Hurt Local Rankings" },
      { href: "https://www.w3era.com/blog/local-seo/local-seo-techniques/", label: "Local SEO Techniques" },
    ],
  },
  {
    id: "s6",
    navLabel: "E-Commerce",
    title: "E-Commerce & Platform SEO",
    description:
      "E-commerce SEO requires a different playbook than service-based SEO. Product pages, category pages, faceted navigation, and structured data for rich snippets create unique challenges and opportunities.",
    items: [
      {
        title: "E-Commerce SEO Services, Drive Traffic That Buys",
        description:
          "W3era's e-commerce SEO service covers the full purchase funnel with product page optimisation, category page content strategies, faceted navigation handling, internal linking, and structured data for price, availability, and ratings.",
        cta: {
          href: "https://www.w3era.com/seo/services/ecommerce-seo/",
          label: "Explore E-Commerce SEO",
        },
      },
      {
        title: "WooCommerce SEO Services, WordPress Stores Done Right",
        description:
          "WooCommerce comes with specific SEO challenges that generic SEO advice does not address. W3era builds platform-specific strategies around URL handling, performance, and indexation.",
        cta: {
          href: "https://www.w3era.com/seo/services/woocommerce-seo/",
          label: "Explore WooCommerce SEO",
        },
      },
      {
        title: "Magento SEO Services, Enterprise E-Commerce Performance",
        description:
          "W3era's Magento SEO specialists address complex URL structures, crawl budget, layered navigation, and structured data across large product catalogues.",
        cta: { href: "https://www.w3era.com/seo/services/magento-seo/", label: "Explore Magento SEO" },
      },
      {
        title: "Ecommerce Website Development Services, Build to Rank",
        description:
          "W3era's e-commerce development team builds stores on a foundation of clean code, fast load times, mobile responsiveness, and SEO-friendly URL structures so your store can rank effectively from launch.",
        cta: {
          href: "https://www.w3era.com/seo/services/woocommerce-seo/",
          label: "Explore E-Commerce Development",
        },
      },
    ],
    blogs: [
      { href: "https://www.w3era.com/blog/seo/ecommerce-seo-complete-guide/", label: "E-Commerce SEO Complete Guide" },
      { href: "https://www.w3era.com/blog/seo/seo-checklist-for-e-commerce-website/", label: "SEO Checklist for E-Commerce Websites" },
      { href: "https://www.w3era.com/blog/seo/best-e-commerce-platforms-for-seo/", label: "Best E-Commerce Platforms for SEO" },
      { href: "https://www.w3era.com/blog/seo/magento-2-seo-guide/", label: "Magento 2 SEO Guide" },
      { href: "https://www.w3era.com/blog/seo/magento-seo-mistakes/", label: "Common Magento SEO Mistakes" },
      { href: "https://www.w3era.com/blog/seo/ecommerce-seo-company-fast-business-growth/", label: "E-Commerce SEO Company for Fast Growth" },
    ],
  },
  {
    id: "s7",
    navLabel: "Industry SEO",
    title: "Industry-Specific SEO",
    description:
      "Every industry has its own search landscape: different buyer intent, content expectations, compliance requirements, and competitive dynamics.",
    items: [
      {
        title: "Healthcare and Medical SEO",
        description:
          "Healthcare searches carry high intent and require exceptional E-E-A-T signals at every level. W3era's healthcare SEO strategies ensure your content meets elevated YMYL standards while ranking for the queries your target patients are searching for.",
        links: [
          { href: "https://www.w3era.com/seo-by-industry/health/", label: "Health and Wellness SEO" },
          { href: "https://w3era.com/seo/services/seo-for-doctors/", label: "SEO for Doctors" },
        ],
      },
      {
        title: "Legal SEO",
        description:
          "Legal SEO is one of the most hyper-competitive and highly local niches in search marketing. Ranking for legal terms requires a combination of strong local authority, comprehensive practice-area content, and a trusted backlink profile.",
        links: [
          { href: "https://www.w3era.com/seo-by-industry/legal/", label: "Legal SEO Services" },
          { href: " https://www.w3era.com/seo/services/seo-accountants/", label: "SEO for Accountants" },
          { href: " https://www.w3era.com/seo/services/professional-services-seo/", label: "SEO for Professionals" },
        ],
      },
      {
        title: "Real Estate SEO",
        description:
          "Real estate buyers and sellers search locally and specifically. Hyperlocal content, neighbourhood-level optimisation, and Google Maps visibility are the core drivers of real estate SEO success.",
        links: [{ href: "https://www.w3era.com/seo/services/real-estate-seo/", label: "Real Estate SEO Services" }],
      },
      {
        title: "More Industry Verticals",
        description:
          "W3era has developed SEO expertise across a wide range of additional industry verticals, each with its own content standards, keyword landscapes, and competitive dynamics.",
        links: [
          { href: "https://www.w3era.com/seo/services/finance-seo/", label: "Finance SEO" },
          { href: "https://www.w3era.com/seo/services/travel-seo/", label: "Travel SEO" },
          { href: "https://w3era.com/seo/services/hotel-seo/", label: "Hotel and Hospitality" },
          { href: "https://www.w3era.com/seo-by-industry/education/", label: "Education SEO" },
          { href: "https://www.w3era.com/seo-by-industry/automotive-transportation/", label: "Automotive SEO" },
          { href: "https://www.w3era.com/seo/services/technology-seo/", label: "Technology SEO" },
          { href: "https://www.w3era.com/seo-by-industry/industrial/", label: "Industrial SEO" },
          { href: "https://www.w3era.com/seo/services/jewellery-seo/", label: "Jewelry SEO" },

          { href: " https://www.w3era.com/seo/services/food-beverages-seo/", label: "Food and Beverages" },
          { href: "https://www.w3era.com/seo-by-industry/home-repair/", label: "Home and Repair" },
          { href: "https://www.w3era.com/seo/services/seo-for-cleaning-services/", label: "Cleaning Services" },
          { href: "https://www.w3era.com/seo/services/locksmith-seo/", label: "Locksmith SEO" },
          { href: "https://www.w3era.com/seo-by-industry/nonprofits/", label: "Nonprofit SEO" },
          { href: "https://www.w3era.com/seo/services/crypto-seo/", label: "Crypto SEO" },
          { href: "https://www.w3era.com/seo/services/franchise-seo/", label: "Franchise SEO" },
          { href: "https://www.w3era.com/seo-by-industry/", label: "View All Industries" },
        ]
      },
    ],
    blogs: [
      { href: "https://www.w3era.com/blog/seo/healthcare-seo-complete-guide/", label: "Healthcare SEO Complete Guide" },
      { href: "https://www.w3era.com/blog/seo/what-makes-healthcare-seo-different/", label: "What Makes Healthcare SEO Different?" },
      { href: "https://www.w3era.com/blog/seo/seo-for-doctors-attract-high-intent-patients/", label: "SEO for Doctors: Attract High-Intent Patients" },
      { href: "https://www.w3era.com/blog/seo/seo-services-for-law-firms-usa/", label: "SEO Services for Law Firms USA" },
      { href: "https://www.w3era.com/blog/seo/law-firm-seo-complete-guide/", label: "Law Firm SEO Complete Guide" },
      { href: "https://www.w3era.com/blog/seo/real-estate-seo-complete-guide/", label: "Real Estate SEO Complete Guide" },
    ],
  },
  {
    id: "s8",
    navLabel: "Web Dev",
    title: "Website Development for SEO",
    description:
      "A website that ranks starts with how it is built. W3era's development team creates sites that are fast, mobile-first, technically clean, and fully optimised for search engines from day one.",
    items: [
      {
        title: "SEO-Focused Website Development",
        description:
          "The best SEO investment you can make is building your website correctly from the start. W3era's development team works in close collaboration with SEO specialists to ensure every site has clean, crawlable code, logical architecture, mobile responsiveness, fast load times, and URL structures that align with your keyword strategy.",
      },
    ],
    moreLabel: "Development Services",
    moreLinks: [
      { href: "https://www.w3era.com/web-design-services/", label: "Web Design Services" },
  
      { href: "https://www.w3era.com/wordpress-development-services/", label: "WordPress Development" },
      { href: "https://www.w3era.com/custom-php-development-services-company/", label: "Custom PHP Development" },
      { href: "https://www.w3era.com/asp-dot-net-development-services/", label: "ASP .Net Development" },
      { href: "https://www.w3era.com/laravel-development-services/", label: "Laravel Development" },
      { href: "https://www.w3era.com/mobile-responsive-designing-services/", label: "Mobile Website Design" },
      { href: "https://www.w3era.com/magento-web-development-services/", label: "Magento Development" },
    ],
    blogs: [
      { href: "https://www.w3era.com/blog/website-development/guide-to-e-commerce-website-development/", label: "Guide to E-Commerce Website Development" },
      { href: "https://www.w3era.com/blog/website-development/how-much-does-website-development-cost/", label: "How Much Does Website Development Cost?" },
      { href: "https://www.w3era.com/blog/website-development/latest-web-development-trends/", label: "Latest Web Development Trends" },
      { href: "https://www.w3era.com/blog/website-development/speed-of-a-wordpress-site/", label: "How to Speed Up a WordPress Site" },
      { href: "https://www.w3era.com/blog/website-development/top-7-advantages-of-custom-web-development-services/", label: "Top 7 Advantages of Custom Web Development" },
      { href: "https://www.w3era.com/blog/website-development/top-faqs-about-mobile-friendly-websites/", label: "Top FAQs About Mobile-Friendly Websites" },
    ],
  },
  {
    id: "s9",
    navLabel: "Best Practices",
    title: "SEO Best Practices, What to Do and What to Avoid",
    description:
      "Good SEO is built on consistency, quality, and patience. Certain tactics can cause lasting damage to your site's credibility and rankings.",
    items: [
      {
        title: "White-Hat SEO, The Only Sustainable Approach",
        description:
          "White-hat SEO refers to optimisation techniques that follow search engine guidelines and focus on delivering genuine value to users. It is the only approach that produces durable results, survives algorithm updates, and does not put your domain at risk of manual penalties.",
      },
      {
        title: "AI-Powered SEO, Work Smarter, Not Just Harder",
        description:
          "AI tools have transformed the speed and precision with which SEO work can be done. Keyword research, content gap analysis, trend forecasting, SERP feature analysis, and performance reporting can all be accelerated significantly with the right AI-enhanced workflows. AI accelerates; humans make it trustworthy.",
      },
    ],
    practices: [
      {
        title: "White-Hat SEO, Do This",
        tone: "good",
        points: [
          "Create content that genuinely answers user questions",
          "Earn backlinks through quality, outreach, and relationships",
          "Optimise for users first, search engines second",
          "Be transparent about who you are and what you offer",
          "Use AI tools to accelerate, not replace, editorial quality",
        ],
      },
      {
        title: "Black-Hat SEO, Avoid This",
        tone: "bad",
        points: [
          "Keyword stuffing that makes content unreadable",
          "Duplicate content across your site",
          "Low-quality backlinks from link farms or irrelevant directories",
          "Hidden text and links visible only to crawlers",
          "Cloaking with different content for users versus search engines",
        ],
      },
    ],
    warning:
      "If an SEO vendor promises guaranteed rankings in days, or offers 10,000 backlinks for $50, those are red flags. Sustainable SEO does not work that way.",
    blogs: [
      { href: "https://www.w3era.com/blog/seo/five-tips-avoiding-black-hat-seo/", label: "5 Tips for Avoiding Black Hat SEO" },
      { href: "https://www.w3era.com/blog/seo/seo-mistakes-avoid-higher-google-rankings/", label: "SEO Mistakes to Avoid for Higher Rankings" },
      { href: "https://www.w3era.com/blog/seo/what-are-the-most-important-seo-ranking-factors/", label: "Most Important SEO Ranking Factors" },
      { href: "https://www.w3era.com/blog/seo/googles-e-e-a-t/",
 label: "Google's E-E-A-T Explained" },
      { href: "https://www.w3era.com/blog/seo/ai-vs-traditional-seo/", label: "AI vs Traditional SEO" },
      { href: "https://www.w3era.com/blog/seo/future-of-seo-trends-strategies/", label: "Future of SEO: Trends and Strategies" },
    ],
  },
];

function SectionBlogs({
  sectionId,
  blogs,
  isOpen,
  onToggle,
}: {
  sectionId: string;
  blogs: CtaLink[];
  isOpen: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-[#A8D6EE] bg-[#EAF6FC]">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        onClick={() => onToggle(sectionId)}
      >
        <span className="flex items-center gap-3">
          <span className="text-sm font-semibold text-blue">Related Blog Posts</span>
          <span className="rounded-full bg-purple px-2.5 py-1 text-xs font-bold text-white">
            {blogs.length}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-blue transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen ? (
        <div className="grid gap-3 border-t border-[#A8D6EE] px-5 py-5 md:grid-cols-2 xl:grid-cols-3">
          {blogs.map((blog) => (
            <Link
              key={blog.href}
              href={blog.href}
              target="_blank"
              className="group flex items-start gap-3 rounded-xl border border-transparent bg-white px-4 py-3 text-sm text-textGrey transition hover:border-[#A8D6EE] hover:text-blue"
            >
              <span className="mt-1.5 h-2 w-2 rounded-full bg-blue" />
              <span>{blog.label}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function SeoHubPage({ result, cluth }: any){
  const [openBlogSections, setOpenBlogSections] = useState<Record<string, boolean>>(
    () =>
      sections.reduce<Record<string, boolean>>((accumulator, section, index) => {
        accumulator[section.id] = index === 0;
        return accumulator;
      }, {}),
  );
const [data, setdata] = useState<any>()

    useEffect(() => {
        setdata(result?.data)
    }, [result])

  const orderedSections = useMemo(() => sections, []);

  const handleToggleBlogs = (sectionId: string) => {
    setOpenBlogSections((previous) => ({
      ...previous,
      [sectionId]: !previous[sectionId],
    }));
  };

  return (
    <div className="bg-white text-homeblack">
      <section className="relative overflow-hidden bg-blue">
        {/* <div className="absolute -right-32 -top-32 h-112 w-md rounded-full border border-white/10" />
        <div className="absolute right-[6%] top-[-10%] h-128 w-lg rounded-full border border-white/10" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="relative z-10">
            <span className="mb-5 inline-flex rounded-full border border-white/35 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
              W3era SEO Hub - Complete Guide
            </span>
            <h1 className="max-w-3xl text-[30px] font-bold leading-tight text-white lg:text-[42px] 2xl:text-[52px]">
              Your Complete SEO Guide
              <br />
              Powered by W3era
            </h1>
            <p className="mt-5 max-w-2xl text-[18px] font-semibold leading-[28px] text-white">
              Boost your global online presence with AI-driven SEO strategies and proven methodologies.
            </p>
            <p className="mt-4 max-w-3xl text-[15px] leading-[28px] text-white/85 lg:text-[17px]">
              We analyse data, optimise your website, and drive higher rankings, increased traffic,
              and long-term growth. From core services to local, technical, e-commerce, and
              industry-specific SEO, navigate by section to find what your business needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                className="h-[48px] rounded-full bg-white px-6 text-[15px] font-semibold text-pink shadow-sm hover:bg-lightpink"
              >
                <Link href="https://www.w3era.com/get-a-free-quote/" target="_blank">
                  <Quote className="h-4 w-4" />
                  Get a Free Quote
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-[48px] rounded-full border-2 border-white/40 bg-transparent px-6 text-[15px] font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="https://www.w3era.com/request-a-free-seo-analysis/" target="_blank">
                  <Sparkles className="h-4 w-4" />
                  Get AI-Powered SEO Solutions
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative z-10 hidden lg:block">
            <Card className="border-[3px] border-pink bg-white shadow-none">
              <CardContent className="relative p-8">
                <div className="text-4xl font-bold leading-none text-homeblack">1 Million+</div>
                <div className="mt-3 text-[15px] text-textGrey">Keywords Ranked Worldwide</div>
                <div className="absolute -bottom-5 left-6 inline-flex items-center gap-3 rounded-lg bg-pink px-5 py-3 text-white shadow-none">
                  <span className="text-lg font-extrabold">250+</span>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/80">
                    SEO Experts Onboard
                  </span>
                </div>
              </CardContent>
            </Card>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {heroStats.map((stat) => (
                <Card
                  key={stat.label}
                  className="aspect-square rounded-full border-0 bg-white shadow-none"
                >
                  <CardContent className="flex h-full flex-col items-center justify-center p-4 text-center">
                    <CheckCircle2 className="mb-2 h-5 w-5 text-[#16a34a]" />
                    <div
                      className={cn(
                        "font-bold text-blue",
                        stat.compact ? "text-sm" : "text-2xl",
                      )}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] font-medium leading-4 text-textGrey">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div> */}
           <CommonBanner status={'true'} title={data?.title} description={data?.description} image={data?.image}
                                btntext={data?.link_text} btnlink={data?.link_url} image_alt={data?.image_alt} />
      </section>

      <nav className="top-0 z-40 border-y border-[#E7E7EF] bg-white shadow-xs">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-1 scrollbar-none [&::-webkit-scrollbar]:hidden">
          {orderedSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={cn(
                "whitespace-nowrap border-b-2 border-transparent px-4 py-4 text-sm font-semibold text-[#545479] transition hover:text-pink",
                section.id === "s1" && "border-pink text-pink",
              )}
            >
              {section.navLabel}
            </a>
          ))}
        </div>
      </nav>

      <main className="mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="space-y-10">
          {orderedSections.map((section) => (
            <Card
              key={section.id}
              id={section.id}
              className="overflow-hidden rounded-[24px] border-[#E9EDF3] shadow-[0_10px_30px_rgba(20,20,50,0.06)]"
            >
              <CardHeader className="bg-blue p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  {/* <span className="w-fit rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                    {`Cluster ${section.id.replace("s", "0")}`}
                  </span> */}
                  <div>
                    <h2 className="text-[24px] font-bold text-white lg:text-[38px]">{section.title}</h2>
                    <CardDescription className="max-w-3xl text-[15px] leading-[28px] text-white/90">
                      {section.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-8 p-6 md:p-8">
                {section.items.map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#eef3f7] pb-8 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-[22px] font-bold text-homeblack">{item.title}</h3>
                    <p className="mt-3 max-w-5xl text-[15px] leading-[30px] text-textGrey lg:text-[18px] lg:leading-[32px]">
                      {item.description}
                    </p>

                    {item.cta ? (
                      <Button asChild className="mt-5 h-[48px] rounded-full bg-pinkdarker px-5 text-[15px] font-medium hover:bg-pink">
                        <Link href={item.cta.href} target="_blank">
                          {item.cta.label}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    ) : null}

                    {item.links?.length ? (
                      <div className="mt-5 flex flex-wrap gap-3">
                        {item.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            className="rounded-full border border-[#DFF0F8] bg-lightblue px-4 py-2 text-sm font-medium text-blue transition hover:bg-blue hover:text-white"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}

                {section.moreLinks?.length ? (
                  <div className="border-t border-dashed border-[#d9e7ef] pt-6">
                    <div className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-textGrey">
                      {section.moreLabel}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {section.moreLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          className="rounded-full border border-[#DFF0F8] bg-lightblue px-4 py-2 text-sm font-medium text-blue transition hover:bg-blue hover:text-white"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}

                {section.practices?.length ? (
                  <div className="grid gap-5 lg:grid-cols-2">
                    {section.practices.map((practice) => (
                      <div
                        key={practice.title}
                        className={cn(
                          "rounded-2xl border p-6",
                          practice.tone === "good"
                            ? "border-[#A8D6EE] bg-[#F6FCFF]"
                            : "border-[#FAD6E0] bg-lightpink",
                        )}
                      >
                        <h4
                          className={cn(
                            "text-lg font-bold",
                            practice.tone === "good" ? "text-blue" : "text-pinkdarker",
                          )}
                        >
                          {practice.title}
                        </h4>
                        <ul className="mt-4 space-y-3">
                          {practice.points.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-sm leading-7 text-textGrey lg:text-[16px]">
                              <span
                                className={cn(
                                  "mt-2 h-2 w-2 rounded-full",
                                  practice.tone === "good" ? "bg-blue" : "bg-pink",
                                )}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}

                {section.warning ? (
                  <div className="rounded-2xl border border-[#F8C4D2] bg-lightpink px-5 py-4 text-sm italic leading-7 text-pinkdarker">
                    {section.warning}
                  </div>
                ) : null}

                {section.blogs?.length ? (
                  <SectionBlogs
                    sectionId={section.id}
                    blogs={section.blogs}
                    isOpen={!!openBlogSections[section.id]}
                    onToggle={handleToggleBlogs}
                  />
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
         {
         data?.service_packages_faq?.title && data?.service_packages_faq?.card &&
          <div className='faq'>
              <Faq props={data?.service_packages_faq?.card || []} title={data?.service_packages_faq.title} />
          </div>
        }
        <section className="mt-12 rounded-4xl bg-blue px-6 py-12 text-center text-white md:px-10">
          <h2 className="text-[28px] font-bold leading-tight md:text-[38px]">
            Ready to Grow Your Business with SEO?
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-[28px] text-white/85 md:text-[17px]">
            W3era has helped over 10,000 businesses across 35+ countries improve
            organic rankings, drive qualified traffic, and generate measurable revenue from search.
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            {ctaSteps.map((step, index) => (
              <div
                key={step}
                className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-left"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pink text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span className="text-sm leading-6 text-white/85">{step}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild className="h-[48px] rounded-full bg-pink px-6 text-[15px] font-semibold text-white hover:bg-pinkdarker">
              <Link href="https://www.w3era.com/get-a-free-quote/" target="_blank">
                Get a Free SEO Quote
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-[48px] rounded-full border-2 border-white/40 bg-transparent px-6 text-[15px] font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="https://www.w3era.com/request-a-free-seo-analysis/" target="_blank">
                Analyse Your Website Free
              </Link>
            </Button>
          </div>
        </section>

        <div className="py-8 text-center text-sm text-textGrey">
          W3era Web Technology Pvt Ltd | 15+ Years in SEO | 10,000+ Clients | 35+ Countries
        </div>
      </main>
    </div>
  );
}
