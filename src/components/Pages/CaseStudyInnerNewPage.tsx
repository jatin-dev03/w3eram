'use client'
import { StyledWrapper } from '@/components/Styled'
import TestimonialCard from '@/components/case-studyComponent/caseStudyTestimonial';
import Link from 'next/link'
import CaseStudyQuicklinks from '@/components/case-studyComponent/CaseStudyRelatedLinks'
import Button from '@/components/CommonComponent/button'
import Image from 'next/image'
import Engagement2 from '@/components/serviceComponent/Engagement2';
import CaseStudyContent from '@/components/case-studyComponent/Case-study-Content'
import { CheckCircle } from "lucide-react";
import ClientSays from '@/components/CommonComponent/clientSays'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { BASE_URL } from '@/util/api';
import { usePathname } from 'next/navigation';

export default function CaseStudyPage({ data, slug }: any) {

    // console.log('data is*************', data);
    const data1={
    title:"Boost Your E-commerce Sales with W3era’s Digital Marketing Expertise",
    Description:"Want to scale your online store’s revenue? W3era specializes in Google Ads, Meta Ads, and SEO optimization to drive sales for eCommerce brands.",
    subtitle:"Contact us today to maximize your ROI!",
    text1:"",
    link1:"",
    text2:'Get Your Business Growth Strategy With W3era',
    link2:'/get-a-free-quote'
    }
    const [quicklinks, setquicklinks] = useState<any>()
    const fetchQuicklinks = async () => {
        try {
            const response = await axios.get(`${BASE_URL}quick-link/slug/?slug=case/studies/${slug}/`);
            console
            setquicklinks(response?.data);
        } catch (error: any) {
            // console.log('quicklinks error', error);
        }
    };
    useEffect(() => {
        fetchQuicklinks();
    }, []);
     return (
        <div>
            <div>
                <div className='bg-lightblue bg-[url("/images/priya/banner1-bg.svg")] flex justify-center  w-full  h-fit py-4   bg-center bg-no-repeat'>
                    <div className='mx-auto xl:w-[95%]  2xl:w-[80%] px-6 xl:px-4 flex justify-center '>
                        <div className='flex justify-between items-center py-4 md:py-10 gap-7'>
                            <div className={`lg:w-1/2 flex flex-col  gap-6`}>
                                <h1 className=' leading-none  text-white xl:leading-[55px] font-bold '>{data?.title}</h1>
                                <div className="text-white! justify-content" dangerouslySetInnerHTML={{ __html: data?.description }} >
                                </div>
                                <div className='flex flex-wrap justify-center md:justify-start sm:gap-5'>
                                    <Button href={'/get-a-free-quote'} content={'Get a Free Quote'}></Button>
                                </div>
                            </div>
                            {data?.banner_item.length > 0 && <div className='hidden lg:block'>
                                <div className=" bg-[#DDF4FF] p-6 rounded-xl shadow-lg w-full max-w-sm">
                                    <div className="space-y-4">
                                        {data?.banner_item?.map((stat: any, index: number) => (
                                            <div key={index} className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
                                                <CheckCircle className="text-green-500 w-8 h-8" />
                                                <div>
                                                    {/* <div className="text-blue text-[32px] font-bold">{stat.percentage}</div> */}
                                                    <div className="text-homegrey" dangerouslySetInnerHTML={{ __html: stat.items }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>}
                        </div>
                    </div>
                </div>
            </div >
            {data?.about_section && (
                <div className='bg-grey'>
                    <div className="w-full mx-auto xl:w-[95%]  2xl:w-[80%] flex flex-col gap-4 px-6 xl:px-4 py-12">
                        <StyledWrapper>
                            <div
                                className="text-homegrey text-[18px]"
                                dangerouslySetInnerHTML={{ __html: data?.about_section }}
                            />
                        </StyledWrapper>
                    </div>
                </div>
            )}

            {data?.service_used.length > 0 &&
                <TestimonialCard services={data?.service_used} company_client={data?.company_client} client_testimonial={data?.client_testimonial} client_testimonial_title={data?.client_testimonial_title} service_used_title ={data?.service_used_title} />
            }
            {(data?.leftcontent || data?.rightcontent) && <div className='bg-grey'>
                <div className="w-full mx-auto xl:w-[95%]  2xl:w-[80%] flex flex-col gap-4 px-6 xl:px-4 py-12">
                    {/* <div className='flex justify-between flex-wrap lg:flex-nowrap  gap-4 lg:gap-8'> */}
                    <div className=''>
                        <div>
                            {data?.leftcontent && (
                                <div className='md:flex justify-between items-center gap-3'>
                                    <Image src={'/case-study/chalanges.webp'} alt='w3era solution' height={152} width={242}   className="block md:hidden mb-4"></Image>
                                    <StyledWrapper>
                                        <div
                                            className="text-homegrey mt-8 text-[18px]"
                                            dangerouslySetInnerHTML={{ __html: data?.leftcontent }}
                                        />
                                    </StyledWrapper>
                                     <Image src={'/case-study/chalanges.webp'} alt='w3era solution' height={152} width={242}  className="hidden md:block"></Image>
                                </div>
                            )}
                        </div>
                        <div>
                            {data?.rightcontent && (
                                <div className='md:flex justify-between items-center gap-3'>
                                    <Image src={'/case-study/solution.webp'} alt='w3era solution' height={152} width={242}></Image>
                                    <StyledWrapper>
                                        <div
                                            className="text-homegrey mt-8 text-[18px]"
                                            dangerouslySetInnerHTML={{ __html: data?.rightcontent }}
                                        />
                                    </StyledWrapper>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>}
            {
                data?.results.length > 0 &&
                <CaseStudyContent props={data?.results} result_title={data?.result_title} />
            }
            {data?.body && (
                <div className='border-t-2 border-lightblue'>
                    <div className="w-full mx-auto xl:w-[95%]  2xl:w-[80%] flex flex-col gap-4 px-6 xl:px-4 py-12">
                        <StyledWrapper>
                            <div
                                className="text-homegrey text-[18px]"
                                dangerouslySetInnerHTML={{ __html: data?.body }}
                            />
                        </StyledWrapper>
                    </div>
                </div>
            )}
            {
                data?.testimonial &&
                <ClientSays props={data?.testimonial} testimonial_title={data?.testimonial_title}  />
            }
            <Engagement2 props={data} />
            {
                quicklinks &&
                <CaseStudyQuicklinks props={quicklinks?.link_category} />
            }
        </div>
    );
}

