"use client"
// import Footer from '@/components/CommonComponent/footer';
// import Header from '@/components/CommonComponent/header'
// import Navbar from '@/components/CommonComponent/navbar'
// import DownNavbar from '../CommonComponent/DownNavbar'
// import HubspotForm from '@/components/OtherComponent/HubspotForm'
// import React, { useEffect, useState } from 'react'
// import Image from 'next/image'
// import Link from 'next/link'
// import Button from '@/components/CommonComponent/button'
// import { StyledWrapper } from '@/components/Styled'
// import { HiArrowTopRightOnSquare } from 'react-icons/hi2'
// import axios from 'axios';
// import { motion, AnimatePresence } from 'framer-motion';
// import toast from 'react-hot-toast'
// import { usePathname } from 'next/navigation'
// import { BASE_URL } from '@/util/api'
// import { notFound } from "next/navigation";
// import Popup from '@/components/CommonComponent/Popup'
// import { GoArrowUpRight } from 'react-icons/go';
// import { useSearchParams } from "next/navigation"

// const Audit = () => {
//     const [tools_body, settools_body] = useState<any>()
//     const [url, setUrl] = useState('');
//     const pathname = usePathname();
//      const searchParams = useSearchParams()
//     const segments = pathname!.replace(/\/$/, '').split('/');
//     const lastSegment = segments.pop();
//     const [isAnalyzing, setIsAnalyzing] = useState(false);
//     const [result, setResult] = useState<any>(null);
//     const [showPopup, setShowPopup] = useState(false);
//     useEffect(() => {
//     const urlParam = searchParams?.get("url")
//     if (urlParam) {
//       setUrl(decodeURIComponent(urlParam))
//       // Auto-analyze if URL is provided
//       handleSubmit(decodeURIComponent(urlParam))
//     }
//   }, [searchParams])
//     useEffect(() => {

//         const timer = setTimeout(() => {
//             setShowPopup(true);
//         }, 3000);
//         // Cleanup the timer if the component unmounts
//         return () => clearTimeout(timer);
//     }, []);
//     const fetchTools = async () => {
//         try {
//             // console.log('last segment: ' + lastSegment)
//             const response = await axios.get(`${BASE_URL}tools/${lastSegment}`);
//             settools_body(response.data);
//             //   console.log('the tool body is ',response.data);
//         } catch (error: any) {
//             //   console.log("tool body error", error.message);
//         }
//     };
//     useEffect(() => {
//         // console.log('tools body is************************* ')
//         fetchTools();
//     }, []);

//     const handleUrlChange = (e: any) => {
//         setUrl(e.target.value);
//     };
//     const handleClear = () => {
//         setUrl('');
//         setResult(null);
//     };
//     const handleSubmit = async (urlToAnalyze?: string) => {
//         // console.log('api calling of website seo analyser')
//         const targetUrl = urlToAnalyze || url
//     if (!targetUrl) {
//       toast.error("Please enter a URL to analyze")
//       return
//     }
//         setIsAnalyzing(true);
//         try {
//       const response = await axios.post("https://dashboard.wranker.com/api/seo-check/", {
//         url: targetUrl,
//       })
//       setResult(response?.data)
//     } catch (error: any) {
//       toast.error(error.response?.data?.error || "An error occurred while analyzing the URL")
//     }
//     setIsAnalyzing(false)
//   };
//     const getScoreColor = (score: any) => {
//         if (score >= 80) return '#22c55e'
//         if (score >= 60) return '#eab308'
//         return '#ef4444'
//     }
//     const renderCard = (title: any, content: any, className = "") => (
//         <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.3 }}
//             className={`bg-white rounded-xl p-8 shadow-lg border border-gray-100 ${className}`}
//         >
//             <h3 className="text-xl font-bold mb-4 text-homeblack">{title}</h3>
//             <p className='text-homegrey'>{content}</p>
//         </motion.div>
//     )
//     const SEOScoreChart = ({ score }: any) => {
//         const color = getScoreColor(score)
//         const circumference = 2 * Math.PI * 45
//         const strokeDasharray = `${(score / 100) * circumference} ${circumference}`
//         return (
//             <div className="relative w-40 h-40">
//                 <svg className="w-full h-full" viewBox="0 0 100 100">
//                     <circle
//                         className="text-gray-200"
//                         strokeWidth="10"
//                         stroke="currentColor"
//                         fill="transparent"
//                         r="45"
//                         cx="50"
//                         cy="50"
//                     />
//                     <circle
//                         className="text-primary"
//                         strokeWidth="10"
//                         strokeLinecap="round"
//                         stroke={color}
//                         fill="transparent"
//                         r="45"
//                         cx="50"
//                         cy="50"
//                         style={{
//                             strokeDasharray,
//                             strokeDashoffset: 0,
//                             transform: 'rotate(-90deg)',
//                             transformOrigin: '50% 50%',
//                         }}
//                     />
//                 </svg>
//                 <div className="absolute inset-0 flex items-center justify-center">
//                     <span className="text-3xl font-bold" style={{ color }}>
//                         {score}
//                     </span>
//                 </div>
//             </div>
//         )
//     }

