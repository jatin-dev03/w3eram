import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { GoArrowUpRight } from 'react-icons/go'
const Index = ({props}:any) => {
  const ctaClasses =
    'text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300'

  return (
    <div className='bg-white w-full py-10 lg:py-16'>
             <div className='xl:w-[95%]  2xl:w-[75%] px-6 mx-auto'>
                <div  className=' md:w-[75%] lg:w-[50%] leading-[45px] mx-auto text-center'>
                    <h2 className=' text-[24px]  leading-tight lg:leading-[] lg:text-[38px] font-bold '>
                    {props?.title}</h2>
                </div>
                <div className='mt-12 flex flex-wrap justify-center gap-4'>
               {
               props?.card?.map((elem:any, i:number)=>(

                           <div key={i} className='sm:w-[47%] lg:w-[32%] bg-lightblue min-h-[583px] rounded-xl p-3'>
                            <div className='min-w-full bg-white h-[244px] flex justify-center items-center rounded-xl'>
                            <Image src={elem?.image} alt={elem?.image_alt} height={167} width={249} className='rounded-lg' />
                            </div>
                             <div className='p-3 flex text-center flex-col '>
                                <p className='text-homeblack text-[26px] font-semibold'>{elem?.title}</p>
                                <p className='text-homegrey  text-[18px] mt-4'>
                        {
                          elem?.description
                        }
                                    </p>
                             </div>
                           </div>
                ))
               }
                </div>
                <div className='flex justify-center mt-12'>
                  <Link href='/get-a-free-quote' target="_blank" rel="noopener noreferrer" className={ctaClasses}>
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

export default Index
