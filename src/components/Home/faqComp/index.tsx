"use client"

import { useMemo, useState } from "react"
import { FaMinus, FaPlus } from "react-icons/fa"
// import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from 'next/navigation';

import { StyledWrapper } from "@/components/Styled"
import { htmlContent } from "@/util/html"

function splitStringByLastWords(text: string, numOfWords: number) {
  const words = text?.split(" ")
  if (!words || numOfWords >= words.length) {
    return { first: "", second: text || "" }
  }
  const splitIndex = words.length - numOfWords
  return {
    first: words.slice(0, splitIndex).join(" "),
    second: words.slice(splitIndex).join(" "),
  }
}

export default function Component({ props ,title }: any) {


  const pathname = usePathname(); 


  // const { apidata } = Useapi()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const isblog = Boolean(pathname?.includes('blog'))
  const data = useMemo(() => splitStringByLastWords(title, 2), [title])
  
  // useEffect(() => {
  //   setFaqdata(apidata?.marketing_agency || [])
  // }, [apidata])

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }
  return (
    <div className="w-full bg-lightblue py-10 lg:py-10">
      <div className="mx-auto w-full px-4 md:w-[80%] 2xl:w-[70%]">
        <h2 className="my-3 text-center font-bold lg:leading-[54px] text-textPurple ">
          {data.first || "Frequently Asked"}{" "}
          <span className="text-pink">{data.second || "Questions"}</span>
        </h2>

        <div className="mt-14 rounded-2xl bg-white p-4 md:p-16">
          {props?.map((item: any, index: number) => (
            <div key={index} className="flex items-start">
              <span className="mr-4 text-[18px]  mt-8 font-bold text-blue">
                {/* {index + 1}. */}
                ➡️
              </span>
              <div className="w-full border-b border-slate-200 py-4">
                {/* <motion.div
                  className="flex cursor-pointer items-start justify-between rounded-lg bg-white py-3 text-[16px] 2xl:text-[20px] font-medium text-purple"
                  onClick={() => toggleItem(index)}
                  initial={false}
                >
{
              !isblog&&
                    <h3 className="flex font-medium! text-homeblack items-start" dangerouslySetInnerHTML={{__html:item.title ||item?.faq_title}}></h3>
                  }
                  {
                    isblog&&
                    <h3 className="flex font-medium text-homeblack items-start" dangerouslySetInnerHTML={{__html:item.title ||item?.faq_title}}></h3>
                  }
                  <motion.div
                    className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-lightpink"
                    // animate={{ rotate: openIndex === index ? 45 : 0 }}
                  >
                    {openIndex === index ? (
                      <FaMinus className="text-pink" />
                    ) : (
                      <FaPlus className="text-pink" />
                    )}
                  </motion.div>
                </motion.div>
                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: "auto" },
                        collapsed: { opacity: 0, height: 0 },
                      }}
                      transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                    <StyledWrapper>
                        <div className="py-3 pb-6 text-[18px] text-homegrey" dangerouslySetInnerHTML={{__html:item.description || item?.faq_description}}></div>
                    </StyledWrapper>
                    </motion.div>
                  )}
                </AnimatePresence> */}

    



<div
  className="flex cursor-pointer items-start justify-between rounded-lg bg-white py-3 text-[16px] 2xl:text-[20px] font-medium text-purple"
  onClick={() => toggleItem(index)}
>
  <h3
    className={`flex items-start text-homeblack ${
      !isblog ? "font-medium!" : "font-medium"
    }`}
    dangerouslySetInnerHTML={{
      __html: item.title || item?.faq_title,
    }}
  />

  <div
    className={`flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-lightpink transition-transform duration-300 ${
      openIndex === index ? "rotate-180" : ""
    }`}
  >
    {openIndex === index ? (
      <FaMinus className="text-pink" />
    ) : (
      <FaPlus className="text-pink" />
    )}
  </div>
</div>

<div
  className={`grid transition-all duration-500 ease-in-out ${
    openIndex === index
      ? "grid-rows-[1fr] opacity-100"
      : "grid-rows-[0fr] opacity-0"
  }`}
>
  <div className="overflow-hidden">
    <StyledWrapper>
      <div
        className="py-3 pb-6 text-[18px] text-homegrey"
        dangerouslySetInnerHTML={htmlContent(item.description || item?.faq_description)}
      />
    </StyledWrapper>
  </div>
</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}