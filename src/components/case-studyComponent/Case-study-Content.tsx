
import { div } from "framer-motion/client";
import { CheckCircle } from "lucide-react";
import Image from 'next/image'
const results = [
  {
    percentage: "400%",
    description: "Increase in eCommerce sales & revenue from paid campaigns.",
  },
  {
    percentage: "50%",
    description: "Reduction in Google Ads CPC, leading to higher profitability.",
  },
];

export default function ResultsAchieved({ props,result_title }: any) {
  return (
    <div className="w-full lg:w-[95%] py-10 xl:py-16 px-6 xl:px-4 2xl:w-[80%] mx-auto">
      <h2 className="text-homeblack mb-4">{result_title}</h2>
      <div className="flex w-full   flex-wrap justify-between">

     
      {props?.map((result: any, index: number) => (
        // <div>
        //   {
          <div className={`flex mt-10 flex-col bg-white ${result?.image?"w-full":" w-full md:w-[47%]"} md:flex-row gap-8  px-6`}  key={index}>
          {/* Left Section - Results */}
          <div className={`${result?.image?"w-full md:w-1/2":"w-full"}`}>
            <div className="space-y-6">
              <div key={index} className="">
                <div className="flex items-center gap-4">
                  <Image src='/case-study/Group.webp' height="38" width='38' alt="case study" className="md:w-[38px] w-  [28px]"></Image>
                  <span className=" font-bold text-[26px] md:text-[32px] !xl:text-[40px]">{result?.title}</span>
                </div>
                <div className="text-homegrey " dangerouslySetInnerHTML={{ __html: result.description }} />
              </div>
            </div>
          </div>
          {
            result?.image &&
            (<div className="w-full md:w-1/2 flex flex-col gap-6">
              <div className="bg-gray-100 rounded-lg p-10 flex justify-center items-center shadow-sm">
                <img src={result?.image||''} alt={result?.image_alt ||"Result Image 1"} />
              </div>
            </div>)
          }
        </div>
        // }
        // </div>
      ))}
       </div>
    </div>
  );
}
