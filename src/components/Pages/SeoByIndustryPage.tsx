"use client";
import React, { useEffect, useState } from 'react';
import Navbar from "@/components/CommonComponent/navbar";
import Revenue from "@/components/CommonComponent/revenue";
import Data from '@/components/Json/Data.json'

import Quicklinks from '@/components/serviceComponent/quickLinks';
import Choose from '@/components/Home/Choose';
import { FaArrowRightLong } from 'react-icons/fa6';
import Link from 'next/link'; // Updated import

import Button from '@/components/CommonComponent/button'
import styled from 'styled-components'
import CommonBanner from '@/components/CommonComponent/Common-Banner'
import { BASE_URL } from '@/util/api';
import axios from 'axios';
import Image from 'next/image';
import {StyledWrapper} from '@/components/Styled'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import CustomerChoose from "@/components/CommonComponent/CustomerChoose";

import Faq1 from "@/components/Home/faqComp"

const Main = ({data , quicklinks}:any) => {
    const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

// faq_description
// : 
// "<p>By covering topics comprehensively, answering related questions, and using topic clustering with semantic keyword research. This signals authority, improves content context, and boosts visibility in snippets and voice search.</p>"
// faq_publish
// : 
// true
// faq_title
// : 
// "How does semantic search optimization improve rankings?"


let questions:any =[
      {
        faq_description:"Industry-specific SEO is a customized search engine optimization strategy designed for a particular business niche. It focuses on industry trends, customer search intent, competitors, and regulations to improve rankings, traffic, and conversions using targeted keywords, content, and technical SEO tailored to that industry.",
        faq_publish:true,
        faq_title:"What is industry-specific SEO?"
      },
      {
        faq_description:"Businesses need customized SEO strategies because every industry has different audiences, competition levels, and search behaviors. A tailored approach ensures better keyword targeting, relevant content, and higher conversion rates compared to generic SEO, helping businesses attract qualified leads and achieve sustainable growth.",
        faq_publish:true,
        faq_title:"Why do businesses need customized SEO strategies?"
      },
      {
          faq_description:"All industries benefit from SEO, especially healthcare, legal, ecommerce, SaaS, real estate, hospitality, finance, and local service businesses. These industries rely heavily on search visibility to attract customers, generate leads, and compete effectively in both local and global markets.",
        faq_publish:true,
        faq_title:"Which industries benefit most from SEO?"
       
      },
      {
        faq_description:"Industry SEO typically takes 3 to 6 months to show measurable improvements, depending on competition, website authority, and strategy execution. Highly competitive industries may take longer, but consistent optimization, content updates, and link building lead to sustainable long-term growth.",
        faq_publish:true,
        faq_title:"How long does industry SEO take to show results?"
      },
      {
         faq_description:"Yes, W3era provides SEO services for niche industries by creating customized strategies based on specific business goals, audience behavior, and market trends. Whether it’s a specialized local service or a unique ecommerce niche, our approach focuses on improving visibility, traffic, and conversions.",
        faq_publish:true,
        faq_title:"Does W3era provide SEO services for niche industries?"
      }
]










    
    return (
        <div>
            {/* <Header /> */}
            <DownNavbar/>
            <Navbar />
           <CommonBanner title={data?.seo_industry[0].title||''} description={data?.seo_industry[0].description|| ''} 
         image={data?.image}
         image_alt={data?.seo_industry[0]?.image_alt}
        //  btntext={data?.link_text} btnlink={data?.link_url}
          />
            <div className='w-full xl:w-[95%]  2xl:w-[75%] mx-auto px-6 py-8'>
                <div className='w-full my-4 flex flex-wrap gap-4 justify-center'>
                    {data?.seo_industry[0]?.card?.map((elem:any, index:any) => (
                        <div
                        key={elem.id}
                        className="relative rounded-lg w-full sm:w-[45%] lg:w-[31%] h-[319px] flex group justify-center items-center overflow-hidden"
                        onMouseEnter={() => setHoveredCardIndex(index)}
                        onMouseLeave={() => setHoveredCardIndex(null)}
                      >
                        {/* Use the Next.js Image component */}
                        <Image
                          src={elem.image || '/images/casephoto.png'}
                          alt={elem?.image_alt}
                          layout="fill"
                          objectFit="cover"
                          className="rounded-lg"
                        />
                        {hoveredCardIndex === index && (
                          <div
                            className="absolute bg-white/80 rounded-md px-6 py-6 w-[85%] h-[180px]"
                          >
                            <p className="font-medium text-[20px]">{elem.title}</p>
                            <div className="flex justify-between mt-4 gap-5 items-center">
                              <Link href={`/seo-by-industry/${elem.slug}`}>
                                <div className="w-[55px] h-[40px] rounded-md bg-pink text-[20px] text-white flex justify-center items-center font-bold">
                                  <FaArrowRightLong />
                                </div>
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
            </div>
            {/* <ClientSays props={apidata?.clients_say[0]} /> */}
            <div className='w-full bg-blue py-10 text-white  lg:py-16'>
                <div className=' md:w-[75%] mx-auto xl:w-[50%]'>
                    <p className=' text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]'>Get A Top Rank on Google Search Results,
                        Qualified Leads and Increased Sales
                    </p>
                    <div className='flex flex-wrap mt-8 justify-center gap-4'>
                      <Button href={'/get-a-free-quote'} content={'Get a Quote Now!'} />
                      <Button href={'/get-a-free-strategy-review'} content={'Analyse your Website for Free!'} />
                    </div>
                </div>
            </div>
            {
                <div  className='w-full mx-auto xl:w-[95%]  2xl:w-[75%] flex flex-col gap-4 px-6 xl:px-2 py-12'>
                    <StyledWrapper>
                        <div
                            className="text-homegrey text-[18px]"
                        dangerouslySetInnerHTML={{ __html: data?.industry_content[0]?.description ||''}}
                        >
                        </div>
                    </StyledWrapper>
                </div>
            }
            <div className='w-full mx-auto xl:w-[95%]  2xl:w-[75%] flex flex-col gap-4 px-6 xl:px-2 py-12'>
                    <StyledWrapper>
                        <div
                            className="text-homegrey text-[18px]"
                        dangerouslySetInnerHTML={{ __html: data?.industry_content2 [0]?.description ||''}}
                        >
                        </div>
                    </StyledWrapper>
            </div>
      
            <Revenue props={Data.revenue} cards={Data.revenue.cards} />
            <CustomerChoose />
        <Faq1 title={"FAQs on SEO By Industry"}  props={questions}/> 
            {/* <Packages props={apidata?.our_package} /> */}
            {/* <Blogs props={apidata?.blog} /> */}
            { quicklinks&&
                                <Quicklinks props={quicklinks.
                                  link_category } />
                            }    
            {/* <Footer /> */}
        </div>
    );
};

export default Main;
