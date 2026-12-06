import React from 'react'
import Link from 'next/link'
import { GoArrowUpRight } from 'react-icons/go'
import { htmlContent } from '@/util/html'
import { normalizeUrl, isExternalUrl } from '@/util/url'

const LeadBanner = ({ props }: any) => {
    const ctaClasses =
        'text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300'

    const url1 = normalizeUrl(props?.link_url1);
    const url2 = normalizeUrl(props?.link_url2);

    return (
        <div>
            <div className='w-full bg-linear-to-b/srgb px-4 from-blue to-middleblue py-10 text-white  lg:py-10'>
                <div className=' md:w-[75%] mx-auto xl:w-[50%]'>
                    <h2 className=' text-[20px] sm:text-[20px] md:text-[28px] font-bold text-center lg:leading-[46px] 2xl:text-[38px]'>
                        {props.title}
                    </h2>
                    <div className='text-white text-center mt-4' dangerouslySetInnerHTML={htmlContent(props?.description)} />
                    {props?.trustLine && (
        <p className="lead-banner__trust-line mt-2 text-[20px] text-center">
          {props.trustLine}
        </p>
      )}
                    <div className='flex flex-wrap mt-8 justify-center gap-4'>
                        {
                            url1 && props?.link_text1 &&
                            (isExternalUrl(url1) ? (
                                <a href={url1} target={url1.startsWith("tel:") ? undefined : "_blank"} rel="noopener noreferrer" className={ctaClasses}>
                                    <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                                        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                                    </span>
                                    <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                                        {props.link_text1}
                                    </span>
                                </a>
                            ) : (
                                <Link
                                    href={url1}
                                    target={url1.startsWith("tel:") ? undefined : "_blank"}
                                    rel="noopener noreferrer"
                                    className={ctaClasses}
                                >
                                    <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                                        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                                    </span>
                                    <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                                        {props.link_text1}
                                    </span>
                                </Link>
                            ))
                        }
                        {
                            url2 && props?.link_text2 &&
                            (isExternalUrl(url2) ? (
                                <a href={url2} target={url2.startsWith("tel:") ? undefined : "_blank"} rel="noopener noreferrer" className={ctaClasses}>
                                    <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                                        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                                    </span>
                                    <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                                        {props.link_text2}
                                    </span>
                                </a>
                            ) : (
                                <Link
                                    href={url2}
                                    target={url2.startsWith("tel:") ? undefined : "_blank"}
                                    rel="noopener noreferrer"
                                    className={ctaClasses}
                                >
                                    <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                                        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                                    </span>
                                    <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                                        {props.link_text2}
                                    </span>
                                </Link>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LeadBanner
