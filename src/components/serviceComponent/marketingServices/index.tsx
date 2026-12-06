import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { StyledWrapper } from '@/components/Styled'
import { div } from 'framer-motion/client'
import { GoArrowUpRight } from 'react-icons/go'
import { htmlContent } from '@/util/html'
const index = ({ props }: any) => {
    const ctaClasses =
        'text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300'

    return (
        <div className='w-full bg-lightblue py-10 text-white  lg:py-10'>
            <div className='xl:w-[95%]  2xl:w-[80%] px-4 mx-auto flex flex-col gap-10'>
                <h2 className='  text-center font-bold text-homeblack leading-[45px]'>{props?.title}</h2>
                <p className=' text-[16px] lg:text-[18px] px-3 lg:px-16 text-center  text-homegrey ' dangerouslySetInnerHTML={htmlContent(props?.description)} />
                <div className='flex justify-center lg:justify-start gap-5 flex-wrap'>
                    {
                        props?.card.map((elem: any, i: number) => (
                            <div key={i} className='rounded-xl p-8 w-[90%] sm:w-[45%] lg:w-[31%]  flex flex-col gap-2 justify-between bg-white hover:shadow-xl'>
                                {
                                    (elem.title && elem.description) ?
                                        <div>
                                            {
                                                elem.icon && (props?.is_icon == true) &&
                                                <div className='p-4 size-[72px] flex justify-center items-center rounded-lg bg-lightblue'>
                                                    <Image
                                                        src={elem.icon || ''}
                                                        alt={elem.icon_alt}
                                                        height={48}
                                                        width={36}
                                                        className={''}
                                                    />
                                                </div>
                                            }
                                            {elem?.icon && (props?.is_icon == false) &&
                                                <div className=' flex justify-center items-center rounded-lg '>
                                                    <Image
                                                        src={elem?.icon || ''}
                                                        alt={elem.icon_alt}
                                                        height={350}
                                                        width={360}
                                                        className={'w-full rounded-md'}
                                                    />
                                                </div>}
                                            {
                                                elem?.title_link ? (
                                                    <div className='py-2 px-6 w-fit my-4 rounded-md hover:bg-blue  hover:text-white text-homeblack duration-200 border-blue border-[1.5px]'>
                                                        <a
                                                            href={elem?.title_link}
                                                            style={{ fontWeight: 'bold' }} // Add !important to style if necessary
                                                            >
                                                            {React.createElement(
                                                                elem?.title_tags || 'p',  // Fallback to <p> if title_tags is not available
                                                                { className: "text-[18px]   cursor-pointer lg:text-[22px] font-medium leading-[31px] important" },
                                                                elem?.title
                                                            )}
                                                        </a>
                                                    </div>) : (
                                                    React.createElement(
                                                        elem?.title_tags || 'p', // Fallback to <p> if title_tags is not available
                                                        { className: "text-[18px] lg:text-[22px] font-medium text-homeblack leading-[31px]" },
                                                        elem?.title))}
                                            <p className='text-[20px]  text-homeblack mt-2 leading-[31px]'>{elem?.subtitle}</p>
                                            <StyledWrapper>
                                                <div className='text-[16px]  text-homegrey mt-2 ' dangerouslySetInnerHTML={htmlContent(elem?.description)} />
                                            </StyledWrapper>
                                        </div> :
                                        <div className='flex flex-col gap-3 justify-center items-center'>
                                            {
                                                elem.icon &&
                                                <Image
                                                    src={elem.icon || ''}
                                                    alt={''}
                                                    height={150}
                                                    width={150}
                                                    className={''}
                                                />
                                            }
                                            <p className='text-[18px] lg:text-[22px] mt-3 font-medium text-homeblack leading-[31px]'>{elem?.title}</p>
                                            <p className='text-[20px]  text-homeblack leading-[31px]'>{elem?.subtitle}</p>
                                            <StyledWrapper>
                                                <div className='text-[16px] text-homegrey leading-[22px] ' dangerouslySetInnerHTML={htmlContent(elem?.description)} />
                                            </StyledWrapper>
                                        </div>}
                                <div>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className='flex justify-center'>
                    <Link href={'/get-a-free-quote'} target="_blank" rel="noopener noreferrer" className={ctaClasses}>
                        <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                            <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                        </span>
                        <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                            Get a Quote Now!
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    )
}
export default index