//     return (
//         <>
//             {/* <Header /> */}
//             {
//                 showPopup && (
//                     <motion.div
//                         className="fixed md:bottom-10 bottom-4 border border-slate-300 right-4 md:right-10 p-2 z-50 text-white bg-white rounded-2xl shadow-lg"
//                         initial={{ scale: 0, opacity: 0 }}
//                         animate={{ scale: 1, opacity: 1 }}
//                         exit={{ scale: 0, opacity: 0 }}
//                         transition={{ duration: 0.3, ease: 'easeInOut' }}
//                     >
//                         <Popup />
//                         <div className="flex ml-2 items-center gap-4 mt-6">
//                             <Link href="https://wranker.com/" target='_blank'>
//                                 <button className="redirect-to-app_w3era-tools-popup">
//                                     Explore Tools Now                    </button>
//                             </Link>
//                             <button
//                                 className="text-blue  font-bold underline"
//                                 onClick={() => {
//                                     setShowPopup(false);
//                                 }}
//                             >
//                                 Skip for now
//                             </button>
//                         </div>
//                     </motion.div>

//                 )
//             }
//             <DownNavbar />
//             {/* <Navbar /> */}
//             <div className=" ">
//                 <div className='w-full'>
//                     <div className='w-full bg-no-repeat bg-center min-h-[40vh] bg-[url("/images/tool-bg.png")] py-9 flex flex-col justify-center items-center'>
//                         <h1 className='text-[32px] lg:text-[44px] font-bold text-white'>Website SEO Analyzer</h1>
//                     </div>
//                 </div>
//                 <div className='mt-4 w-full px-4 xl:px-0 xl:w-[95%]  2xl:w-[75%] mx-auto'>
//                     <div className='rounded-xl p-7 shadow-xl border-slate-100 border bg-white'>
//                         <div className='bg-grey px-4 py-2 rounded-lg w-full flex items-center gap-3'>
//                             <div className='w-[93px] h-[93px] bg-white rounded-full flex justify-center items-center'>
//                                 <Image src={'/images/website-seo-analyzer.svg'} height={53} width={53} alt={'SEO Analyzer Icon'} />
//                             </div>
//                             <div>
//                                 <p className='text-homeblack font-semibold text-[18px] md:text-[20px]'>
//                                     Website SEO Analyzer
//                                 </p>
//                             </div>
//                         </div>
//                         <div className='rounded-lg w-full border-grey border-2 flex justify-between items-center p-3 px-6 mt-4 bg-white'>
//                             <input
//                                 type="text"
//                                 className='text-textGrey w-full border-none outline-none text-[18px]'
//                                 placeholder='Enter URL'
//                                 value={url}
//                                 onChange={handleUrlChange}
//                             />
//                         </div>
//                         <div className='flex justify-start items-center gap-2 mt-4'>
//                             <div className="w-fit" onClick={()=>{handleSubmit}}>
//                                 {/* <Button type="submit" content={isAnalyzing ? "Analyzing..." : "Analyze"} disabled={isAnalyzing} /> */}
//                                 <button type="submit" disabled={isAnalyzing} className={`text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4  border-lightpink border-2
//                                                                             font-medium  group hover:bg-lightpink transition-all duration-300`}>
//                                     <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full
//                                                                                    border-lightpink border transform transition-transform duration-300 group-hover:bg-pink  group-hover:rotate-45 group-hover:translate-x-2">
//                                         <GoArrowUpRight className="-rotate-30 group-hover:text-white text-[28px] text-pink" />
//                                     </span>
//                                     <span className="tool-analyzed">
//                                         {isAnalyzing ? "Analyzing..." : "Analyze"}                                                                                       </span>
//                                 </button >
//                             </div>
//                             <button onClick={handleClear} className='h-fit px-7 py-2 rounded-md bg-grey text-homeblack font-medium hover:bg-pink hover:text-white duration-200 -mt-4'>Clear</button>
//                         </div>
//                     </div>

