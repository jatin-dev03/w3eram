"use client"
import React from "react"; 
import { useEffect, useRef, useState } from "react"
import { IoIosSearch } from "react-icons/io"
import Image from "next/image"
import Link from "next/link"
import { StyledWrapper } from "@/components/Styled"
import { GoArrowRight } from "react-icons/go"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { BsArrowRight } from "react-icons/bs"
import axios from "axios";
import { BASE_URL } from "@/util/api";
import {city} from '@/Data/company-city'
const Page = ({ body, tools }: any) => {
  const router = useRouter()
  const [searchedTool, setSearchedTool] = useState("")
  const [category, setCategory] = useState<any>([])
  const [activeCategory, setActiveCategory] = useState("all")
  const [categoryTools, setCategoryTools] = useState<any>([])
  const [allTools, setAllTools] = useState<any>([])
  const [isloading, setisloading] = useState(false)
  const [showalll, setshowalll] = useState(false)
  const [locations, setLocations] = useState<any>(null);

  const fetchLocations = async () => {
  try {
    const response = await axios.get(`${BASE_URL}location/seotools/website-seo-analyzer/`);
    setLocations(response?.data?.data);
    // console.log(response?.data?.data);
  } catch (error: any) {
    console.log('locations error', error);
  }
};

useEffect(() => {
  fetchLocations();
}, []);


  const formRef = useRef<any>(null)
  // console.log(tools);
  // console.log(' the city is ',city)
  // Load the reCAPTCHA script dynamically on mount
  useEffect(() => {
    const categories = tools?.map((item: any) => item.category.title)
    setCategory(categories)
    setAllTools(getAllTools(tools))
  }, [tools])
  useEffect(() => {
    if (activeCategory !== "all") {
      setCategoryTools(tools?.filter((item: any) => item.category.title === activeCategory))
    } else {
      setshowalll(false)
      setCategoryTools([]) // Set to an empty array if 'all' category is selected
    }
  }, [activeCategory, tools])
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setisloading(true) // Show loading spinner when searching
    setSearchedTool(e.target.value)
  }
  const handleCategoryClick = (categoryTitle: string) => {
    setSearchedTool("")
    setActiveCategory(categoryTitle)
  }
 const getAllTools = (data: any) => {
  const uniqueToolsMap = new Map();
  
  data.forEach((category: any) => {
    category.tools.forEach((tool: any) => {
      if (!uniqueToolsMap.has(tool.id)) {
        uniqueToolsMap.set(tool.id, tool);
      }
    });
  });

  return Array.from(uniqueToolsMap.values());
};
  const filteredTools = searchedTool
    ? allTools.filter((tool: any) => tool.title.toLowerCase().includes(searchedTool.toLowerCase()))
    : activeCategory === "all"
      ? [] // Return empty array for category view when "all" is selected
      : categoryTools
  const uniqueTools = Array.from(new Map(filteredTools.map((tool: any) => [tool.slug_link, tool])).values())
  // useEffect to stop loading after 2 seconds
  useEffect(() => {
    if (isloading) {
      const timer = setTimeout(() => {
        setisloading(false)
      }, 2000)
      return () => clearTimeout(timer) // Cleanup timer on unmount
    }
  }, [isloading])
  // console.log('loading', isloading)

  function generateBreadcrumb(slug: any) {
    const parts = slug.split("/");
    let path = "";
    return parts.map((part: any, index: number) => {
      path += (index === 0 ? "" : "/") + part;
      const isLast = index === parts.length - 1;
      return (
        <span key={index} className="flex items-center gap-2">
          <span>&gt;</span>
          {isLast ? (
            <span className="capitalize text-gray-500">
              {part.replace(/-/g, " ")}
            </span>
          ) : (
            <Link
              href={`/${path}`}
              className="text-blue hover:text-pink hover:underline capitalize"
            >
              {part.replace(/-/g, " ")}
            </Link>
          )}
        </span>
      );
    });
  }

  return (
    <>
      <div>
        <div className="w-full">
          <div className="w-full bg-gradient-to-b from-[#F1F8FC] to-white border-b border-slate-200/80 py-10 sm:py-14 px-4 flex flex-col justify-center items-center text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#1090D0]/20 text-xs font-semibold uppercase tracking-wide text-[#045E8B] mb-3">
              Free Browser-Based SEO Utilities
            </span>
            <h1 className="text-[32px] lg:text-[44px] font-extrabold text-[#333333] tracking-tight">Free SEO Tools</h1>
            <p className="mt-2 text-sm sm:text-base text-[#535353] max-w-xl">
              Instant technical diagnostics, keyword checks, domain authority metrics, and on-page analyzers.
            </p>
            <div className="rounded-xl border border-slate-300 focus-within:border-[#1090D0] w-full max-w-md flex justify-between items-center px-4 py-2.5 mt-5 bg-white shadow-sm">
              <input
                type="text"
                aria-label="Search SEO tools"
                className="w-full border-none outline-none text-base bg-transparent text-[#333333] placeholder:text-slate-400"
                placeholder="Search SEO tools..."
                onChange={handleSearchChange}
              />
              <IoIosSearch className="text-[#1090D0] text-[24px] shrink-0" aria-hidden="true" />
            </div>
          </div>

          <div className=" border-b border-slate-200 pb-4">
            <div className="w-[98%] xl:w-[95%] flex gap-2 py-4 h-[50px] item-center 2xl:w-[76%] rounded-xl lg:p-6 mx-auto">
              <Link href="/" className="text-blue hover:text-pink hover:underline flex items-center">
                  Home
              </Link>
              <div className="flex items-center">{generateBreadcrumb('seo-tools')}</div>
            </div>
          </div>

          <div className="bg-white shadow-sm mt-10 py-5 lg:h-[730px] rounded-lg lg:w-[95%]  2xl:w-[77%] relative gap-6 mx-auto px-4 flex-col lg:flex-row flex w-full py-">
            <aside>
              <div className="min-w-[200px] rounded-lg p-4 bg-blue shadow-sm sticky! top-16 flex flex-wrap justify-center lg:justify-start lg:flex-col gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className={`p-3  cursor-pointer bg-white rounded-md ${
                    activeCategory === "all" ? "text-pink shadow-sm font-bold bg-lightblue" : ""
                  }`}
                  onClick={() => {
                    handleCategoryClick("all")
                    setisloading(true)
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                >
                  All tools
                </motion.div>
                {category?.map((cat: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: (index / 4) * 2, // 2s delay for each item
                      duration: 0.5,
                    }}
                    onClick={() => {
                      setisloading(true)
                      handleCategoryClick(cat)
                      setshowalll(true)
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }}
                    className={`cursor-pointer p-3 bg-white rounded-md ${
                      activeCategory === cat ? "text-pink shadow-sm font-bold bg-lightblue" : ""
                    }`}
                  >
                    {cat}
                  </motion.div>
                ))}
              </div>
            </aside>
            <div className=" w-full  overflow-y-auto">
              {searchedTool === "" ? (
                <div>
                  {isloading ? (
                    <div className="min-w-full h-[40vh]  bg-light flex justify-center items-center">
                      <div className="loader"></div>
                    </div>
                  ) : activeCategory === "all" ? (
                    <div>
                      <div className="text-black mb-4 font-semibold text-[22px]">All Tools</div>
                      <div className="flex gap-5 flex-1 justify-start flex-wrap items-center">
                        {allTools?.map((tool: any, index: number) => (
                          <Link
                            href={`/seo-tools/${tool.slug_link}`}
                            key={index}
                            className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
                          >
                            <div
                              className="bg-lightblue hover:shadow-lg p-5 
                                                                group flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
                                                                transition-all duration-300 ease-in-out transform hover:scale-105"
                            >
                              <div className="flex w-full justify-between gap-5">
                                <div
                                  className="h-[60px] w-[60px] 2xl:min-h-[80px] rounded-lg flex 
                                                                        justify-center items-center 2xl:min-w-[80px]
                                                                      bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
                                >
                                  <Image
                                    src={tool?.image || "/placeholder.svg"}
                                    height={50}
                                    width={50}
                                    alt={tool?.image_alt}
                                    className="transition-all w-[40px] h-[40px] 2xl:w-[50px] 2xl:h-[50px] duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
                                  />
                                </div>
                                <span className="flex duration-300 justify-center group-hover:-rotate-45 text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
                                  <BsArrowRight className="" />
                                </span>
                              </div>
                              <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
                                {tool?.title}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-5 flex-1 justify-start flex-wrap items-center">
                      {filteredTools?.map((category: any, index: number) => (
                        // Keep the existing category-based rendering code
                        <div key={index} className="w-full">
                          <div className="flex justify-between bg-blue py-2 rounded-lg text-white px-8 gap-8 items-center mb-6">
                            <div className=" font-semibold text-[22px]">{category.category.title}</div>
                            {!showalll && (
                              <div
                                className="flex hover:cursor-pointer text-white bg-pink hover:bg-blue hover:bg-white px-3 
                                                                            py-1 duration-200 rounded-md hover:text-pink text-nowrap  items-center text-[16px] text-blue gap-3"
                                onClick={() => {
                                  setisloading(true)
                                  setshowalll(true)
                                  handleCategoryClick(category.category.title)
                                  window.scrollTo({ top: 0, behavior: "smooth" })
                                }}
                              >
                                View all <GoArrowRight />
                              </div>
                            )}
                          </div>
                          {showalll ? (
                            <div>
                              {isloading ? (
                                <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
                                  <div className="loader"></div>
                                </div>
                              ) : (
                                <div className="flex gap-5  flex-1 justify-start flex-wrap items-center">
                                  {category.tools.map((tool: any, toolIndex: number) => (
                                    <Link
                                      href={`/seo-tools/${tool.slug_link}`}
                                      key={toolIndex}
                                      className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
                                    >
                                      <div
                                        className="bg-lightblue hover:shadow-lg p-5 
                                                                                                group   flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
                                                                                                transition-all duration-300 ease-in-out transform hover:scale-105"
                                      >
                                        <div className="flex  w-full justify-between gap-5">
                                          <div
                                            className="min-h-[80px] rounded-lg flex 
                                                                                                    justify-center items-center min-w-[80px] bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
                                          >
                                            <Image
                                              src={tool?.image || "/placeholder.svg"}
                                              height={50}
                                              width={50}
                                              alt={tool?.image_alt}
                                              className="transition-all duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
                                            />
                                          </div>
                                          <span className="flex duration-300 justify-center group-hover:-rotate-45  text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
                                            <BsArrowRight className="" />
                                          </span>
                                        </div>
                                        <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
                                          {tool?.title}
                                        </p>
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="">
                              {isloading ? (
                                <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
                                  <div className="loader"></div>
                                </div>
                              ) : (
                                <div className="flex  gap-5 flex-1 w-full justify-start flex-wrap items-center">
                                  {category.tools.slice(0, 4).map((tool: any, toolIndex: number) => (
                                    <Link
                                      href={`/seo-tools/${tool.slug_link}`}
                                      key={toolIndex}
                                      className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
                                    >
                                      <div
                                        className="bg-lightblue hover:shadow-lg p-5 
                                                                                            group   flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
                                                                                            transition-all duration-300 ease-in-out transform hover:scale-105"
                                      >
                                        <div className="flex  w-full justify-between gap-5">
                                          <div
                                            className="min-h-[80px] rounded-lg flex 
                                                                                                justify-center items-center min-w-[80px] bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
                                          >
                                            <Image
                                              src={tool?.image || "/placeholder.svg"}
                                              height={50}
                                              width={50}
                                              alt={tool?.image_alt}
                                              className="transition-all duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
                                            />
                                          </div>
                                          <span className="flex justify-center duration-300 group-hover:-rotate-45  text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
                                            <BsArrowRight className="" />
                                          </span>
                                        </div>
                                        <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
                                          {tool?.title}
                                        </p>
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                // Keep the existing search results code
                <div className="min-w-full ">
                  <div className="text-black mb-4 font-semibold text-[22px]">Matched Tools</div>
                  {isloading ? (
                    <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
                      <div className="loader"></div>
                    </div>
                  ) : (
                    <div className="flex  gap-5 flex-1 justify-start flex-wrap items-center">
                      {uniqueTools?.map((tool: any, index: number) => (
                        <Link
                          href={`/seo-tools/${tool.slug_link}`}
                          key={index}
                          className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
                        >
                          <div
                            className="bg-lightblue hover:shadow-lg p-5 
                                                    group   flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
                                                    transition-all duration-300 ease-in-out transform hover:scale-105"
                          >
                            <div className="flex  w-full justify-between gap-5">
                              <div
                                className="min-h-[80px] rounded-lg flex 
                                                        justify-center items-center min-w-[80px] bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
                              >
                                <Image
                                  src={tool?.image || "/placeholder.svg"}
                                  height={50}
                                  width={50}
                                  alt={tool?.image_alt}
                                  className="transition-all duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
                                />
                              </div>
                              <span className="flex justify-center duration-300 group-hover:-rotate-45  text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
                                <BsArrowRight className="" />
                              </span>
                            </div>
                            <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
                              {tool?.title}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        

          <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full my-10">
            <div className="w-full rounded-xl border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
              <div className="my-8 px-1 lg:px-4">
                <StyledWrapper>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: body?.body || '',
                    }}
                  />
                </StyledWrapper>
              </div>
            </div>

           
          </div>
            <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full my-10">
            <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
              <p className="text-homeblack font-bold text-center mb-5">
                Best SEO Company - Find Out Tops the List
              </p>
              <div className="flex justify-center flex-wrap gap-4">
                {locations?.map((country: any) => (
                  <React.Fragment key={country.id}>
                    <Link
                      href={`/${country.slug.replace(/-/g, '/')}`}
                      className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                       bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                        text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                    >
                      {country.name}
                    </Link>
                    
                     {country.cities?.map((city: any) => {
                        let path = `/${city.slug.replace(/-/g, "/")}`;

                        if (path.startsWith("/seo/services/")) {
                          const parts = path.split("/");
                          if (parts.length > 4) {
                            const cityParts = parts.slice(3);
                            path = `/${parts[1]}/${parts[2]}/${cityParts.join(
                              "-"
                            )}/`;
                          } else {
                            path = `${path}/`;
                          }
                        } else {
                          path = `${path}/`;
                        }

                        // console.log(path);

                        return (
                          <Link
                            key={city.id}
                            href={path}
                            className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                 bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                 text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                          >
                            {city.name}
                          </Link>
                        );
                      })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export default Page

