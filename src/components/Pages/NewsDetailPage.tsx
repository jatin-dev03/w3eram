'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { MdOutlineCalendarMonth, MdOutlineKeyboardDoubleArrowRight, MdVerified } from "react-icons/md";
// import { StyledWrapper } from '@/components/Styled'
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { FaAngleDown, FaXTwitter } from 'react-icons/fa6';
import { IoArrowDown, IoFolderOutline, IoList, IoNewspaperOutline, IoShareSocial } from 'react-icons/io5';
import Image from 'next/image';
import { motion, AnimatePresence } from "framer-motion"
import { CiClock2 } from 'react-icons/ci';
import Button from '@/components/CommonComponent/button';
import { FaUserCircle } from "react-icons/fa";
import Faq1 from "@/components/Home/faqComp";
import styled from 'styled-components';
import { RiArrowLeftDoubleFill, RiArrowRightDoubleFill } from 'react-icons/ri';
import { BiCategory } from "react-icons/bi";
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import axios from 'axios';
import { BASE_URL } from '@/util/api';
import { fetchNewsCategories, getCachedNewsCategories } from '@/lib/sidebar-cache';

const Blogs = ({ apidata, blogs  }: any) => {
    // console.log("slug",slug);
    // console.log('oooooo', apidata);
    // console.log('oooooo', blogs);

    const [path_name, setPathName] = useState('');
    const [headings, setHeadings] = useState<any>([]);
    const [isExpanded, setIsExpanded] = useState(false)
    const pathname = usePathname(); 
    const [isOpen, setIsOpen] = useState(true);
    const [showrecentblogs, setshowrecentblogs] = useState(false)
    const [expandedTitle, setExpandedTitle] = useState<number | null>(null)
    const [expandedSummary, setExpandedSummary] = useState<number | null>(null)
    const [blogBannerStyle, setBlogBannerStyle] = useState({});
    const [showcategory, setshowcategory] = useState(false);
    const [newsCategories, setNewsCategories] = useState<any[] | null>(
        () => blogs?.results?.category || getCachedNewsCategories()
    );
    const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);
    const [categoriesError, setCategoriesError] = useState(false);
    const [isAsideExpanded, setIsAsideExpanded] = useState(true);

    const toggleAsideVisibility = () => {
    setIsAsideExpanded(!isAsideExpanded);
};

    // console.log(apidata,"rrrr");
    const toggleVisibility = () => {
        setIsOpen(!isOpen);
    };
    const toggleVisibilityrecent = () => {
        setshowrecentblogs(!showrecentblogs);
    };

    const loadNewsCategories = async () => {
        const cached = getCachedNewsCategories();
        if (cached) {
            setNewsCategories(cached);
            return;
        }
        if (isCategoriesLoading) return;
        setIsCategoriesLoading(true);
        setCategoriesError(false);
        try {
            const cats = await fetchNewsCategories();
            if (cats) {
                setNewsCategories(cats);
            }
        } catch (err) {
            console.error("Error loading news categories:", err);
            setCategoriesError(true);
        } finally {
            setIsCategoriesLoading(false);
        }
    };

    const toggleVisibilitycategory = () => {
        const nextState = !showcategory;
        setshowcategory(nextState);
        if (nextState && !newsCategories && !getCachedNewsCategories()) {
            void loadNewsCategories();
        }
    };

    const activeNewsCategories = newsCategories || getCachedNewsCategories() || blogs?.results?.category || null;
    const segments = pathname!.replace(/\/$/, '').split('/');
    const lastsegment = segments.pop();
    const [parsedBody, setParsedBody] = useState<string | null>(null);

    useEffect(() => {
        setPathName(window.location.href);
    }, []);
    useEffect(() => {
        if (apidata?.body) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(apidata.body, 'text/html');
            const headingElements = doc.querySelectorAll('h2, h3');
            const extractedHeadings = Array.from(headingElements)
                .map((heading: any) => {
                    let text = heading.innerText.trim();
                    if (!text) return null;
                    const slug = text
                        .toLowerCase()
                        .replace(/\s+/g, '-')
                        .replace(/[^\w-]+/g, '')
                        .replace(/^-+|-+$/g, '');
                    if (!slug) return null;
                    heading.id = slug;
                    heading.classList.add(slug);
                    return { id: slug, text, tag: heading.tagName };
                })
                .filter(Boolean);
                setHeadings(extractedHeadings);
                // console.log(extractedHeadings,"rrrr");
            setParsedBody(doc.body.innerHTML);
            // console.log(doc.body.innerHTML);
        }
    }, [apidata.body]);

    const scrollToSection = (targetId: string) => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

            if (window.location.hash) {
                window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
            }
        }
    };
    function truncateText(text: string, limit: number) {
        if (text?.length > limit) {
            return text.substring(0, limit) + '...'
        }
        return text
    }
    useEffect(() => {
        const images = [
            '/blog/blog-inner-bg1.webp',
            '/blog/blog-inner-bg2.webp',
            '/blog/blog-inner-bg3.webp',
            '/blog/blog-inner-bg4.webp',
            '/blog/blog-inner-bg5.webp',
        ];

        // Select a random image
        const randomImage = images[Math.floor(Math.random() * images.length)];

        // Set background image dynamically
        setBlogBannerStyle({
            backgroundImage: `url(${randomImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        });
    }, []);
    return (
        <div>
            {
                <div className='w-full '>
                    <div className='mb-8'>
                        <div
                            className="w-full h-[430px]  hidden bg-image md:block px-6"
                            style={blogBannerStyle} // Apply the dynamically set style
                        >
                        </div>
                        <div className=' md:mt-[-45vh] xl:mt-[-300px] md:w-[70%] lg:w-[70%] rounded-2xl shadow-sm h-fit xl:w-fit mx-auto '>
                            <Image src={apidata?.image} alt={apidata?.image_alt} height={381} width={970} 
                            unoptimized
                            className='mx-auto 3xl:w-auto  rounded-2xl max-h-[382px] 3xl:h-full border-blue'></Image>
                        </div>
                    </div>
                    <div className=' py-5'>
                        <div className='w-full  flex lg:gap-0 xl:gap-3 2xlgap-10 flex-col-reverse  lg:flex-row lg:flex-nowrap 2xl:ml-20 flex-wrap xl:w-[95%]
                        2xl:w-[80%]  px-4 text-white mb-8 lg:mb-32 '>
                            <aside className={`${isAsideExpanded ? 'xl:min-w-[314px] lg:w-[314px]' : 'w-[60px]'} transition-all duration-300 h-fit sticky top-20`}>

    <div 
        className={` hidden h-[30px] w-[30px] lg:flex justify-center items-center bg-homegrey text-white rounded-full absolute ${isAsideExpanded ? '-right-5' : '-right-6'} top-2 cursor-pointer z-10`}
        onClick={toggleAsideVisibility}
    >
        {isAsideExpanded ? (
            <RiArrowLeftDoubleFill className="text-[20px] duration-200" />
        ) : (
            <RiArrowRightDoubleFill className="text-[20px] duration-200" />
        )}
    </div>

    <div className={`flex flex-col gap-6 ${isAsideExpanded ? 'block' : 'hidden'}`}>
        <div className="leading-tight w-full px-4 rounded-lg text-textGrey text-[18px]">
            <div className="flex justify-between items-center w-full text-black">
                <p className="text-[20px] border-b-2 border-pink pb-1 text-homeblack font-medium mb-4">Table of Contents</p>
                <div className='h-[30px] w-[30px] flex justify-center items-center bg-homegrey text-white rounded-full'>
                    <IoArrowDown
                        className={`text-[20px] duration-200 cursor-pointer ${isOpen ? 'rotate-180' : ''}`}
                        onClick={toggleVisibility}
                    />
                </div>
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        // className='max-h-[90vh] overflow-y-auto lg:border-r-2 border-grey'
                         className="lg:border-r-2 border-grey overflow-hidden"
                    >
                        <div className="max-h-[90vh] overflow-y-auto">
                        <motion.ul
                            className="flex flex-col gap-3 list-disc px-5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {headings.filter((heading: any) => heading.tag === "H2").map((heading: any, index: number) => (
                                <motion.li
                                    key={heading.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ delay: index * 0.2, duration: 0.3 }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => scrollToSection(heading.id)}
                                        className={`pl-${heading.tag === "H3" ? 4 : 3} hover:text-blue cursor-pointer text-left`}
                                    >
                                        {heading.text}
                                    </button>
                                </motion.li>
                            ))}
                        </motion.ul></div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        <div className="leading-tight px-4 rounded-lg text-textGrey text-[18px]">
            <div className="flex justify-between items-center w-full text-homeblack">
                <p className="text-[20px] border-b-2 border-pink pb-1 font-medium mb-4">Recent Posts</p>
                <div className='h-[30px] w-[30px] flex justify-center items-center bg-homegrey text-white rounded-full'>
                    <IoArrowDown
                        className={`text-[20px] duration-200 cursor-pointer ${showrecentblogs ? 'rotate-180' : ''}`}
                        onClick={toggleVisibilityrecent}
                    />
                </div>
            </div>
            <AnimatePresence>
                {showrecentblogs && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className='max-h-[90vh] overflow-y-auto'
                    >
                        <motion.ul
                            className="flex flex-col gap-3 list-disc px-5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {(apidata?.recent_news || blogs?.results?.recent_news)?.map((elem: any, index: number) => (
                                <motion.li
                                    key={elem?.slug_link || index}
                                    className="cursor-pointer hover:text-blue"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ delay: index * 0.2, duration: 0.3 }}
                                >
                                    <Link href={`/news/${elem?.category?.category_slug}/${elem?.slug_link}`}>
                                        {elem?.title}
                                    </Link>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        <div className="leading-tight px-4 h-fit rounded-lg text-textGrey text-[18px]">
            <div className="flex justify-between items-center w-full text-homeblack">
                <p className=" text-[20px] border-b-2 border-pink pb-1 font-medium mb-4">Categories</p>
                <div className='h-[30px] w-[30px] flex justify-center items-center bg-homegrey text-white rounded-full'>
                    <IoArrowDown
                        className={`text-[20px] duration-200 cursor-pointer ${showcategory ? 'rotate-180' : ''}`}
                        onClick={toggleVisibilitycategory}
                    />
                </div>
            </div>
            <AnimatePresence>
                {showcategory && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className='overflow-y-auto'
                    >
                        {isCategoriesLoading && !activeNewsCategories && (
                            <div className="py-3 px-5 flex items-center gap-2 text-[14px] text-homegrey">
                                <Loader2 className="w-4 h-4 animate-spin text-blue" />
                                <span>Loading categories...</span>
                            </div>
                        )}
                        {categoriesError && !activeNewsCategories && !isCategoriesLoading && (
                            <p className="py-3 px-5 text-[14px] text-homegrey">Unable to load categories.</p>
                        )}
                        <motion.ul
                            className="flex flex-col gap-3 list-disc px-5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {activeNewsCategories?.map((elem: any, index: number) => (
                                <motion.li
                                    key={elem?.category_slug || elem?.slug_link || index}
                                    className="cursor-pointer hover:text-blue"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ delay: index * 0.2, duration: 0.3 }}
                                >
                                    <Link href={`/news/${elem?.category_slug}`} key={elem.name}>
                                        <li className='hover:text-pink cursor-pointer'> {elem?.name}</li>
                                    </Link>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
        
        <div className="mx-4">
            <p className="text-xl font-semibold text-homeblack mb-4">Share this post:</p>
            <div className="flex space-x-2">
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(path_name)}`} target="_blank" rel="noopener noreferrer">
                    <span className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1877F2] text-white smooth hover:bg-[#1656A1] hover:-translate-y-1 transition-colors duration-300">
                        <FaFacebookF className="text-xl" />
                    </span>
                </a>
                <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(path_name)}&text=Check%20this%20out!`} target="_blank" rel="noopener noreferrer">
                    <span className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white smooth hover:bg-black hover:-translate-y-1 transition-colors duration-300">
                        <FaXTwitter className="text-xl" />
                    </span>
                </a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(path_name)}`} target="_blank" rel="noopener noreferrer">
                    <span className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0077B5] text-white smooth hover:bg-[#005582] hover:-translate-y-1 transition-colors duration-300">
                        <FaLinkedinIn className="text-xl" />
                    </span>
                </a>
            </div>
        </div>
    </div>

    {!isAsideExpanded && (
        <div className="flex flex-col items-center gap-6 p-2 bg-gray-300 rounded-full">
            <div onClick={toggleVisibility} className="h-[30px] w-[30px] flex justify-center items-center bg-homegrey text-white rounded-full">
                <IoList className="text-[20px]" />
            </div>
            <div onClick={toggleVisibilityrecent} className="h-[30px] w-[30px] flex justify-center items-center bg-homegrey text-white rounded-full">
                <IoNewspaperOutline className="text-[20px]" />
            </div>
            <div onClick={toggleVisibilitycategory} className="h-[30px] w-[30px] flex justify-center items-center bg-homegrey text-white rounded-full">
                <BiCategory className="text-[20px]" />
            </div>
            <div className="h-[30px] w-[30px] flex justify-center items-center bg-homegrey text-white rounded-full">
                <IoShareSocial className="text-[20px]" />
            </div>
        </div>
    )}
</aside>
                            <div className=' w-full lg:w-full  flex flex-col gap-10 text-black '>
                                {/* <div class="table-container"> add this class in a div before adding table for every blog body */}
                                <StyledWrapper>
                                    <div className='bg-white rounded-lg p-4 md:px-8'>
                                        {apidata ? (
                                            <div>
                                                <div>
                                                    <div className=" w-full leading-tight rounded-lg text-textGrey text-[18px] ">
                                                        <div className="text-[16px]  flex items-center justify-start gap-2 flex-wrap">
                                                            <span className="text-blue">
                                                                <Link href="/">Home</Link>
                                                            </span>
                                                            <span>
                                                                <MdOutlineKeyboardDoubleArrowRight />
                                                            </span>
                                                            <span className=" max-w-[150px] text-blue sm:max-w-[200px] lg:max-w-[250px]">
                                                                <Link href="/news/">News</Link>
                                                            </span>
                                                            <span>
                                                                <MdOutlineKeyboardDoubleArrowRight />
                                                            </span>
                                                            <span className="truncate max-w-[150px] sm:max-w-[200px] lg:max-w-[250px] text-blue">
                                                                <Link href={`/news/${apidata?.category_slug}`}>
                                                                    {apidata?.category}
                                                                </Link>
                                                            </span>
                                                            <span>
                                                                <MdOutlineKeyboardDoubleArrowRight />
                                                            </span>
                                                            <span className="text-[16px] truncate max-w-[150px] sm:max-w-[200px] lg:max-w-[250px]">
                                                                {apidata?.title}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <h1 className='text-[28px] text-left mt-4 text-homeblack font-bold md:text-left  mb-2'>{apidata.title || "No Title Available"}</h1>
                                                    <div className=" mx-auto ">
                                                        <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-3 text-lg">
                                                            {
                                                                apidata?.blog_date &&
                                                                <div className="flex items-center gap-2">
                                                                    <MdOutlineCalendarMonth className="w-6 h-6" />
                                                                    <span>Published: {apidata?.blog_date}</span>
                                                                </div>
                                                            }
                                                            <div className="flex items-center gap-2">
                                                                <CiClock2 className="w-6 h-6" />
                                                                {
                                                                    apidata?.reading_time > 0 &&
                                                                    <span>{apidata?.reading_time} min.read</span>
                                                                }
                                                            </div>
                                                        </div>
                                                        {
                                                            apidata?.blog_author?.name &&
                                                            <div className="flex items-center gap-3 mb-6">
                                                                <div className="relative w-12 h-12 flex justify-center items-center rounded-full overflow-hidden shrink-0">
                                                                    {
                                                                        apidata?.blog_author?.profile_image ? (
                                                                            <Image
                                                                                src={apidata?.blog_author?.profile_image || ''}
                                                                                alt={apidata?.blog_author?.name || 'Savannah Swanson'}
                                                                                className="w-full h-full object-cover"
                                                                                fill
                                                                                unoptimized
                                                                            />) :
                                                                            (<FaUserCircle className='text-[38px] text-textGrey' />)
                                                                    }
                                                                </div>
                                                                <div className="flex-1">
                                                                    <div className="flex items-center gap-2">
                                                                        <Link href={`/authors/${apidata?.blog_author?.slug}`} passHref>
                                                                    <span className="text-[20px]! text-homeblack font-semibold m-0 cursor-pointer">
                                                                        {apidata?.blog_author?.name}
                                                                    </span>
                                                                        </Link>
                                                                        <MdVerified className="w-5 h-5 text-blue" />
                                                                    </div>
                                                                    <button
                                                                        onClick={() => setIsExpanded(!isExpanded)}
                                                                        className="flex items-center gap-1 text-homegrey text-md hover:text-gray-700 transition-colors"
                                                                    >
                                                                        <span> {apidata?.blog_author?.designation}</span>
                                                                        <motion.span
                                                                            animate={{ rotate: isExpanded ? 180 : 0 }}
                                                                            transition={{ duration: 0.2 }}
                                                                        >
                                                                            <FaAngleDown className="w-4 h-4" />
                                                                        </motion.span>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        }
                                                        <AnimatePresence>
                                                            {isExpanded && (
                                                                <motion.div
                                                                    initial={{ height: 0, opacity: 0 }}
                                                                    animate={{ height: "auto", opacity: 1 }}
                                                                    exit={{ height: 0, opacity: 0 }}
                                                                    transition={{
                                                                        height: { duration: 0.3, ease: "easeOut" },
                                                                        opacity: { duration: 0.2, ease: "easeOut" }
                                                                    }}
                                                                    className="overflow-hidden"
                                                                > <div className="text-homegrey text-[16px] mb-5"
                                                                    dangerouslySetInnerHTML={{ __html: apidata?.blog_author?.description || 'No Description available about author' }} />
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                    <StyledWrapper>
                                                        {parsedBody ? (
                                                            <div
                                                                className="prose text-homeblack w-[98%] lg:w-full leading-[30px] blog-img"
                                                                dangerouslySetInnerHTML={{ __html: parsedBody }}
                                                            />
                                                        ) : (
                                                            <p>Loading content...</p>
                                                        )}
                                                    </StyledWrapper>
                                                    <div className="mt-10">
                                                        <h2>Continue Read Other Related News</h2>
                                                        {apidata?.recent_news?.map((elem: any) => (
                                                            <a 
                                                                key={elem.id}
                                                                href={`/news/${elem.category.category_slug}/${elem.slug_link}`}
                                                                className="block text-[20px] mt-2 text-blue-600 font-semibold"
                                                            >
                                                                <div className='flex ml-2'>
                                                                    <p><ArrowRight/></p> <p className='ml-2'>{elem.title} </p>
                                                                    </div>
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <p>Loading...</p>
                                        )}
                                    
                                    </div>
                                </StyledWrapper>
                            </div>
                        </div>
                    </div>
                </div>
            }
            {
            apidata?.blog_faq.length>0&&
            <Faq1 props={apidata?.blog_faq} title={apidata?.faq_title} />
            }
            <div className='mx-auto border-t border-slate-200 px-5 lg:px-0 lg:w-[95%]  py-12'>
                <p className="text-homeblack font-bold text-[36px] mb-5">More Related News:</p>
                <div className='flex flex-wrap  gap-4 lg:gap-0 lg:justify-between w-full ' >
                    {
                        apidata?.tag_blogs.map((elem: any, i: number) => (
                            <div key={i} className="relative border-2 border-lightblue hover:shadow-xl duration-300 sm:w-[45%] w-[95%] lg:w-[32%] xl:w-[24%] pb-2 rounded-lg">
                                <div className="bg-blue shadow-sm absolute top-3 left-3 text-white text-[17px] font-medium rounded-lg py-1 px-4">
                                    {elem?.blog_date ? (() => {
                                        const date = new Date(elem.blog_date);
                                        const day = String(date.getDate()).padStart(2, '0');
                                        const month = date.toLocaleString('en-US', { month: 'short' });
                                        const year = date.getFullYear();
                                        return `${day} ${month}, ${year}`;
                                    })() : ''}
                                </div>
                                <div className="text-blue font-medium px-3 py-1 w-fit absolute top-3 right-3 rounded-md bg-lightblue">
                                    <Link href={`/news/${elem?.category?.category_slug}`}>
                                    <span>{elem?.category?.name || 'Uncategorized'}</span>
                                    </Link>{' '}
                                </div>
                                <div>
                                    <Image src={elem?.image ||''} unoptimized alt={elem?.image_alt} height={218} width={461} className="rounded-lg w-full max-h-[218px]" />
                                </div>
                            <div className="p-4 flex flex-col gap-3 justify-between">
                            <Link href={`/news/${elem?.category?.category_slug}/${elem?.slug_link}`}>
                                <p className="font-bold text-homeblack text-[24px] leading-tight cursor-pointer" >
                                    {expandedTitle === i ? elem?.title : truncateText(elem?.title, 30)}
                                </p>
                            </Link>
                            <p className="text-homegrey leading-[21px] text-[18px] cursor-pointer" onClick={() => setExpandedSummary(expandedSummary === i ? null : i)}>
                                {expandedSummary === i ? elem?.summary : truncateText(elem?.summary, 60)}
                            </p>
                            <div>
                                <Button href={`/news/${elem?.category?.category_slug}/${elem?.slug_link}`} content={'View'}></Button>
                            </div>
                            </div>
                        </div>))}
                </div>
            </div>
        </div>
    );
};
export default Blogs;


const StyledWrapper = styled.div`
  ul {
    list-style: disc;
  }

  h1, h2, h3, h4, h5, h6, strong {
    color: #333333;
  }

  p, li, td {
    color: #535353;
    font-size: 18px !important;
  }

  ol, ul {
    padding-left: 1.5rem;
    list-style-type: disc;
    color: #535353;
    font-size: 18px !important;
  }

  @media (max-width: 499px){
    table {
    border: 1px solid black;
    margin: 26px 0;
    color: #535353;
    width: 100% !important;
    min-width: 200px;
    display: block;
    max-width: 100%;
    overflow-x: auto;
    border-collapse: collapse;
  }
  }

  @media (min-width: 500px){
    table {
    border: 1px solid black;
    margin: 26px 0;
    color: #535353;
    width: 100% !important;
    min-width: 200px;
    /* display: block; */
    max-width: 100%;
    overflow-x: auto;
    border-collapse: collapse;
  }
  }

 

  td {
    padding: 15px;
    color: #535353;
    border: 1px solid black;
    font-size: 18px !important;
  }

  th {
    border: 1px solid black;
  }

  .table-container {
    width: 100%;
    overflow-x: auto;
  }

  a {
    text-decoration: underline;
    text-decoration-color: #1090d0;
    text-decoration-thickness: 2px;
    text-underline-offset: 5px;
  }

  a:hover {
    text-decoration-color: #ef1649;
  }

  blockquote {
    quotes: "“" "”";
    font-style: italic;
    color: #535353;
    margin: 0 !important;
    padding: 0 !important;
    display: inline;
  }

  blockquote::before {
    content: open-quote;
    margin-bottom: 0; 
    vertical-align: top;
    line-height: 1;
    font-size: inherit;
  }

  blockquote::after {
    content: close-quote;
  }

  blockquote p {
    margin: 0 !important;
    display: inline;
    font-style: italic;
  }

  
  @media (max-width: 499px) {
    h1 { font-size: 28px !important; }
    h2 { font-size: 26px !important; }
    h3 { font-size: 24px !important; }
    h4 { font-size: 22px !important; }
    h5 { font-size: 20px !important; }
    h6 { font-size: 18px !important; }
    p, td, li { font-size: 18px !important; }
  }

  
  @media (min-width: 500px) and (max-width: 1023px) {
    h1 { font-size: 38px !important; }
    h2 { font-size: 26px !important; }
    h3 { font-size: 24px !important; }
    h4 { font-size: 22px !important; }
    h5 { font-size: 20px !important; }
    h6 { font-size: 18px !important; }
    p, td, li { font-size: 16px !important; }
  }

 
  @media (min-width: 1024px) and (max-width: 1299px) {
    h1 { font-size: 38px !important; }
    h2 { font-size: 30px !important; }
    h3 { font-size: 24px !important; }
    h4 { font-size: 22px !important; }
    h5 { font-size: 20px !important; }
    h6 { font-size: 18px !important; }
    p, td, li { font-size: 18px !important; }
  }

  
  @media (min-width: 1300px) {
    h1 { font-size: 54px !important; }
    h2 { font-size: 38px !important; }
    h3 { font-size: 28px !important; }
    h4 { font-size: 22px !important; }
    h5 { font-size: 20px !important; }
    h6 { font-size: 18px !important; }
    p, td, li { font-size: 18px !important; }
  }

  h1, h2, h3, h4, h5, h6,
  p, ul, ol, li {
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

.keyTakeWay{
  background-color: #F1F8FC;
  padding: 1rem 2rem;
  border-radius: 12px;
}

.keyTakeWay strong {
  font-size: 1.1rem;
  font-weight: 900;   
}
.keyTakeWay p strong {
    font-size: 1.5rem;
    color: red;
}


`;