//                     <AnimatePresence>
//                         {result && (
//                             <motion.div
//                                 initial={{ opacity: 0, y: 20 }}
//                                 animate={{ opacity: 1, y: 0 }}
//                                 exit={{ opacity: 0, y: -20 }}
//                                 transition={{ duration: 0.5 }}
//                                 className="mt-10 rounded-xl space-y-8"
//                             >
//                                 <div className='flex  justify-between items-center'>

//                                     <h2 className=" font-semibold mb-6 text-gray-800">SEO Analysis Results</h2>
//                                     <div className="mt-4 w-fit">
//                     <button
//                       type="submit"
//                       className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
//                     >
//                       <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
//                         <GoArrowUpRight className="-rotate-30 group-hover:text-white text-[28px] text-pink" />
//                       </span>
//                       <span className="tool-analyzed">
//                         <Link href="https://dashboard.wranker.com/">Sign Up For Detailed Analysis</Link>
//                       </span>
//                     </button>
//                   </div>
//                                     {/* <button  className='h-fit px-7 py-2 rounded-md bg-grey text-homeblack font-medium 
//                             hover:bg-pink hover:text-white duration-200 -mt-4'>
//                                 <Link href={'https://wranker.com/'}>
//                                 for Detailed Analysis
//                                 </Link>
//                                  </button> */}
//                                 </div>
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                                     {renderCard('SEO Score', (
//                                         <div className="flex items-center space-x-6">
//                                             <SEOScoreChart score={result.seo_score} />
//                                             <div>
//                                                 <p className="text-md font-semibold mb-2 text-homeblack">Overall Score</p>
//                                                 <p className="text-md text-homegrey">
//                                                     This score represents the overall SEO health of your page.
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     ), 'col-span-full')}
//                                     {renderCard('Title', (
//                                         <div className="space-y-2">
//                                             <p className="text-md">{result.title.content || 'Not found'}</p>
//                                             <p className={`text-md ${result.title.optimal_length ? 'text-green-500' : 'text-red-500'}`}>
//                                                 {result.title.optimal_length ? 'Optimal length' : 'Not optimal length'}
//                                             </p>
//                                             <p className="text-md">Length: {result.title.length}</p>
//                                             <p className="text-md">Pixel Width: {result.title.pixel_width}</p>
//                                         </div>
//                                     ))}
//                                     {renderCard('Meta Description', (
//                                         <div className="space-y-2">
//                                             <p className="text-md">{result.meta_description.content || 'Not found'}</p>
//                                             <p className={`text-md ${result.meta_description.optimal_length ? 'text-green-500' : 'text-red-500'}`}>
//                                                 {result.meta_description.optimal_length ? 'Optimal length' : 'Not optimal length'}
//                                             </p>
//                                             <p className="text-md">Length: {result.meta_description.length}</p>
//                                             <p className="text-md">Pixel Width: {result.meta_description.pixel_width}</p>
//                                         </div>
//                                     ))}
//                                     {renderCard('Word Count', (
//                                         <p className="text-3xl font-bold text-homegrey">{result.word_count} words</p>
//                                     ))}
//                                     {renderCard('Schema', (
//                                         <p className="text-md">{result.schema_message}</p>
//                                     ))}
//                                     {renderCard('Keyword Consistency', (
//                                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                                             {Object.entries(result.keyword_consistency).map(([keyword, data]: any) => (
//                                                 <div key={keyword} className="bg-gray-100 hover:scale-100 hover:bg-lightpink transition-all ease-in-out scale-95 p-4 rounded-lg">
//                                                     <p className="font-semibold text-md mb-2 text-homeblack">{keyword}</p>
//                                                     <p className="text-md">Frequency: {data.page_frequency}</p>
//                                                     <p className="text-md">In title: {data.title ? '✓' : '✗'}</p>
//                                                     <p className="text-md">In meta: {data.meta_description_tag ? '✓' : '✗'}</p>
//                                                     <p className="text-md">In headings: {data.headings_tags ? '✓' : '✗'}</p>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     ), 'col-span-full')}
//                                     {renderCard('Performance', (
//                                         <div className="space-y-2">
//                                             <p className="text-md">Images without alt: {result.performance.images_without_alt}</p>
//                                             <p className="text-md">H1 tag present: {result.performance.h1_tag ? 'Yes' : 'No'}</p>
//                                             <p className="text-md">Header Tags Frequency:</p>
//                                             <ul className="list-disc pl-5">
//                                                 {Object.entries(result.performance.header_tags_frequency).map(([tag, count]: any) => (
//                                                     <li key={tag}>
//                                                         {tag.toUpperCase()}: {count}
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     ))}
//                                     {renderCard('Security', (
//                                         <div className="space-y-2">
//                                             <p className="text-md">SSL Enabled: {result.security.ssl_enabled ? 'Yes' : 'No'}</p>
//                                             <p className="text-md">HTTPS Redirect: {result.security.https_redirect ? 'Yes' : 'No'}</p>
//                                             <p className="text-md">{result.security.ssl_message}</p>
//                                             <p className="text-md">{result.security.https_redirect_message}</p>
//                                         </div>
//                                     ))}
//                                     {renderCard('Indexing', (
//                                         <div className="space-y-2">
//                                             <p className="text-md">Canonical Tag: {result.indexing.canonical_tag_message}</p>
//                                             <p className="text-md">Noindex Tag: {result.indexing.noindex_tag_message}</p>
//                                             <p className="text-md">Robots.txt: {result.indexing.robots_txt_message}</p>
//                                             <p className="text-md">XML Sitemap: {result.indexing.xml_sitemap_message}</p>
//                                             <p className="text-md">Favicon: {result.indexing.favicon_message}</p>
//                                             <p className="text-md">iFrames: {result.indexing.iframes_message}</p>
//                                             <p className="text-md">Email Privacy: {result.indexing.email_privacy_message}</p>
//                                         </div>
//                                     ))}
//                                     {renderCard('Accessibility', (
//                                         <div className="space-y-2">
//                                             <p className="text-md">{result.analyze_accessibility.friendly_links_message}</p>
//                                             <p className="text-md">{result.analyze_accessibility.legible_font_sizes_message}</p>
//                                         </div>
//                                     ))}
//                                     {renderCard('Bigram Consistency', (
//                                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                                             {result.bigram_consistency.map((item: any, index: number) => (
//                                                 <div key={index} className="bg-gray-100 hover:scale-100 hover:bg-lightpink transition-all ease-in-out scale-95 p-4 rounded-lg">
//                                                     <p className="font-semibold text-md mb-2 text-homeblack">{item.keyword}</p>
//                                                     <p className="text-md">Frequency: {item.page_frequency}</p>
//                                                     <p className="text-md">In title: {item.title ? '✓' : '✗'}</p>
//                                                     <p className="text-md">In meta: {item.meta_description_tag ? '✓' : '✗'}</p>
//                                                     <p className="text-md">In headings: {item.headings_tags ? '✓' : '✗'}</p>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     ), 'col-span-full')}
//                                     {renderCard('Analytics and Flash', (
//                                         <div className="space-y-2">
//                                             <p className="text-md">Analytics: {result.analytics_flash.analytics}</p>
//                                             <p className="text-md">{result.analytics_flash.flash_content}</p>
//                                         </div>
//                                     ))}
//                                     {renderCard('Social Media', (
//                                         <div className="space-y-2">
//                                             {result.social_media.map((platform: any) => (
//                                                 <p key={platform.platform} className="text-md">
//                                                     {platform.platform}: {platform.found ? 'Found' : 'Not Found'}
//                                                 </p>
//                                             ))}
//                                         </div>
//                                     ))}
//                                 </div>
//                             </motion.div>
//                         )}
//                     </AnimatePresence>
//                 </div>
//             </div>
//             {/* <div className='bg-white flex justify-between gap-3 xl:w-[77%] mx-auto px-4 w-full my-10'>

