"use client";

import type { CSSProperties, ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";

import Link from 'next/link';
import { MdOutlineCalendarMonth, MdOutlineKeyboardDoubleArrowRight, MdVerified } from "react-icons/md";
// import { StyledWrapper } from '@/components/Styled'
import Faq1 from "@/components/Home/faqComp";
import BlogExitIntentPopup from "@/components/Pages/BlogExitIntentPopup";
import GetQuoteAudit from '@/components/Pages/GetFreeSeoAuditPage'
import type { BlogHeading } from '@/lib/blog';
import { BASE_URL } from '@/util/api';
import { Form, Input, Modal } from 'antd';
import axios from 'axios';
import { motion } from "framer-motion";
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { BiCategory } from "react-icons/bi";
import { CiClock2 } from 'react-icons/ci';
import { FaFacebookF, FaLinkedinIn, FaUserCircle } from 'react-icons/fa';
import { FaAngleDown, FaXTwitter } from 'react-icons/fa6';
import { IoArrowDown, IoList, IoNewspaperOutline, IoShareSocial } from 'react-icons/io5';
import { RiArrowLeftDoubleFill, RiArrowRightDoubleFill } from 'react-icons/ri';
import defaultImage from "../../../public/blog/defaultImage.webp"
import styled from 'styled-components';
import { fetchBlogSidebarData, getCachedBlogSidebar, type BlogSidebarData } from '@/lib/sidebar-cache';

interface BlogDetailPageProps {
    apidata: any;
    articleUrl: string;
    bannerStyle: CSSProperties;
    blogs?: any;
    contentHtml: string;
    headings: BlogHeading[];
}

const Blogs = ({ apidata, articleUrl, bannerStyle, blogs, contentHtml, headings }: BlogDetailPageProps) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const [isOpen, setIsOpen] = useState(true);
    const [showrecentblogs, setshowrecentblogs] = useState(false)
    const [expandedTitle, setExpandedTitle] = useState<number | null>(null)
    const [expandedSummary, setExpandedSummary] = useState<number | null>(null)
    const [showcategory, setshowcategory] = useState(false);
    const [sidebarData, setSidebarData] = useState<BlogSidebarData | null>(
        () => (blogs?.results ? {
            recent_blogs: blogs.results.recent_blogs || [],
            category: blogs.results.category || [],
        } : null)
    );
    useEffect(() => {
        if (!sidebarData) {
            const cached = getCachedBlogSidebar();
            if (cached) setSidebarData(cached);
        }
    }, [sidebarData]);
    const [isSidebarLoading, setIsSidebarLoading] = useState(false);
    const [sidebarError, setSidebarError] = useState(false);
    const [isAsideExpanded, setIsAsideExpanded] = useState(true);
    const [modalDwdOpen, setModalDwdOpen] = useState(false);
    const [modalContactOpen, setModalContactOpen] = useState(false);
    const [modalData, setModalData] = useState({
        name: "",
        email: ""
    })
    const [isDwding, setIsDwding] = useState(false)
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const ctaClasses =
        "max-w-[180px] py-[8px] border-2 px-2 2xl:px-4 border-pink rounded-full meeting-btn1 inline-flex items-center justify-center";
    const tocHeadings = headings.filter((heading) => heading.tag === "H2");

    const toggleAsideVisibility = () => {
        setIsAsideExpanded(!isAsideExpanded);
    };

    const toggleVisibility = () => {
        setIsOpen(!isOpen);
    };
    const loadSidebarData = async () => {
        const cached = getCachedBlogSidebar();
        if (cached) {
            setSidebarData(cached);
            return;
        }
        if (isSidebarLoading) return;
        setIsSidebarLoading(true);
        setSidebarError(false);
        try {
            const data = await fetchBlogSidebarData();
            if (data) {
                setSidebarData(data);
            }
        } catch (err) {
            console.error("Error loading blog sidebar data:", err);
            setSidebarError(true);
        } finally {
            setIsSidebarLoading(false);
        }
    };

    const toggleVisibilityrecent = () => {
        const nextState = !showrecentblogs;
        setshowrecentblogs(nextState);
        if (nextState && !sidebarData && !getCachedBlogSidebar()) {
            void loadSidebarData();
        }
    };
    const toggleVisibilitycategory = () => {
        const nextState = !showcategory;
        setshowcategory(nextState);
        if (nextState && !sidebarData && !getCachedBlogSidebar()) {
            void loadSidebarData();
        }
    };

    const activeSidebarData = sidebarData || getCachedBlogSidebar() || (blogs?.results ? {
        recent_blogs: blogs.results.recent_blogs || [],
        category: blogs.results.category || [],
    } : null);

    const scrollToHeading = (headingId: string) => {
        const heading = document.getElementById(headingId);

        if (!heading) {
            return;
        }

        heading.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });

        if (window.location.hash) {
            window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
        }
    };

    function truncateText(text: string, limit: number) {
        if (text?.length > limit) {
            return text.substring(0, limit) + '...'
        }
        return text
    }

    useEffect(() => {
        if (!contentHtml) {
            return undefined;
        }

        const handleDocumentClick = (event: Event) => {
            const target = event.target as HTMLElement;
            if (!target) return;

            if (target.id === 'downloadModalOpen') {
                setModalDwdOpen(true);
            }

            if (target.id === 'contactModalOpen') {
                setModalContactOpen(true);
            }
        };

        document.addEventListener('click', handleDocumentClick);

        return () => {
            document.removeEventListener('click', handleDocumentClick);
        };
    }, [contentHtml]);

