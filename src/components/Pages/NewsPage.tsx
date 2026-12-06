"use client"
import Button from '@/components/CommonComponent/button'
import NewsLetter from "@/components/serviceComponent/newsLetter"
import { BASE_URL } from "@/util/api"
import { setCachedNewsCategories } from "@/lib/sidebar-cache"
import { Pagination } from "antd"
import axios from "axios"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import type React from "react"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import { CiClock2 } from "react-icons/ci"
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md"
const News = () => {
  const [blogs, setBlogs] = useState<any>(null)
  const [allBlogs, setAllBlogs] = useState<any>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [pages, setPages] = useState<number>(0)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [recentblogs, setrecentblogs] = useState<any>()
  const menuRef = useRef<HTMLUListElement>(null)
  const [category, setcategory] = useState<any>(null)
  const [featured, setfeatured] = useState<any>([])
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [recentnews, setrecentnews] = useState<any>()

  useEffect(() => {
    const controller = new AbortController()
    const query = searchQuery.trim()

    const fetchNews = async () => {
      try {
        const params = new URLSearchParams({ page: String(currentPage) })
        if (query) params.set("search", query)

        const response = await axios.get(`${BASE_URL}news/?${params}`, {
          signal: controller.signal,
        })
        if (controller.signal.aborted) return

        const data = response.data
        const results = data.results
        setBlogs(data)
        setAllBlogs(results.news)
        setPages(Math.ceil(data.count / 10))

        // Reuse the initial listing response for the supplementary sections.
        // Keep those sections stable while searching or changing pages.
        if (currentPage === 1 && !query) {
          setrecentblogs(results.recent_news)
          setrecentnews(results.recent_blog)
          setfeatured(results.favourite_news)
          setcategory(results.categories)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Error fetching news:", error)
        }
      }
    }

    // Debounce typing; initial loading and unfiltered pagination remain immediate.
    const timer = window.setTimeout(() => { void fetchNews() }, query ? 350 : 0)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [currentPage, searchQuery])
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value) // Update search query on input change
  }

  // const handlePageChange = (page: number) => {
  //   setCurrentPage(page) // Update the current page on pagination change
  //   sectionRef.current?.scrollIntoView({
  //     behavior: "smooth",
  //     block: "center", // Align to the start of the section
  //   })
  // }
  const router = useRouter()
  const pathname = usePathname()


  const handlePageChange = (page: number) => {
        if (page !== currentPage) {
      const params = new URLSearchParams(window.location.search)

      if (page > 1) {
        params.set("page", page.toString())
      } else {
        params.delete("page")
      }
router.push(`${pathname}?${params.toString()}`, { scroll: false })
      setCurrentPage(page)
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    })
    }
  }

  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [scrolled, setScrolled] = useState(false);

  const scrollMenu = (direction: "left" | "right") => {
    if (menuRef.current) {
      menuRef.current.scrollBy({
        left: direction === "left" ? -250 : 250, // Adjust for smoother scrolling
        behavior: "smooth",
      })
    }
  }

  // Check if scrolling is possible and update button visibility
  const checkScrollability = () => {
    if (menuRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = menuRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1) // -1 for rounding errors
    }
  }

  // Initial check and add event listeners
  useEffect(() => {
    // Force an initial check after a short delay to ensure content is rendered
    const timer = setTimeout(() => {
      checkScrollability()
    }, 100)

    // Add scroll event listener
    menuRef.current?.addEventListener("scroll", checkScrollability)

    // Add resize listener to handle window size changes
    window.addEventListener("resize", checkScrollability)

    return () => {
      clearTimeout(timer)
      menuRef.current?.removeEventListener("scroll", checkScrollability)
      window.removeEventListener("resize", checkScrollability)
    }
  }, [blogs?.results?.category]) // Re-run when categories change
  const handleScroll = () => {
    if (window.scrollY > 0) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };
  useEffect(() => {
    // Attach the scroll event listener
    window.addEventListener('scroll', handleScroll);
    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


   const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
        if (!value) {
            setError("");
        } else if (error && emailRegex.test(value)) {
            setError("");
        }
    };

    const handleBlur = () => {
        if (email && !emailRegex.test(email)) {
            setError("Invalid email format");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email || !emailRegex.test(email)) {
            setError("Invalid email format");
            return;
        }

        setIsSubmitting(true);
        try {
            await axios.post(`${BASE_URL}subscription/`, { email });
            toast.success("Subscribed successfully");
            setEmail("");
            setError("");
        } catch (error: any) {
            toast.error(error?.response?.data?.email || "Something went wrong!");
        } finally {
            setIsSubmitting(false);
        }
    };
  // console.log('blogs',blogs)
  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <div className="w-full relative">
        <div className={`top-10 lg:top-4 z-50 pt-5 ${scrolled ? '' : 'bg-[#F8FCFF]'}`}>
          {blogs?.results?.category && blogs?.results?.category.length > 6 && (
            <div className="top-16 sticky z-20 w-full max-w-[95%] lg:max-w-[75%] xl:w-[60%] 2xl:max-w-[55%] mx-auto mt-4">
              {/* Left Scroll Button */}
              <button
                onClick={() => scrollMenu("left")}
                className={`absolute left-0 top-1/2 -translate-y-1/2 bg-[#DA103F] text-white shadow-md p-2 rounded-full z-50 transition-opacity duration-300 ${canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                aria-hidden={!canScrollLeft}
              >
                <ChevronLeft size={20} />
              </button>
              {/* Category Menu */}
              <div className="bg-white text-[#333333] border border-slate-200 sticky flex top-16 z-40 shadow-sm px-10 py-3 rounded-full overflow-hidden">
                <ul
                  ref={menuRef}
                  className="flex gap-6 w-full overflow-x-auto scroll-smooth whitespace-nowrap no-scrollbar"
                  style={{ scrollbarWidth: "none" }}
                  onScroll={checkScrollability}
                >
                  {blogs?.results?.category.map((section: any, index: number) => (
                    <li key={index} className="shrink-0">
                      <a
                        href={`/news/${section?.category_slug}`}
                        className="relative cursor-pointer font-medium text-sm hover:text-[#1090D0] transition-colors duration-300 group"
                      >
                        {section?.name}
                        <span className="absolute left-0 -bottom-1 bg-[#EF1649] h-[2px] w-0 group-hover:w-full transition-all duration-300"></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => scrollMenu("right")}
                className={`absolute right-0 top-1/2 -translate-y-1/2 bg-[#DA103F] text-white shadow-md p-2 rounded-full z-50 transition-opacity duration-300 ${canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                aria-hidden={!canScrollRight}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
         <div className="w-full h-auto py-10 sm:py-12 px-4 bg-gradient-to-b from-[#F8FCFF] to-white border-b border-slate-200/80 flex flex-col items-center justify-center relative overflow-hidden">
  <div className="relative z-10 flex flex-col justify-center items-center text-center space-y-4 mx-auto px-4 max-w-3xl">
    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F1F8FC] border border-[#1090D0]/20 text-xs font-semibold uppercase tracking-wide text-[#045E8B]">
      Search &amp; Digital Marketing Newsroom
    </span>
    <h1 className="text-[#333333] text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.15] tracking-tight">
      Stay Ahead with the Latest SEO News, Updates &amp; Insights
    </h1>
    <p className="text-base sm:text-lg text-[#535353] max-w-2xl">
      Your go-to hub for Google algorithm changes, link building trends, SEO tools, and expert commentary.
    </p>
    <form onSubmit={handleSubmit} className="my-4 flex flex-col sm:flex-row items-center sm:items-start gap-2">
      <div className="flex flex-col relative w-full sm:w-auto">
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="E-mail Address"
          className="w-full sm:w-64 h-11 px-4 rounded-md border border-gray-300 bg-white text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
          required
        />
        {error && (
          <p className="text-red-500 font-medium text-xs mt-1 sm:absolute sm:top-full sm:left-0 sm:mt-1 whitespace-nowrap">
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto h-11 px-6 bg-white text-pink hover:bg-pink hover:text-white font-semibold rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap flex items-center justify-center shrink-0"
        disabled={isSubmitting || (!!error && email.length > 0)}
      >
        Subscribe Now
      </button>
    </form>
  </div>
</div>


        <div className="mx-auto py-5">
          <div className="w-full gap-5 relative h-full  mx-auto lg:w-[95%] 2xl:w-[80%] px-4 text-white mb-8 lg:mb-32">
            <div className=" w-full leading-tight rounded-lg text-textGrey mt-5 text-[18px] ">
              <div className="text-[16px]  flex items-center justify-start gap-2 flex-wrap">
                <span className="text-blue">
                  <Link href="/">Home</Link>
                </span>
                <span>
                  <MdOutlineKeyboardDoubleArrowRight />
                </span>
                <span className=" max-w-[150px] text-blue sm:max-w-[200px] lg:max-w-[250px]">
                  <Link href="/news/">News</Link>
                </span>
              </div>
            </div>
            <div className="w-full ">
              <div>
                <h2 className="text-homeblack border-b-2 border-pink w-fit mt-8">Featured News
                </h2>
                {featured && featured.length > 0 ? (
                  <div className="flex lg:flex-row  flex-col gap-5 h-full">
                    <div className="bg-white border group hover:bg-lightblue border-slate-200 rounded-lg my-4 lg:w-[45%] 2xl:w-[55%] p-4 h-inherit  flex flex-col min-h-[370px]  sm:text-left items-start gap-2">
                      {featured[0]?.image && (
                        <Link href={`/news/${featured[0]?.category?.category_slug}/${featured[0]?.slug_link}`}>
                          <Image
                            src={featured[0]?.image || ""}
                            height={275}
                            unoptimized
                            width={420}
                            alt={featured[0]?.image_alt}
                             className="w-full object-cover rounded"
                          />
                        </Link>
                      )}
                      <div className="flex flex-col ml-4 mt-16 items-start gap-2">
                        <Link href={`/news/${featured[0]?.category?.category_slug}/${featured[0]?.slug_link}`}>
                          <p className="text-[20px] font-bold group-hover:text-blue text-homeblack  blog-title">{featured[0]?.title}</p>
                        </Link>
                        <p className="text-homegrey text-[18px]">
                          <Link href={`/news/${featured[0]?.category?.category_slug}`}>
                            <span className="text-blue font-medium">
                              {featured[0]?.category?.name || "Uncategorized"}
                            </span>{" "}
                          </Link>
                        </p>
                        {/* <p className="font-medium text-homeblack">{featured[0]?.author?.name}</p> */}
                        <p className="text-[18px] text-textGrey blog-summary">
                          {featured[0]?.summary && featured[0]?.summary.length > 100
                            ? `${featured[0]?.summary.substring(0, 800)}...`
                            : featured[0]?.summary}
                        </p>
                        {/* <Link href={`/news/${featured[0]?.category?.category_slug}/${featured[0]?.slug_link}`}>
                          <button className="text-pink text-[18px] font-medium mt-auto">Read More</button>
                        </Link> */}
                       <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                          <div className="flex items-center gap-2">
                            <CiClock2 className="w-4 h-4" />
                            {featured[0]?.reading_time && (
                              <span>{featured[0]?.reading_time} min read</span>
                            )}
                          </div>
                          <span>{featured[0]?.blog_date || ""}</span>
                        </div>

                      </div>
                    </div>
                    <div className="flex lg:w-[55%]  2xl:w-[45%] flex-wrap gap-4 justify-between">
                      {featured?.slice(1, 5).map((elem: any, index: number) => (
                        <div key={index} className=" w-full sm:w-[48%] ">
                          <Link href={`/news/${elem?.category?.category_slug}/${elem?.slug_link}`}>
                            <div className="bg-white border group hover:bg-lightblue border-slate-200  rounded-lg my-4 w-full  flex flex-col min-h-[370px] p-4 sm:text-left items-start gap-2">
                              {elem?.image && (
                                <Image
                                  src={elem?.image || ""}
                                  height={145}
                                  unoptimized
                                  width={328}
                                  alt={elem?.image_alt}
                                  className="w-full object-cover rounded"
                                />
                              )}
                              <div className="flex flex-col ml-4 mt-5 items-start gap-2">
                                <p className="text-[18px] group-hover:text-blue text-homeblack font-bold blog-title">
                                  {elem?.title && elem?.title.length > 100
                                    ? `${elem?.title.substring(0, 30)}...`
                                    : elem?.title}
                                </p>
                                <p className="text-homegrey text-[16px]">
                                  <Link href={`/news/${elem?.category?.category_slug}`}>
                                    <span className="text-blue font-medium">
                                      {elem?.category?.name || "Uncategorized"}
                                    </span>{" "}
                                  </Link>
                                </p>
                                {/* <p className="text-sm font-medium text-homeblack">{elem?.author?.name}</p> */}
                                {/* <button className="text-pink text-[18px] font-medium mt-auto">Read More</button> */}
                                <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                                  <div className="flex items-center gap-2">
                                    <CiClock2 className="w-4 h-4" />
                                    {elem?.reading_time && (
                                      <span>{elem?.reading_time} min read</span>
                                    )}
                                  </div>
                                  <span>{elem?.blog_date || ""}</span>
                                </div>
                              </div>
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-center items-center min-h-[400px]">
                    <div className="loader"></div>
                  </div>
                )}
              </div>
              {allBlogs.length > 0 && <div className="" ref={sectionRef}>
                <div className="border-b-2 border-pink w-fit mb-4 mt-20 text-black">
                  <h2 className="text-homeblack mb-1">Latest News
                  </h2>
                </div>
                <div className="w-full flex justify-between flex-wrap gap-3">
                  {allBlogs.length > 0 ? (
                    allBlogs.slice(0, 6).map((elem: any, index: number) => (
                      <Link
                        href={`/news/${elem?.category?.category_slug}/${elem?.slug_link}`}
                        key={index}
                        className=" w-full xl:w-[49%]"
                      >
                        <div className="bg-white group border-b-[1.5px] border-slate-200   w-full p-4 flex sm:flex-row flex-col sm:text-left items-start gap-2">
                          {elem?.image && (
                            <Image
                            unoptimized
                              src={elem?.image || ""}
                              height={175}
                              width={328}
                              alt={elem?.image_alt}
                              className="w-full sm:w-[300px] min-h-[175px] xl:min-w-[328px]"
                            />
                          )}
                          <div className="flex flex-col ml-4 items-start gap-2">
                            <p className="text-[20px] text-homeblack group-hover:text-blue font-bold blog-title">{elem?.title}</p>
                            <p className="text-homegrey text-[18px]">
                              <Link href={`/news/${elem?.category?.category_slug}`}>
                                <span className="text-blue font-medium">{elem?.category?.name || "Uncategorized"}</span>{" "}
                              </Link>
                            </p>
                            {/* <p className="text-sm font-medium text-homeblack">{elem?.author?.name}</p> */}
                            {/* <button className="text-pink text-[18px] font-medium">Read More</button> */}
                                <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                                  <div className="flex items-center gap-2">
                                    <CiClock2 className="w-4 h-4" />
                                    {elem?.reading_time && (
                                      <span>{elem?.reading_time} min read</span>
                                    )}
                                  </div>
                                  <span>{elem?.blog_date || ""}</span>
                                </div>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p>No blogs available.</p>
                  )}
                </div>
                <div className="flex w-full justify-center mt-3">
                  <Pagination
                    current={currentPage}
                    total={blogs?.count || 0} // Total blogs count
                    pageSize={10} // Assuming 10 blogs per page
                    onChange={handlePageChange} // Handle page change
                    showSizeChanger={false}
                  />
                </div>
              </div>}
              {blogs?.results?.youtube_video?.length > 0 && <div className="">
                <div className=" flex w-full justify-between flex-wrap   mb-4 mt-20 text-black">
                  <h2 className="text-homeblack border-b-2 border-pink mb-1">Latest Videos for Search Engine marketing Success
                  </h2>
                  <span className="lg:mt-0 mt-4"><Button href={`https://www.youtube.com/@W3eradigital`} target="_blank" content='View All' /></span>
                </div>
                <div className="w-full flex justify-between flex-wrap gap-3">
                  {blogs?.results?.youtube_video?.length > 0 ? (
                    blogs?.results?.youtube_video?.slice(0, 4)?.map((elem: any, index: number) => (
                      <Link
                        href={elem?.url}
                        key={index}
                        className="w-full sm:w-[48%] h-full lg:w-[24%]"
                      >
                        <div className="bg-white border group border-slate-200 rounded-lg my-4 w-full p-4 flex flex-col justify-between h-[380px]"> {/* Set a fixed height */}
                          {elem?.thumbnail && (
                            <Image
                              src={elem?.thumbnail || ""}
                              height={175}
                              unoptimized
                              width={328}
                              alt={elem?.thumbnail_alt}
                              className="w-full "
                            />
                          )}
                          <div className="flex flex-col ml-4 items-start gap-2 grow"> {/* Allows the container to grow */}
                            <p className="text-[18px] text-homeblack mt-4 group-hover:text-blue font-medium blog-title">{elem?.title}</p>
                            {/* Uncomment below if you want to show category and date */}
                            {/* 
                          <p className="text-homegrey text-[18px]">
                            <Link href={`/blog/${elem?.category?.category_slug}`}>
                              <span className="text-blue font-medium">{elem?.category?.name || "Uncategorized"}</span>{" "}
                              |
                            </Link>
                            &nbsp;<span className="text-homegrey">{elem?.blog_date || ""}</span>
                          </p>
                          */}
                            {/* <button className="text-pink text-[18px] font-medium">Read More</button> */}
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p>No blogs available.</p>
                  )}
                </div>
              </div>}
              {/* {recentblogs?.length > 0 && <div className="">
                <div className="border-b-2 border-pink w-fit mb-4 mt-20 text-black">
                  <h2 className="text-homeblack mb-1">Recent Blogs</h2>
                </div>
                <div className="w-full flex justify-between flex-wrap gap-3">
                  {recentblogs?.length > 0 ? (
                    recentblogs.slice(0, 4)?.map((elem: any, index: number) => (
                      <Link
                        href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`}
                        key={index}
                        className="w-full sm:w-[48%] h-inherit lg:w-[24%]"
                      >
                        <div className="bg-white border group border-slate-200 rounded-lg my-4 w-full p-4  sm:text-left items-start gap-2">
                          {elem?.image && (
                            <Image
                              src={elem?.image || ""}
                              height={175}
                              width={328}
                              alt={elem?.image_alt}
                              className="w-full "
                            />
                          )}
                          <div className="flex flex-col ml-4 items-start gap-2">
                            <p className="text-[20px] text-homeblack mt-4 group-hover:text-blue font-bold blog-title">{elem?.title}</p>
                            <p className="text-homegrey text-[18px]">
                              <Link href={`/blog/${elem?.category?.category_slug}`}>
                                <span className="text-blue font-medium">{elem?.category?.name || "Uncategorized"}</span>{" "}
                                |
                              </Link>
                              &nbsp;<span className="text-homegrey">{elem?.blog_date || ""}</span>
                            </p>
                            <button className="text-pink text-[18px] font-medium">Read More</button>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p>No blogs available.</p>
                  )}
                </div>
              </div>} */}
                {category?.map((elem: any, index: number) => (
                  <div key={index} className="mt-12">
                    <div className="flex items-center justify-between">

                      <div className="border-b-2 border-pink w-fit mb-4  text-black">
                        {
                          elem?.category_name == "Digital Marketing" &&
                          <h2 className="text-homeblack mb-1"> W3era News:Digital Marketing Tips</h2>
                        }
                        {
                          elem?.category_name == "Google Updates" &&
                          <h2 className="text-homeblack mb-1"> W3era News:Google Updates</h2>
                        }
                        {
                          elem?.category_name == "SEO" &&
                          <h2 className="text-homeblack mb-1"> W3era News:Top SEO Insights</h2>
                        }
                      </div>
                      <Button href={`/news/${elem?.category_slug}`} content='View All' />
                    </div>
                    <div className="w-full flex justify-between flex-wrap gap-3">
                      {elem?.blogs?.length > 0 ? (
                        elem?.blogs.slice(0, 4).map((blog: any, blogIndex: number) => (
                          <Link
                            href={`/news/${blog?.category?.category_slug}/${blog?.slug_link}`}
                            key={blogIndex}
                            className="w-full sm:w-[48%] h-inherit lg:w-[24%]"
                          >
                            <div className="bg-white border group border-slate-200 rounded-lg my-4 w-full p-4 sm:text-left items-start gap-2 flex flex-col h-full">
                              {blog?.image && (
                                <Image
                                  src={blog?.image || ""}
                                  height={175}
                                  
                                  width={328}
                                  unoptimized
                                  alt={blog?.image_alt || "Blog Image"}
                                  className="w-full"
                                />
                              )}
                              <div className="flex flex-col ml-4 items-start gap-2">
                                <p className="text-[20px] text-homeblack mt-4 group-hover:text-blue font-bold blog-title">
                                  {blog?.title}
                                </p>
                                <p className="text-homegrey text-[18px]">
                                  <Link href={`/news/${blog?.category?.category_slug}`}>
                                    <span className="text-blue font-medium">
                                      {blog?.category?.name || "Uncategorized"}
                                    </span>{" "}
                                  </Link>
                                 {/* <span className="text-homegrey">{blog?.blog_date || ""}</span> */}
                                </p>
                                {/* <p className="text-sm font-medium text-homeblack">{blog?.author?.name}</p>
                                <button className="text-pink text-[18px] font-medium">Read More</button> */}
                                <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                                  <div className="flex items-center gap-2">
                                    <CiClock2 className="w-4 h-4" />
                                    {blog?.reading_time && (
                                      <span>{blog?.reading_time} min read</span>
                                    )}
                                  </div>
                                  <span>{blog?.blog_date || ""}</span>
                                </div>
                              </div>
                            </div>
                          </Link>
                        ))
                      ) : (
                        <p>No blogs available.</p>
                      )}
                    </div>
                  </div>
                ))}
                 {/* Recent blog Section */}
              {recentnews && recentnews.length > 0 && (
                <div className="mt-12">
                  <div className=" flex justify-between items-center">
                    <h2 className="text-homeblack mb-1 border-b-2 border-pink w-fit">Latest Blogs</h2>
                    <p>
                     <Button href={`/blog`} content='View All' /></p>
                  </div>
                  <div className="w-full flex justify-between flex-wrap gap-3">
                    {recentnews.slice(0, 4).map((elem: any, index: number) => (
                      <Link
                        href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`}
                        key={index}
                        className="w-full sm:w-[48%] lg:w-[24%]"
                      >
                        <div className="bg-white border group border-slate-200 rounded-lg my-4 w-full p-4 flex flex-col h-full">
                          {elem?.image && (
                            <Image
                              src={elem?.image || ""}
                              height={175}
                              width={328}
                              unoptimized
                              alt={elem?.image_alt}
                              className="w-full"
                            />
                          )}
                          <div className="flex flex-col ml-4 mt-4 items-start gap-2">
                            <p className="text-[18px] text-homeblack group-hover:text-blue font-bold blog-title">
                              {elem?.title}
                            </p>
                            <p className="text-homegrey text-[16px]">
                              <span className="text-blue font-medium">
                                {elem?.category?.name || "Uncategorized"}
                              </span>
                            </p>
                            {/* <p className="text-sm font-medium text-homeblack">{elem?.author?.name}</p>
                            <button className="text-pink text-[18px] font-medium">Read More</button> */}
                            <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                                  <div className="flex items-center gap-2">
                                    <CiClock2 className="w-4 h-4" />
                                    {elem?.reading_time && (
                                      <span>{elem?.reading_time} min read</span>
                                    )}
                                  </div>
                                  <span>{elem?.blog_date || ""}</span>
                                </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          <NewsLetter/>
        </div>
      </div>
    </div>
  )
}

export default News

