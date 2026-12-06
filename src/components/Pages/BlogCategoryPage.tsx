"use client";
import Button from '@/components/CommonComponent/button';
import { Pagination } from 'antd';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import BlogCategoryHeader from '../OtherComponent/blogcategory/blogCategoryHeader';

const Category = ({ slug, results, blog, descripton, totalBlogs, currentPage }: any) => {
  
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const segments = pathname!.replace(/\/$/, '').split('/');
  const lastsegment = segments.pop();

  const [expandedSummary, setExpandedSummary] = useState<number | null>(null);

  const handlePageChange = (page: number) => {
    router.push(`${pathname}?page=${page}`);
  };

  // Scroll to top when blog data changes
  useEffect(() => {
    const scrollTimeout = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(scrollTimeout);
  }, [blog]);

  function truncateText(text: string, limit: number) {
    if (!text) return "";
    return text.length > limit ? text.substring(0, limit) + "..." : text;
  }

  return (
    <div className='relative'>
        <BlogCategoryHeader blogs={results} />

      <div className="w-full xl:w-[95%]  2xl:w-[80%] mx-auto px-4 bg-white ">

        {/* Breadcrumb */}
        <div className="mt-5 py-3 w-full border-b-2 border-lightblue">
          <div className="text-homegrey font-medium">
            <Link href={'/blog'}>Blog</Link>/<span className="text-pink capitalize">{lastsegment}</span>
          </div>
        </div>


        {/* Description */}
        {descripton?.description && (
          <div className="w-full leading-tight bg-lightblue text-[18px] text-homegrey p-4 md:p-10 mt-3 rounded-2xl">
            <div
              dangerouslySetInnerHTML={{ __html: descripton?.description || 'data not available' }}
            />
          </div>
        )}

        {/* Blogs list */}
        <div className="w-full mt-16">
          <div className="w-full border-b-2 border-lightblue pb-5">
            <h2 className="text-homeblack text-[38px]! font-bold">
              <span className="uppercase">{lastsegment}&nbsp;</span>- Blogs
            </h2>
          </div>
          <div className="flex mt-4 mb-16 justify-center flex-wrap gap-5">
            {blog && blog.length > 0 ? (
              blog.map((elem: any, i: number) => (
                <div key={i} className="relative border-2 border-lightblue hover:shadow-xl duration-300 sm:w-[45%] lg:w-[32%] pb-2 rounded-lg">
                  {/* Date */}
                  <div className="bg-pink absolute top-3 left-3 text-white text-[17px] font-medium rounded-lg py-1 px-4">
                    {elem?.blog_date ? (() => {
                      const date = new Date(elem.blog_date);
                      const day = String(date.getDate()).padStart(2, '0');
                      const month = date.toLocaleString('en-US', { month: 'short' });
                      const year = date.getFullYear();
                      return `${day} ${month}, ${year}`;
                    })() : ''}
                  </div>

                  {/* Category */}
                  <div className="text-blue font-medium px-3 py-1 w-fit absolute top-3 right-3 rounded-md bg-lightblue">
                    <Link href={`/blog/${elem?.category?.category_slug}`}>
                      <span>{elem?.category?.name || 'Uncategorized'}</span>
                    </Link>
                  </div>

                  {/* Image */}
                  {elem?.image && (
                    <Link href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`}>
                      <Image
                        src={elem?.image || ''}
                        unoptimized
                        alt={elem?.image_alt || "alt"}
                        height={218}
                        width={461}
                        className="rounded-lg max-h-[218px]"
                      />
                    </Link>
                  )}

                  {/* Title & Summary */}
                  <div className="p-4 flex flex-col gap-3 justify-between">
                    <Link href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`}>
                      <p className="font-bold text-homeblack text-[24px] leading-tight cursor-pointer">
                        {elem?.title}
                      </p>
                    </Link>
                    <p
                      className="text-homegrey leading-[21px] text-[18px] cursor-pointer"
                      onClick={() => setExpandedSummary(expandedSummary === i ? null : i)}
                    >
                      {expandedSummary === i ? elem?.summary : truncateText(elem?.summary, 60)}
                    </p>
                    <div>
                      <Button href={`/blog/${elem?.category?.category_slug}/${elem?.slug_link}`} content={'View'} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex justify-center items-center min-h-[50vh]">
                <div className="loader "></div>
              </div>
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mb-6">
          <Pagination
            current={currentPage}
            total={totalBlogs}
            pageSize={10}
            onChange={handlePageChange}
            showTotal={(total) => `Total ${total} blogs`}
          />
        </div>
      </div>
    </div>
  );
};

export default Category;