console.log("Content HTML",contentHtml)
    async function handleDwd() {
        setIsDwding(true)
        try {
            await axios.post(`${BASE_URL}subscription/`, { name: modalData.name, email: modalData.email });
            toast.success("Subscribed successfully");
            const link = document.createElement("a");
            link.href = apidata?.excel_upload;
            link.download = "W3era_Excel.xlsx";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setModalDwdOpen(false)
        } catch (error: any) {
            toast.error(error?.response?.data?.email || "Something went wrong!");
        }
        finally {
            setIsDwding(false)
        }

    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
        setError(emailRegex.test(value) ? "" : "Invalid email format");
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!email || !emailRegex.test(email)) {
            setError("Invalid email format");
            return;
        }

        try {
            await axios.post(`${BASE_URL}subscription/`, {
                email,
                name
            });

            toast.success("Subscribed successfully");

            setEmail("");
            setName("");
            setError("");
        } catch (error: any) {
            toast.error(error?.response?.data?.email || "Something went wrong!");
        }
    };


console.log("api data is coming",apidata)

    return (
        <div>
            {
                <div className='w-full '>
                    <div className='bg-gradient-to-b from-[#F8FCFF] to-white border-b border-slate-200/80 py-6 sm:py-8 mb-6'>
                        <div className='w-full xl:w-[95%] 2xl:w-[80%] mx-auto px-4'>
                            <div className='max-w-4xl mx-auto rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-[0_8px_24px_rgba(16,14,46,0.05)]'>
                                {apidata?.image ? (
                                    <Image
                                        src={apidata.image}
                                        alt={apidata?.image_alt || "blog image"}
                                        height={381}
                                        width={970}
                                        unoptimized
                                        className="w-full h-auto max-h-[380px] object-cover"
                                    />
                                ) : (
                                    <Image
                                        src={defaultImage}
                                        alt={"Blog Page"}
                                        height={381}
                                        width={970}
                                        unoptimized
                                        className="w-full h-auto max-h-[380px] object-cover"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                    <div className=' py-5'>
                        <div className='w-full  flex lg:gap-0 xl:gap-3 2xlgap-10 flex-col-reverse  lg:flex-row lg:flex-nowrap 2xl:ml-20 flex-wrap xl:w-[95%]
                        2xl:w-[80%]  px-4 text-white mb-8 lg:mb-32 '>
                            <aside className={`${isAsideExpanded ? 'xl:min-w-[314px] lg:w-[314px]' : 'w-[60px]'} transition-all duration-300 h-fit sticky top-20`}>

                                {/* <div
                                    className={` hidden h-[30px] w-[30px] lg:flex justify-center items-center bg-homegrey text-white rounded-full absolute ${isAsideExpanded ? '-right-5' : '-right-6'} top-2 cursor-pointer z-10`}
                                    onClick={toggleAsideVisibility}
                                >
                                    {isAsideExpanded ? (
                                        <RiArrowLeftDoubleFill className="text-[20px] duration-200" />
                                    ) : (
                                        <RiArrowRightDoubleFill className="text-[20px] duration-200" />
                                    )}
                                </div> */}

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
                                        <motion.div
                                            initial={false}
                                            animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className={`${isOpen ? 'max-h-[90vh] overflow-y-auto' : 'overflow-hidden'} lg:border-r-2 border-grey`}
                                            aria-hidden={!isOpen}
                                        >
                                            <motion.ul
                                                className="flex flex-col gap-3 list-disc px-5"
                                                initial={false}
                                                animate={{ opacity: isOpen ? 1 : 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                {tocHeadings.map((heading, index: number) => (
                                                    <motion.li
                                                        key={heading.id}
                                                        initial={false}
                                                        animate={{ opacity: isOpen ? 1 : 0 }}
                                                        transition={{ delay: isOpen ? index * 0.1 : 0, duration: 0.2 }}
                                                    >
                                                        <button
                                                            type="button"
                                                            onClick={() => scrollToHeading(heading.id)}
                                                            className="pl-3 hover:text-blue cursor-pointer text-left"
                                                        >
                                                            {heading.text}
                                                        </button>
                                                    </motion.li>
                                                ))}
                                            </motion.ul>
                                        </motion.div>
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
                                        <motion.div
                                            initial={false}
                                            animate={{ height: showrecentblogs ? 'auto' : 0, opacity: showrecentblogs ? 1 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className={showrecentblogs ? 'max-h-[90vh] overflow-y-auto' : 'overflow-hidden'}
                                            aria-hidden={!showrecentblogs}
                                        >
                                            {isSidebarLoading && !activeSidebarData && (
                                                <div className="py-3 px-5 flex items-center gap-2 text-[14px] text-homegrey">
                                                    <Loader2 className="w-4 h-4 animate-spin text-blue" />
                                                    <span>Loading recent posts...</span>
                                                </div>
                                            )}
                                            {sidebarError && !activeSidebarData && !isSidebarLoading && (
                                                <p className="py-3 px-5 text-[14px] text-homegrey">Unable to load recent posts.</p>
                                            )}
                                            <motion.ul
                                                className="flex flex-col gap-3 list-disc px-5"
                                                initial={false}
                                                animate={{ opacity: showrecentblogs ? 1 : 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                {activeSidebarData?.recent_blogs?.map((elem: any, index: number) => (
                                                    <motion.li
                                                        key={elem?.slug_link}
                                                        className="cursor-pointer hover:text-blue"
                                                        initial={false}
                                                        animate={{ opacity: showrecentblogs ? 1 : 0 }}
                                                        transition={{ delay: showrecentblogs ? index * 0.1 : 0, duration: 0.2 }}
                                                    >
                                                        <Link href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`}>
                                                            {elem?.title}
                                                        </Link>
                                                    </motion.li>
                                                ))}
                                            </motion.ul>
                                        </motion.div>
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
                                        <motion.div
                                            initial={false}
                                            animate={{ height: showcategory ? 'auto' : 0, opacity: showcategory ? 1 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className={showcategory ? 'max-h-[90vh] overflow-y-auto' : 'overflow-hidden'}
                                            aria-hidden={!showcategory}
                                        >
                                            {isSidebarLoading && !activeSidebarData && (
                                                <div className="py-3 px-5 flex items-center gap-2 text-[14px] text-homegrey">
                                                    <Loader2 className="w-4 h-4 animate-spin text-blue" />
                                                    <span>Loading categories...</span>
                                                </div>
                                            )}
                                            {sidebarError && !activeSidebarData && !isSidebarLoading && (
                                                <p className="py-3 px-5 text-[14px] text-homegrey">Unable to load categories.</p>
                                            )}
                                            <motion.ul
                                                className="flex flex-col gap-3 list-disc px-5"
                                                initial={false}
                                                animate={{ opacity: showcategory ? 1 : 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                {activeSidebarData?.category?.map((elem: any, index: number) => (
                                                    <motion.li
                                                        key={elem?.category_slug || elem?.name}
                                                        className="cursor-pointer hover:text-blue"
                                                        initial={false}
                                                        animate={{ opacity: showcategory ? 1 : 0 }}
                                                        transition={{ delay: showcategory ? index * 0.1 : 0, duration: 0.2 }}
                                                    >
                                                        <Link href={`/blog/${elem?.category_slug}`} className='hover:text-pink cursor-pointer'>
                                                            {elem?.name}
                                                        </Link>
                                                    </motion.li>
                                                ))}
                                            </motion.ul>
                                        </motion.div>
                                    </div>

                                    <div className="mx-4">
                                        <p className="text-xl font-semibold text-homeblack mb-4">Share this post:</p>
                                        <div className="flex space-x-2">
                                            <a
                                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#1877F2] text-white smooth hover:bg-[#1656A1] hover:-translate-y-1 transition-colors duration-300"
                                                aria-label="Share on Facebook"
                                            >
                                                <FaFacebookF className="text-xl" />
                                            </a>
                                            <a
                                                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=Check%20this%20out!`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-black text-white smooth hover:bg-black hover:-translate-y-1 transition-colors duration-300"
                                                aria-label="Share on X"
                                            >
                                                <FaXTwitter className="text-xl" />
                                            </a>
                                            <a
                                                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#0077B5] text-white smooth hover:bg-[#005582] hover:-translate-y-1 transition-colors duration-300"
                                                aria-label="Share on LinkedIn"
                                            >
                                                <FaLinkedinIn className="text-xl" />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* ================= CTA ================= */}
                                <div className="space-y-10 px-6 max-w-xl mx-auto mt-5">
                                    <div className="bg-blue shadow-md rounded-lg p-6 text-center">
                                        <h3 className="text-[22px] font-bold mb-3 text-white leading-tight">
                                            Get Leads And Increase{" "} Sales
                                        </h3>
                                        <hr className="border-t border-gray-200 my-4" />
                                        <p className="text-smoke mb-8">
                                            Be more than just visible be the go-to choice in your industry.
                                        </p>

                                        <Link href="/get-a-free-quote" className={ctaClasses}>
                                            <span className="meeting-text font-semibold text-sm ">Get a Proposal</span>
                                        </Link>
                                    </div>

                                    <div className="bg-blue shadow-md rounded-lg p-10 text-center">
                                        <h3 className="text-2xl font-bold mb-3 text-white">
                                            Sign up to our Newsletter
                                        </h3>

                                        <hr className="border-t border-gray-200 my-4" />

                                        <form onSubmit={handleSubmit} className="space-y-4 w-full">
                                            <input
                                                type="text"
                                                placeholder="Your Name*"
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-2 focus:ring-orange-400 outline-hidden bg-white text-black"
                                            />
                                            <input
                                                name="email"
                                                required
                                                value={email}
                                                onChange={handleChange}
                                                type="email" placeholder='Email Address*'
                                                className='py-3 px-5 text-homegrey bg-white w-full rounded-lg border-none outline-hidden'
                                            />
                                            <button
                                                type="submit"
                                                className="w-full py-[8px] border-2 px-2 2xl:px-4 border-pinkdarker rounded-full meeting-btn bg-white"
                                            >
                                                <span className="meeting-text font-semibold text-pinkdarker ">KEEP ME UP TO DATE!</span>
                                            </button>
                                        </form>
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
                                                                <Link href="/blog/">Blog</Link>
                                                            </span>
                                                            <span>
                                                                <MdOutlineKeyboardDoubleArrowRight />
                                                            </span>
                                                            <span className="truncate max-w-[150px] sm:max-w-[200px] lg:max-w-[250px] text-blue">
                                                                <Link href={`/blog/${apidata?.category_slug}`}>
                                                                    {apidata?.category}
                                                                </Link>
                                                            </span>
                                                            <span>
                                                                <MdOutlineKeyboardDoubleArrowRight />
                                                            </span>
                                                            <span className="text-[16px] truncate max-w-[150px] sm:max-w-[200px] lg:max-w-[250px] xl:max-w-[400px] 2xl:max-w-full">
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
                                                        <motion.div
                                                            initial={false}
                                                            animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
                                                            transition={{
                                                                height: { duration: 0.3, ease: "easeOut" },
                                                                opacity: { duration: 0.2, ease: "easeOut" }
                                                            }}
                                                            className="overflow-hidden"
                                                            aria-hidden={!isExpanded}
                                                        >
                                                            <div
                                                                className="text-homegrey text-[16px] mb-5"
                                                                dangerouslySetInnerHTML={{ __html: apidata?.blog_author?.description || 'No Description available about author' }}
                                                            />
                                                        </motion.div>
                                                    </div>
                                                    <StyledWrapper>
                                                        {contentHtml ? (
                                                            <>
                                                                <div
                                                                    className="prose text-homeblack w-[98%] lg:w-full leading-[30px] blog-img"
                                                                    dangerouslySetInnerHTML={{ __html: contentHtml }}
                                                                />
                                                            </>
                                                        ) : (
                                                            <p>No content available.</p>
                                                        )}
                                                    </StyledWrapper>
                                                </div>
                                            </div>
                                        ) : (
                                            <p>Blog not available.</p>
                                        )}

                                    </div>
                                </StyledWrapper>
                            </div>
                        </div>
                    </div>
                </div>
            }

            {
                apidata?.blog_faq?.length > 0 &&
                <Faq1 props={apidata?.blog_faq} title={apidata?.faq_title} />
            }
            <div className='mx-auto border-t border-slate-200 px-5 lg:px-0 lg:w-[95%]  py-12'>
                <p className="text-homeblack font-bold text-[36px] mb-5">More Related Blogs:</p>
                <div className='flex flex-wrap  gap-4 lg:gap-0 lg:justify-between w-full ' >
                    {
                        apidata?.tag_blogs?.map((elem: any, i: number) => (
                            <div key={i} className="relative border-2 border-lightblue hover:shadow-xl duration-300 sm:w-[45%] w-[95%] lg:w-[32%] xl:w-[24%] pb-2 rounded-lg">
                                <div className="bg-blue shadow-sm absolute top-3 left-3 text-white text-[17px] font-medium rounded-lg py-1 px-4">
                                    {elem?.blog_date ? (() => {
                                        const date = new Date(elem.blog_date);
                                        const day = String(date.getUTCDate()).padStart(2, '0');
                                        const month = date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
                                        const year = date.getUTCFullYear();
                                        return `${day} ${month}, ${year}`;
                                    })() : ''}
                                </div>
                                <div className="text-blue font-medium px-3 py-1 w-fit absolute top-3 right-3 rounded-md bg-lightblue">
                                    <Link href={`/blog/${elem?.category?.category_slug}`}>
                                        <span>{elem?.category?.name || 'Uncategorized'}</span>
                                    </Link>{' '}
                                </div>
                                <Link href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`} className="block">
                                    <Image src={elem?.image || ''} unoptimized alt={elem?.image_alt} height={218} width={461} className="rounded-lg w-full max-h-[218px]" />
                                </Link>
                                <div className="p-4 flex flex-col gap-3 justify-between">
                                    <Link href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`}>
                                        <p className="font-bold text-homeblack text-[24px] leading-tight cursor-pointer" >
                                            {expandedTitle === i ? elem?.title : truncateText(elem?.title, 30)}
                                        </p>
                                    </Link>
                                    <p className="text-homegrey leading-[21px] text-[18px] cursor-pointer" onClick={() => setExpandedSummary(expandedSummary === i ? null : i)}>
                                        {expandedSummary === i ? elem?.summary : truncateText(elem?.summary, 60)}
                                    </p>
                                    <div>
                                        <Link
                                            href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`}
                                            className="text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300 w-fit"
                                        >
                                            <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                                                <MdOutlineKeyboardDoubleArrowRight className="-rotate-45 group-hover:text-white text-[28px] text-pinkdarker" />
                                            </span>
                                            <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                                                View
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>))}
                </div>
            </div>

            <Modal
                open={modalDwdOpen}
                onCancel={() => setModalDwdOpen(false)}
                footer={null}
                title="One Quick Step Before You Download!"
            >
                <Form layout="vertical" onFinish={handleDwd} onValuesChange={(changedValues, allValues) => {
                    setModalData(allValues);
                }}>
                    <Form.Item label="Name" name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
                        <Input />
                    </Form.Item>

                    <Form.Item label="Email" name="email" rules={[
                        { required: true, message: 'Please enter your email' },
                        { type: 'email', message: 'Please enter a valid email address' }
                    ]}>
                        <Input />
                    </Form.Item>

                    <Form.Item>
                        <button type="submit" className="text-blue bg-white border border-blue px-4 py-1 rounded-md">{isDwding ? <span className='flex gap-2'><Loader2 className='animate-spin' />Downloading</span> : "Download Now!"}</button>
                    </Form.Item>
                </Form>
            </Modal>

            <Modal
                open={modalContactOpen}
                onCancel={() => setModalContactOpen(false)}
                footer={null}
                title="Almost There! Help Us Reach You Faster"
                centered
                width={1000}
            >
                <GetQuoteAudit />
            </Modal>

            <BlogExitIntentPopup apidata={apidata} disabled={modalDwdOpen || modalContactOpen} />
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

  .wranker-cta-wrapper a {
  text-decoration: none !important;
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
