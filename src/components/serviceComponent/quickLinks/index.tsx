import Link from 'next/link'
import React from 'react'
import { GoArrowUpRight } from 'react-icons/go'
import { normalizeUrl, isExternalUrl } from '@/util/url'

const Quicklinks = ({ props ,title }: any) => {
  const ctaClasses =
    "text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300";

  return (
    <div className="w-full px-6 mx-auto pt-8 pb-8 lg:pt-10 xl:w-[95%]  2xl:w-[75%]">
      <div className="md:w-[50%] px-4 mx-auto text-center flex flex-col gap-3">
        {
        <h2 className=" text-homeblack font-bold ">{title||"Quick Links "}</h2>
        }
        {/* Optionally, you can add a description */}
        {/* <p className='text-homegrey text-[18px]'>Find all the essential resources at your fingertips. Explore our services, get in touch, or access important information easily.</p> */}
      </div>
      <div className="flex lg:flex-nowrap flex-wrap justify-center lg:justify-between gap-5 mt-12">
        {props?.map((category: any, index: number) => (
          <div className="w-[445px] bg-lightblue rounded-xl p-8" key={index}>
            {
          category?.category !=='card1'&&category?.category !=='card2'&&category?.category !='card3'&&

              <h3 className="text-homeblack  text-[20px] lg:text-[20px] 2xl:text-[24px] font-semibold mb-6">{category?.category || ''}</h3>
            }
            <div className="flex flex-col">
              {category?.card?.map((link: any, linkIndex: number) => {
                const url = normalizeUrl(link?.link);
                const content = (
                  <>
                    <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                      <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                    </span>
                    <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                      {link?.title}
                    </span>
                  </>
                );

                if (!url) {
                  return (
                    <div key={linkIndex} className={ctaClasses}>
                      {content}
                    </div>
                  );
                }

                if (isExternalUrl(url)) {
                  return (
                    <a
                      key={linkIndex}
                      href={url}
                      target={url.startsWith("tel:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className={ctaClasses}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <Link
                    key={linkIndex}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={ctaClasses}
                  >
                    {content}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Quicklinks
