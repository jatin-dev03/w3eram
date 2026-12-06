// import Link from 'next/link'
// import React from 'react'
// const Quicklinks = ({ props, title }: any) => {
//     return (
//         <div className='bg-grey pb-8'>
//         <div className="w-full  px-6 lg:px-4 mx-auto pt-10 pb-8 lg:pt-20 xl:w-[95%]  2xl:w-[80%]">
//             <div className="md:w-[50%] px-4 mx-auto text-center flex flex-col gap-3">
//                 {
//                 <h2 className=" text-homeblack font-bold ">{title || "Related Case Studies "}</h2>
//                 }
//                 {/* Optionally, you can add a description */}
//                 {/* <p className='text-homegrey text-[18px]'>Find all the essential resources at your fingertips. Explore our services, get in touch, or access important information easily.</p> */}
//             </div>
//             <div className="flex lg:flex-nowrap flex-wrap justify-center lg:justify-between gap-5 mt-12">
//                 {props?.map((category: any, index: number) => (
//                     <div className=" w-[447px] sm:w-[47%] lg:w-[32%] bg-white rounded-lg shadow p-8" key={index}>
//                         {
//                             category?.category !== 'card1' && category?.category !== 'card2' && category?.category != 'card3' &&
                            
//                             <p className="text-homeblack text-[24px] font-semibold mb-6">{category?.category || ''}</p>
//                         }
//                         <div className="flex flex-col">
//                             {category?.card?.map((link: any, linkIndex: number) => (
//                                 <Link key={linkIndex} href={`/${link?.link}` || '#'} className='text-blue text-lg mt-2 hover:text-pink cursor-pointer'>
//                                     {link?.title}
//                                 </Link>
//                             ))}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//                 </div>
//     )
// }
// export default Quicklinks



import Link from 'next/link'
import React from 'react'
import Button from '@/components/CommonComponent/button'
import { normalizeUrl, isExternalUrl } from '@/util/url'

const Quicklinks = ({ props ,title }: any) => {
  return (
    <div className="w-full px-6 mx-auto pt-10 pb-8 lg:pt-20 xl:w-[95%]  2xl:w-[75%]">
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

              <p className="text-homeblack  text-[20px] lg:text-[20px] 2xl:text-[24px] font-semibold mb-6">{category?.category || ''}</p>
            }
            <div className="flex flex-col">
              {category?.card?.map((link: any, linkIndex: number) => {
                const url = normalizeUrl(link?.link);
                if (!url) {
                  return (
                    <div key={linkIndex} className="my-1">
                      <Button content={link?.title} />
                    </div>
                  );
                }
                return isExternalUrl(url) ? (
                  <Button key={linkIndex} href={url} target="_blank" rel="noopener noreferrer" content={link?.title} />
                ) : (
                  <Button key={linkIndex} href={url} content={link?.title} />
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