//                 <div className='w-full rounded-xl border-slate-100 border h-full py-8 px-6 shadow-lg'>
//                     <div>
//                         <div className='border-b-2 border-slate-200'>
//                             <p className='text-[24px] font-medium text-homeblack mb-3'>About Website Seo Analyzer</p>
//                         </div>
//                         <div className='my-8 px-4'>
//                             <StyledWrapper>
//                                 <div dangerouslySetInnerHTML={{ __html: tools_body?.body || 'body is null' }} />0
//                             </StyledWrapper>
//                         </div>
//                     </div>
//                 </div>
//                 <div className='w-[394px] hidden md:block border-slate-100 border py-8 px-4 rounded-md shadow-lg'>

//                     <div className='border-b mb-5 border-slate-200'>
//                         <p className='text-[24px] font-medium text-homeblack mb-3 leading-[28px]'>Double Your Organic Traffic With Our SEO Services</p>
//                     </div>
//                     <HubspotForm portalId="20095080" formId={"2aeda8d3-d0a1-4624-87f7-39fea7a4d68d"} region={'na1'} />
//                     <div className='border-b border-slate-200 mt-5 mb-3'>
//                         <p className='text-[24px] font-medium text-homeblack mb-3'>Trendy SEO Tools</p>
//                     </div>
//                     <div className='px-4'>
//                         <ul className='flex flex-col gap-4'>
//                             <Link href={'/tool/backlink-checker'}><li className='text-textGrey flex gap-2 font-semibold'>Backlink Checker <HiArrowTopRightOnSquare className='text-[24px]' /></li></Link>
//                             <Link href={'/tool/article-rewriter'}><li className='text-textGrey flex gap-2 font-semibold'>Article Rewriter <HiArrowTopRightOnSquare className='text-[24px]' /></li></Link>
//                             <Link href={'/tool/keyword-ranking-checker'}><li className='text-textGrey flex gap-2 font-semibold'>Keyword Ranking Checker <HiArrowTopRightOnSquare className='text-[24px]' /></li></Link>
//                             <Link href={'/tool/word-counter'}><li className='text-textGrey flex gap-2 font-semibold'>Word Counter <HiArrowTopRightOnSquare className='text-[24px]' /></li></Link>
//                             <Link href={'/tool/domain-authority-checker'}><li className='text-textGrey flex gap-2 font-semibold'>Domain Authority Checker <HiArrowTopRightOnSquare className='text-[24px]' /></li></Link>
//                             <Link href={'/tool/xml-sitemap-generator'}><li className='text-textGrey flex gap-2 font-semibold'>XML Sitemap Generator <HiArrowTopRightOnSquare className='text-[24px]' /></li></Link>
//                             <Link href={'/tool/google-cache-checker'}><li className='text-textGrey flex gap-2 font-semibold'>Google Cache Checker <HiArrowTopRightOnSquare className='text-[24px]' /></li></Link>
//                             <Link href={'/tool/mozrank-checker'}><li className='text-textGrey flex gap-2 font-semibold'>Mozrank Checker <HiArrowTopRightOnSquare className='text-[24px]' /></li></Link>
//                         </ul>
//                     </div>
//                 </div>
//             </div> */}

