"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState, useTransition } from "react";

import { Pagination } from "antd";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CiClock2 } from "react-icons/ci";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";

import Button from "@/components/CommonComponent/button";
import NewsLetter from "@/components/serviceComponent/newsLetter";
import type { BlogListingData } from "@/lib/blog";
import { setCachedBlogSidebar } from "@/lib/sidebar-cache";
import { BASE_URL } from "@/util/api";

import BlogCategoryHeader from "../OtherComponent/blogcategory/blogCategoryHeader";

interface BlogsProps {
  blogData: BlogListingData;
  currentPage?: number;
}

const Blogs = ({ blogData, currentPage = 1 }: BlogsProps) => {
  const router = useRouter();
  const [isPagePending, startPageTransition] = useTransition();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const results = blogData?.results;
  const featuredBlogs = results?.favourite_blogs ?? [];
  const latestBlogs = results?.blogs ?? [];
  const categories = results?.categories ?? [];
  const recentNews = results?.recent_news ?? [];
  const totalBlogs = blogData?.count ?? 0;

  useEffect(() => {
    if (results?.recent_blogs?.length && results?.category?.length) {
      setCachedBlogSidebar({
        recent_blogs: results.recent_blogs,
        category: results.category,
      });
    }
  }, [results]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handlePageChange = (page: number) => {
    if (page === currentPage || isPagePending) {
      return;
    }

    startPageTransition(() => {
      router.push(page === 1 ? "/blog" : `/blog/page/${page}`);
    });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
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

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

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
    } catch (submitError: any) {
      toast.error(submitError?.response?.data?.email || "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <div className="w-full relative">
        <BlogCategoryHeader blogs={results} />

        <div className="w-full h-auto py-10 sm:py-12 px-4 bg-gradient-to-b from-[#F8FCFF] to-white border-b border-slate-200/80 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col justify-center items-center text-center space-y-4 mx-auto px-4 max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F1F8FC] border border-[#1090D0]/20 text-xs font-semibold uppercase tracking-wide text-[#045E8B]">
              W3Era Editorial &amp; Strategy Blog
            </span>
            <h1 className="text-[#333333] text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.15] tracking-tight">
              Drive Growth with Expert Search Marketing Insights
            </h1>
            <p className="text-base sm:text-lg text-[#535353] max-w-2xl">
              Discover expert strategies, practical tips, and industry insights to elevate your Search marketing efforts
              and drive measurable results for your business.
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
          <div className="w-full gap-5 relative h-full mx-auto lg:w-[95%] 2xl:w-[80%] px-4 text-white mb-8 lg:mb-32">
            <div className="w-full leading-tight rounded-lg text-textGrey mt-5 text-[18px]">
              <div className="text-[16px] flex items-center justify-start gap-2 flex-wrap">
                <span className="text-blue">
                  <Link href="/">Home</Link>
                </span>
                <span>
                  <MdOutlineKeyboardDoubleArrowRight />
                </span>
                <span className="max-w-[150px] text-blue sm:max-w-[200px] lg:max-w-[250px]">
                  <Link href="/blog/">Blog</Link>
                </span>
                {currentPage > 1 && (
                  <>
                    <span>
                      <MdOutlineKeyboardDoubleArrowRight />
                    </span>
                    <span className="text-textGrey">Page {currentPage}</span>
                  </>
                )}
              </div>
            </div>

            <div className="w-full">
              <div>
                <h2 className="text-homeblack border-b-2 border-pink w-fit mt-8">Featured Blog</h2>
                {featuredBlogs.length > 0 ? (
                  <div className="flex lg:flex-row flex-col gap-5 h-full">
                    <div className="bg-white border group hover:bg-lightblue border-slate-200 rounded-lg my-4 lg:w-[45%] 2xl:w-[55%] p-4 h-inherit flex flex-col min-h-[370px] sm:text-left items-start gap-2">
                      {featuredBlogs[0]?.image && (
                        <Link href={`/blog/${featuredBlogs[0]?.category?.category_slug}/${featuredBlogs[0]?.slug_link}`}>
                          <Image
                            src={featuredBlogs[0]?.image || ""}
                            height={275}
                            unoptimized
                            width={420}
                            alt={featuredBlogs[0]?.image_alt}
                            className="w-full object-cover rounded"
                          />
                        </Link>
                      )}
                      <div className="flex flex-col ml-4 mt-16 items-start gap-2">
                        <Link href={`/blog/${featuredBlogs[0]?.category?.category_slug}/${featuredBlogs[0]?.slug_link}`}>
                          <p className="text-[20px] font-bold group-hover:text-blue text-homeblack blog-title">
                            {featuredBlogs[0]?.title}
                          </p>
                        </Link>
                        <p className="text-homegrey text-[18px]">
                          <Link href={`/blog/${featuredBlogs[0]?.category?.category_slug}`}>
                            <span className="text-blue font-medium">
                              {featuredBlogs[0]?.category?.name || "Uncategorized"}
                            </span>
                          </Link>
                        </p>
                        <p className="text-[18px] text-textGrey blog-summary">
                          {featuredBlogs[0]?.summary && featuredBlogs[0]?.summary.length > 100
                            ? `${featuredBlogs[0]?.summary.substring(0, 800)}...`
                            : featuredBlogs[0]?.summary}
                        </p>
                        <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                          <div className="flex items-center gap-2">
                            <CiClock2 className="w-4 h-4" />
                            {featuredBlogs[0]?.reading_time && <span>{featuredBlogs[0]?.reading_time} min read</span>}
                          </div>
                          <span>{featuredBlogs[0]?.blog_date || ""}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex lg:w-[45%] flex-wrap gap-4 justify-between">
                      {featuredBlogs.slice(1, 5).map((blog: any, index: number) => (
                        <div key={index} className="w-full sm:w-[48%]">
                          <div className="bg-white border group hover:bg-lightblue border-slate-200 rounded-lg my-4 w-full flex flex-col min-h-[370px] p-4 sm:text-left items-start gap-2">
                            {blog?.image && (
                              <Link href={`/blog/${blog?.category?.category_slug}/${blog?.slug_link}`}>
                                <Image
                                  src={blog?.image || ""}
                                  height={145}
                                  unoptimized
                                  width={328}
                                  alt={blog?.image_alt}
                                  className="w-full object-cover rounded"
                                />
                              </Link>
                            )}
                            <div className="flex flex-col ml-4 mt-5 items-start gap-2">
                              <Link href={`/blog/${blog?.category?.category_slug}/${blog?.slug_link}`}>
                                <p className="text-[18px] group-hover:text-blue text-homeblack font-bold blog-title">
                                  {blog?.title && blog?.title.length > 100 ? `${blog?.title.substring(0, 30)}...` : blog?.title}
                                </p>
                              </Link>
                              <p className="text-homegrey text-[16px]">
                                <Link href={`/blog/${blog?.category?.category_slug}`}>
                                  <span className="text-blue font-medium">{blog?.category?.name || "Uncategorized"}</span>
                                </Link>
                              </p>
                              <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                                <div className="flex items-center gap-2">
                                  <CiClock2 className="w-4 h-4" />
                                  {blog?.reading_time && <span>{blog?.reading_time} min read</span>}
                                </div>
                                <span>{blog?.blog_date || ""}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-homegrey mt-4">No featured blogs available.</p>
                )}
              </div>

              <div>
                <div className="border-b-2 border-pink w-fit mb-4 mt-20 text-black">
                  <h2 className="text-homeblack mb-1">Latest Blogs</h2>
                </div>
                {latestBlogs.length > 0 ? (
                  <>
                    <div className="w-full flex justify-between flex-wrap gap-3">
                      {latestBlogs.slice(0, 6).map((blog: any, index: number) => (
                        <div key={index} className="w-full xl:w-[49%]">
                          <div className="bg-white group border-b-[1.5px] border-slate-200 w-full p-4 flex sm:flex-row flex-col sm:text-left items-start gap-2">
                            {blog?.image && (
                              <Link href={`/blog/${blog?.category?.category_slug}/${blog?.slug_link}`}>
                                <Image
                                  unoptimized
                                  src={blog?.image || ""}
                                  height={175}
                                  width={328}
                                  alt={blog?.image_alt}
                                  className="w-full sm:w-[300px] min-h-[175px] xl:min-w-[328px]"
                                />
                              </Link>
                            )}
                            <div className="flex flex-col ml-4 items-start gap-2">
                              <Link href={`/blog/${blog?.category?.category_slug}/${blog?.slug_link}`}>
                                <p className="text-[20px] text-homeblack group-hover:text-blue font-bold blog-title">
                                  {blog?.title}
                                </p>
                              </Link>
                              <p className="text-homegrey text-[18px]">
                                <Link href={`/blog/${blog?.category?.category_slug}`}>
                                  <span className="text-blue font-medium">{blog?.category?.name || "Uncategorized"}</span>
                                </Link>
                              </p>
                              <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                                <div className="flex items-center gap-2">
                                  <CiClock2 className="w-4 h-4" />
                                  {blog?.reading_time && <span>{blog?.reading_time} min read</span>}
                                </div>
                                <span>{blog?.blog_date || ""}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex w-full justify-center mt-3">
                      <Pagination
                        current={currentPage}
                        total={totalBlogs}
                        pageSize={10}
                        onChange={handlePageChange}
                        showSizeChanger={false}
                      />
                    </div>
                  </>
                ) : (
                  <p className="text-homegrey">No blogs available.</p>
                )}
              </div>

              {results?.youtube_video?.length > 0 && (
                <div>
                  <div className="flex w-full justify-between flex-wrap mb-4 mt-20 text-black">
                    <h2 className="text-homeblack border-b-2 border-pink mb-1">
                      Latest Videos for Search Engine marketing Success
                    </h2>
                    <span className="lg:mt-0 mt-4"><Button href="https://www.youtube.com/@W3eradigital" target="_blank" content="View All" /></span>
                  </div>
                  <div className="w-full flex justify-between flex-wrap gap-3">
                    {results.youtube_video.slice(0, 4).map((video: any, index: number) => (
                      <Link href={video?.url} key={index} className="w-full sm:w-[48%] h-full lg:w-[24%]">
                        <div className="bg-white border group border-slate-200 rounded-lg my-4 w-full p-4 flex flex-col justify-between h-[380px]">
                          {video?.thumbnail && (
                            <Image
                              src={video?.thumbnail || ""}
                              height={175}
                              unoptimized
                              width={328}
                              alt={video?.thumbnail_alt}
                              className="w-full"
                            />
                          )}
                          <div className="flex flex-col ml-4 items-start gap-2 grow">
                            <p className="text-[18px] text-homeblack mt-4 group-hover:text-blue font-medium blog-title">
                              {video?.title}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {categories.map((category: any, index: number) => (
                <div key={index} className="mt-12">
                  <div className="flex items-center justify-between">
                    <div className="border-b-2 border-pink w-fit mb-4 text-black">
                      {category?.category_name === "SEM" && (
                        <h2 className="text-homeblack mb-1">W3era Blogs:Search Engine Marketing Tips</h2>
                      )}
                      {category?.category_name === "Google Updates" && (
                        <h2 className="text-homeblack mb-1">W3era Blogs:Google Updates</h2>
                      )}
                      {category?.category_name === "SEO" && <h2 className="text-homeblack mb-1">W3era Blogs:Top SEO Insights</h2>}
                    </div>
                    <Button href={`/blog/${category?.category_slug}`} content="View All" />
                  </div>
                  <div className="w-full flex justify-between flex-wrap gap-3">
                    {category?.blogs?.length > 0 ? (
                      category.blogs.slice(0, 4).map((blog: any, blogIndex: number) => (
                        <div key={blogIndex} className="w-full sm:w-[48%] h-inherit lg:w-[24%]">
                          <div className="bg-white border group border-slate-200 rounded-lg my-4 w-full p-4 sm:text-left items-start gap-2 flex flex-col h-full">
                            {blog?.image && (
                              <Link href={`/blog/${blog?.category?.category_slug}/${blog?.slug_link}`}>
                                <Image
                                  src={blog?.image || ""}
                                  height={175}
                                  width={328}
                                  unoptimized
                                  alt={blog?.image_alt || "Blog Image"}
                                  className="w-full"
                                />
                              </Link>
                            )}
                            <div className="flex flex-col ml-4 items-start gap-2">
                              <Link href={`/blog/${blog?.category?.category_slug}/${blog?.slug_link}`}>
                                <p className="text-[20px] text-homeblack mt-4 group-hover:text-blue font-bold blog-title">
                                  {blog?.title}
                                </p>
                              </Link>
                              <p className="text-homegrey text-[18px]">
                                <Link href={`/blog/${blog?.category?.category_slug}`}>
                                  <span className="text-blue font-medium">{blog?.category?.name || "Uncategorized"}</span>
                                </Link>
                              </p>
                              <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                                <div className="flex items-center gap-2">
                                  <CiClock2 className="w-4 h-4" />
                                  {blog?.reading_time && <span>{blog?.reading_time} min read</span>}
                                </div>
                                <span>{blog?.blog_date || ""}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-homegrey">No blogs available.</p>
                    )}
                  </div>
                </div>
              ))}

              {recentNews.length > 0 && (
                <div className="mt-12">
                  <div className="flex justify-between items-center">
                    <h2 className="text-homeblack mb-1 border-b-2 border-pink w-fit">Latest News</h2>
                    <Button href="/news" content="View All" />
                  </div>
                  <div className="w-full flex justify-between flex-wrap gap-3">
                    {recentNews.slice(0, 4).map((newsItem: any, index: number) => (
                      <div key={index} className="w-full sm:w-[48%] lg:w-[24%]">
                        <div className="bg-white border group border-slate-200 rounded-lg my-4 w-full p-4 flex flex-col h-full">
                          {newsItem?.image && (
                            <Link href={`/news/${newsItem?.category?.category_slug}/${newsItem?.slug_link}`}>
                              <Image
                                src={newsItem?.image || ""}
                                height={175}
                                width={328}
                                unoptimized
                                alt={newsItem?.image_alt}
                                className="w-full"
                              />
                            </Link>
                          )}
                          <div className="flex flex-col ml-4 mt-4 items-start gap-2">
                            <Link href={`/news/${newsItem?.category?.category_slug}/${newsItem?.slug_link}`}>
                              <p className="text-[18px] text-homeblack group-hover:text-blue font-bold blog-title">
                                {newsItem?.title}
                              </p>
                            </Link>
                            <p className="text-homegrey text-[16px]">
                              <Link href={`/news/${newsItem?.category?.category_slug}`}>
                                <span className="text-blue font-medium">{newsItem?.category?.name || "Uncategorized"}</span>
                              </Link>
                            </p>
                            <div className="flex justify-between items-center mt-4 w-full text-homegrey">
                              <div className="flex items-center gap-2">
                                <CiClock2 className="w-4 h-4" />
                                {newsItem?.reading_time && <span>{newsItem?.reading_time} min read</span>}
                              </div>
                              <span>{newsItem?.blog_date || ""}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <NewsLetter />
        </div>
      </div>
    </div>
  );
};

export default Blogs;