//             {/* <Footer /> */}
//         </>
//     )
// }

// export default Audit









import DownNavbar from "../CommonComponent/DownNavbar"
import HubspotForm from "@/components/OtherComponent/HubspotForm"
import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { StyledWrapper } from "@/components/Styled"
import { HiArrowTopRightOnSquare } from "react-icons/hi2"
import axios from "axios"
import { motion, AnimatePresence } from "framer-motion"
import toast from "react-hot-toast"
import { usePathname, useSearchParams } from "next/navigation"
import { BASE_URL } from "@/util/api"
import Popup from "@/components/CommonComponent/Popup"
import { GoArrowUpRight } from "react-icons/go"

const WebsiteSEOAnalyzer = () => {
  const [tools_body, settools_body] = useState<any>()
  const [url, setUrl] = useState("")
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const segments = pathname!.replace(/\/$/, "").split("/")
  const lastSegment = segments.pop()
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [showPopup, setShowPopup] = useState(false)

  const submitAnalysis = useCallback(async (targetUrl: string) => {
    if (!targetUrl) {
      toast.error("Please enter a URL to analyze")
      return
    }

    setIsAnalyzing(true)
    try {
      const response = await axios.post("https://dashboard.wranker.com/api/seo-check/", {
        url: targetUrl,
      })
      setResult(response?.data)
    } catch (error: any) {
      toast.error(error.response?.data?.error || "An error occurred while analyzing the URL")
    }
    setIsAnalyzing(false)
  }, [])

  const handleSubmit = (urlToAnalyze?: string) => {
    const targetUrl = urlToAnalyze || url
    if (!targetUrl) {
      toast.error("Please enter a URL to analyze")
      return
    }

    void submitAnalysis(targetUrl)
  }

  const fetchTools = useCallback(async () => {
    try {
      const response = await axios.get(`${BASE_URL}tools/${lastSegment}`)
      settools_body(response.data)
    } catch (error: any) {
      console.log("tool body error", error.message)
    }
  }, [lastSegment])

  // Get URL from query parameters if available
  useEffect(() => {
    const urlParam = searchParams?.get("url")
    if (urlParam) {
      setUrl(decodeURIComponent(urlParam))
      // Auto-analyze if URL is provided
      void submitAnalysis(decodeURIComponent(urlParam))
    }
  }, [searchParams, submitAnalysis])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 30000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    fetchTools()
  }, [fetchTools])

  const handleUrlChange = (e: any) => {
    setUrl(e.target.value)
  }

  const handleClear = () => {
    setUrl("")
    setResult(null)
  }

  const getScoreColor = (score: any) => {
    if (score >= 80) return "#1090D0"
    if (score >= 60) return "#eab308"
    return "#ef4444"
  }

  const renderCard = (title: any, content: any, className = "") => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl p-8 shadow-lg border border-gray-100 ${className}`}
    >
      <h3 className="text-xl font-bold mb-4 text-homeblack">{title}</h3>
      <div className="text-homegrey">{content}</div>
    </motion.div>
  )

  const SEOScoreChart = ({ score }: any) => {
    const color = getScoreColor(score)
    const circumference = 2 * Math.PI * 45
    const strokeDasharray = `${(score / 100) * circumference} ${circumference}`
    return (
      <div className="relative w-40 h-40">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            className="text-gray-200"
            strokeWidth="10"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
          />
          <circle
            className="text-primary"
            strokeWidth="10"
            strokeLinecap="round"
            stroke={color}
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
            style={{
              strokeDasharray,
              strokeDashoffset: 0,
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold" style={{ color }}>
            {score}
          </span>
        </div>
      </div>
    )
  }

  return (
    <>
      {showPopup && (
        <motion.div
          className="fixed md:bottom-10 bottom-4 border border-slate-300 right-4 md:right-10 p-2 z-50 text-white bg-white rounded-2xl shadow-lg"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <Popup />
          <div className="flex ml-2 items-center gap-4 mt-6">
            <Link href="https://wranker.com/" target="_blank">
              <span className="inline-block redirect-to-app_w3era-tools-popup">Explore Tools Now</span>
            </Link>
            <button
              className="text-blue font-bold underline"
              onClick={() => {
                setShowPopup(false)
              }}
            >
              Skip for now
            </button>
          </div>
        </motion.div>
      )}

      <DownNavbar />
      <div className="">
        <div className="w-full">
          <div className='w-full bg-no-repeat bg-center min-h-[40vh] bg-[url("/images/tool-bg.png")] py-9 flex flex-col justify-center items-center'>
            <h1 className="text-[32px] lg:text-[44px] font-bold text-white">Website SEO Analyzer</h1>
          </div>
        </div>

        <div className="mt-4 w-full px-4 xl:px-0 xl:w-[95%] 2xl:w-[75%] mx-auto">
          <div className="rounded-xl p-7 shadow-xl border-slate-100 border bg-white">
            <div className="bg-grey px-4 py-2 rounded-lg w-full flex items-center gap-3">
              <div className="w-[93px] h-[93px] bg-white rounded-full flex justify-center items-center">
                <Image src={"/images/website-seo-analyzer.svg"} height={53} width={53} alt={"SEO Analyzer Icon"} />
              </div>
              <div>
                <p className="text-homeblack font-semibold text-[18px] md:text-[20px]">Website SEO Analyzer</p>
              </div>
            </div>

            <div className="rounded-lg w-full border-grey border-2 flex justify-between items-center p-3 px-4 sm:px-6 mt-4 bg-white min-w-0">
              <input
                type="text"
                className="text-textGrey w-full min-w-0 flex-1 border-none outline-hidden text-[16px] sm:text-[18px]"
                placeholder="Enter URL"
                value={url}
                onChange={handleUrlChange}
              />
            </div>

            <div className="flex justify-start items-center gap-2 mt-4">
              <div className="w-fit" onClick={() => handleSubmit()}>
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className={`text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300`}
                >
                  <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                    <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pink" />
                  </span>
                  <span className="tool-analyzed">{isAnalyzing ? "Analyzing..." : "Analyze"}</span>
                </button>
              </div>
              <button
                onClick={handleClear}
                className="h-fit px-7 py-2 rounded-md bg-grey text-homeblack font-medium hover:bg-pink hover:text-white duration-200 -mt-4"
              >
                Clear
              </button>
            </div>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mt-10 rounded-xl space-y-8"
              >
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold mb-6 text-gray-800">SEO Analysis Results</h2>
                  <div className="mt-4 w-fit">
                    <button
                      type="submit"
                      className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
                    >
                      <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                        <GoArrowUpRight className="-rotate-45 group-hover:text-white text-[28px] text-pink" />
                      </span>
                      <span className="tool-analyzed">
                        <Link href="https://wranker.com/seo-tools/website-seo-analyzer/" target="_blank" rel="noopener noreferrer">Sign Up For Detailed Analysis</Link>
                      </span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {renderCard(
                    "SEO Score",
                    <div className="flex items-center space-x-6">
                      <SEOScoreChart score={result.seo_score} />
                      <div>
                        <p className="text-md font-semibold mb-2 text-homeblack">Overall Score</p>
                        <p className="text-md text-homegrey">
                          This score represents the overall SEO health of your page.
                        </p>
                      </div>
                    </div>,
                    "col-span-full",
                  )}

                  {renderCard(
                    "Title",
                    <div className="space-y-2">
                      <p className="text-md">{result.title.content || "Not found"}</p>
                      <p className={`text-md ${result.title.optimal_length ? "text-green-500" : "text-red-500"}`}>
                        {result.title.optimal_length ? "Optimal length" : "Not optimal length"}
                      </p>
                      <p className="text-md">Length: {result.title.length}</p>
                      <p className="text-md">Pixel Width: {result.title.pixel_width}</p>
                    </div>,
                  )}

                  {renderCard(
                    "Meta Description",
                    <div className="space-y-2">
                      <p className="text-md">{result.meta_description.content || "Not found"}</p>
                      <p
                        className={`text-md ${result.meta_description.optimal_length ? "text-green-500" : "text-red-500"}`}
                      >
                        {result.meta_description.optimal_length ? "Optimal length" : "Not optimal length"}
                      </p>
                      <p className="text-md">Length: {result.meta_description.length}</p>
                      <p className="text-md">Pixel Width: {result.meta_description.pixel_width}</p>
                    </div>,
                  )}

                  {renderCard(
                    "Word Count",
                    <p className="text-3xl font-bold text-homegrey">{result.word_count} words</p>,
                  )}

                  {renderCard("Schema", <p className="text-md">{result.schema_message}</p>)}

                  {renderCard(
                    "Keyword Consistency",
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {Object.entries(result.keyword_consistency).map(([keyword, data]: any) => (
                        <div
                          key={keyword}
                          className="bg-gray-100 hover:scale-100 hover:bg-lightpink transition-all ease-in-out scale-95 p-4 rounded-lg"
                        >
                          <p className="font-semibold text-md mb-2 text-homeblack">{keyword}</p>
                          <p className="text-md">Frequency: {data.page_frequency}</p>
                          <p className="text-md">In title: {data.title ? "✓" : "✗"}</p>
                          <p className="text-md">In meta: {data.meta_description_tag ? "✓" : "✗"}</p>
                          <p className="text-md">In headings: {data.headings_tags ? "✓" : "✗"}</p>
                        </div>
                      ))}
                    </div>,
                    "col-span-full",
                  )}

                  {renderCard(
                    "Performance",
                    <div className="space-y-2">
                      <p className="text-md">Images without alt: {result.performance.images_without_alt}</p>
                      <p className="text-md">H1 tag present: {result.performance.h1_tag ? "Yes" : "No"}</p>
                      <p className="text-md">Header Tags Frequency:</p>
                      <ul className="list-disc pl-5">
                        {Object.entries(result.performance.header_tags_frequency).map(([tag, count]: any) => (
                          <li key={tag}>
                            {tag.toUpperCase()}: {count}
                          </li>
                        ))}
                      </ul>
                    </div>,
                  )}

                  {renderCard(
                    "Security",
                    <div className="space-y-2">
                      <p className="text-md">SSL Enabled: {result.security.ssl_enabled ? "Yes" : "No"}</p>
                      <p className="text-md">HTTPS Redirect: {result.security.https_redirect ? "Yes" : "No"}</p>
                      <p className="text-md">{result.security.ssl_message}</p>
                      <p className="text-md">{result.security.https_redirect_message}</p>
                    </div>,
                  )}

                  {renderCard(
                    "Indexing",
                    <div className="space-y-2">
                      <p className="text-md">Canonical Tag: {result.indexing.canonical_tag_message}</p>
                      <p className="text-md">Noindex Tag: {result.indexing.noindex_tag_message}</p>
                      <p className="text-md">Robots.txt: {result.indexing.robots_txt_message}</p>
                      <p className="text-md">XML Sitemap: {result.indexing.xml_sitemap_message}</p>
                      <p className="text-md">Favicon: {result.indexing.favicon_message}</p>
                      <p className="text-md">iFrames: {result.indexing.iframes_message}</p>
                      <p className="text-md">Email Privacy: {result.indexing.email_privacy_message}</p>
                    </div>,
                  )}

                  {renderCard(
                    "Accessibility",
                    <div className="space-y-2">
                      <p className="text-md">{result.analyze_accessibility.friendly_links_message}</p>
                      <p className="text-md">{result.analyze_accessibility.legible_font_sizes_message}</p>
                    </div>,
                  )}

                  {renderCard(
                    "Bigram Consistency",
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {result.bigram_consistency.map((item: any, index: number) => (
                        <div
                          key={index}
                          className="bg-gray-100 hover:scale-100 hover:bg-lightpink transition-all ease-in-out scale-95 p-4 rounded-lg"
                        >
                          <p className="font-semibold text-md mb-2 text-homeblack">{item.keyword}</p>
                          <p className="text-md">Frequency: {item.page_frequency}</p>
                          <p className="text-md">In title: {item.title ? "✓" : "✗"}</p>
                          <p className="text-md">In meta: {item.meta_description_tag ? "✓" : "✗"}</p>
                          <p className="text-md">In headings: {item.headings_tags ? "✓" : "✗"}</p>
                        </div>
                      ))}
                    </div>,
                    "col-span-full",
                  )}

                  {renderCard(
                    "Analytics and Flash",
                    <div className="space-y-2">
                      <p className="text-md">Analytics: {result.analytics_flash.analytics}</p>
                      <p className="text-md">{result.analytics_flash.flash_content}</p>
                    </div>,
                  )}

                  {renderCard(
                    "Social Media",
                    <div className="space-y-2">
                      {result.social_media.map((platform: any) => (
                        <p key={platform.platform} className="text-md">
                          {platform.platform}: {platform.found ? "Found" : "Not Found"}
                        </p>
                      ))}
                    </div>,
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="bg-white flex justify-between gap-3 xl:w-[77%] mx-auto px-4 w-full my-10">
        <div className="w-full rounded-xl border-slate-100 border h-full py-8 px-6 shadow-lg">
          <div>
            <div className="border-b-2 border-slate-200">
              <p className="text-[24px] font-medium text-homeblack mb-3">About Website SEO Analyzer</p>
            </div>
            <div className="my-8 px-4">
              <StyledWrapper>
                <div dangerouslySetInnerHTML={{ __html: tools_body?.body || "Loading content..." }} />
              </StyledWrapper>
            </div>
          </div>
        </div>

        {/* <div className="w-[394px] hidden md:block border-slate-100 border py-8 px-4 rounded-md shadow-lg">
          <div className="border-b mb-5 border-slate-200">
            <p className="text-[24px] font-medium text-homeblack mb-3 leading-[28px]">
              Double Your Organic Traffic With Our SEO Services
            </p>
          </div>
          <HubspotForm portalId="20095080" formId={"2aeda8d3-d0a1-4624-87f7-39fea7a4d68d"} region={"na1"} />

          <div className="border-b border-slate-200 mt-5 mb-3">
            <p className="text-[24px] font-medium text-homeblack mb-3">Trendy SEO Tools</p>
          </div>
          <div className="px-4">
            <ul className="flex flex-col gap-4">
              <Link href={"/seo-tools/backlink-checker"}>
                <li className="text-textGrey flex gap-2 font-semibold">
                  Backlink Checker <HiArrowTopRightOnSquare className="text-[24px]" />
                </li>
              </Link>
              <Link href={"/seo-tools/keyword-ranking-checker"}>
                <li className="text-textGrey flex gap-2 font-semibold">
                  Keyword Ranking Checker <HiArrowTopRightOnSquare className="text-[24px]" />
                </li>
              </Link>
              <Link href={"/seo-tools/keyword-density-checker"}>
                <li className="text-textGrey flex gap-2 font-semibold">
                  Keyword Density Checker <HiArrowTopRightOnSquare className="text-[24px]" />
                </li>
              </Link>
              <Link href={"/seo-tools/link-analyzer"}>
                <li className="text-textGrey flex gap-2 font-semibold">
                  Link Analyzer <HiArrowTopRightOnSquare className="text-[24px]" />
                </li>
              </Link>
              <Link href={"/seo-tools/www-redirect-checker"}>
                <li className="text-textGrey flex gap-2 font-semibold">
                  WWW Redirect Checker <HiArrowTopRightOnSquare className="text-[24px]" />
                </li>
              </Link>
              <Link href={"/seo-tools/readability-checker"}>
                <li className="text-textGrey flex gap-2 font-semibold">
                  Readability Checker <HiArrowTopRightOnSquare className="text-[24px]" />
                </li>
              </Link>
            </ul>
          </div>
        </div> */}
      </div>
    </>
  )
}

export default WebsiteSEOAnalyzer
