"use client";

import Button from "@/components/CommonComponent/button";
import Image from "next/image";
import Link from "next/link";
import { FaLinkedin, FaTwitter, FaYoutube, FaUserCircle } from "react-icons/fa";
import { useState } from "react";

interface SingleAuthorType {
  name: string;
  slug: string;
  active_status: boolean;
  blog_count: number;
  expertise: any;
  certificate: any;
  blogs: any;
}

export default function SingleAuthorProfile(authorsData: any) {
  const [visibleBlogs, setVisibleBlogs] = useState(3);

  const loadMoreBlogs = () => {
    setVisibleBlogs((prevVisibleBlogs) => prevVisibleBlogs + 3);
  };

  const [expandedBlogs, setExpandedBlogs] = useState<Record<number, boolean>>(
    {}
  );

  const toggleExpand = (id: number) => {
    setExpandedBlogs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <div className="xl:w-[95%]  2xl:w-[80%] mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* 1. Hero Section */}
        <section className="bg-linear-to-r/srgb from-[#dbeef8] to-indigo-50 shadow-2xl rounded-xl p-8 mb-16">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 shadow-2xl flex items-center justify-center bg-white">
              {authorsData?.authorsData?.profile_image ? (
                <Image
                  src={authorsData.authorsData.profile_image}
                  alt={
                    authorsData?.authorsData?.image_alt ||
                    authorsData?.authorsData?.name ||
                    "Author Profile"
                  }
                  width={192}
                  height={192}
                  className="object-cover w-full h-full bg-white"
                  priority
                />
              ) : (
                <FaUserCircle className="w-full h-full text-gray-300" />
              )}
            </div>
            <div className="flex-1">
              <h1 className="text-[24px] font-bold text-[#333333] mb-5 ">
                {authorsData?.authorsData?.name} |{" "}
                {authorsData?.authorsData?.designation}{" "}
                <span className="text-[#F13662]">at W3era</span>
              </h1>
              <div
                className="text-lg text-gray-600 mb-6"
                dangerouslySetInnerHTML={{
                  __html:
                    typeof authorsData?.authorsData?.description === "string"
                      ? authorsData?.authorsData?.description
                      : "",
                }}
              />

              <div className="flex gap-4">
                {authorsData?.authorsData?.linkedin && (
                  <a
                    href={authorsData?.authorsData?.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0073B2] hover:text-[#46ace4]"
                  >
                    <FaLinkedin size={24} />
                  </a>
                )}
                {authorsData?.authorsData?.twitter && (
                  <a
                    href={authorsData?.authorsData?.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-600"
                  >
                    <FaTwitter size={24} />
                  </a>
                )}
                {authorsData?.authorsData?.youtube && (
                  <a
                    href={authorsData?.authorsData?.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaYoutube size={24} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Section */}
        {authorsData.authorsData.about_section && (
          <section className="mb-16">
            <div
              className="about-content prose max-w-none [&_h2]:text-2xl [&_h2]:leading-8! [&_h2]:font-bold [&_h2]:text-[#333333] [&_h2]:mb-2 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-gray-200
                  [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-2 [&_li]:text-gray-700"
              dangerouslySetInnerHTML={{
                __html:
                  typeof authorsData.authorsData.about_section === "string"
                    ? authorsData.authorsData.about_section
                    : "",
              }}
            />
          </section>
        )}

        {/* 3. Areas of Expertise */}
        {authorsData.authorsData.expertise?.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-[#333333] mb-8 pb-2 border-b border-gray-200">
              Areas of Expertise
            </h2>
            <div className="flex flex-wrap gap-3">
              {authorsData.authorsData.expertise.map((exp: any) => (
                <Link
                  href={exp.link || "#"}
                  key={exp.title}
                  className="px-4 py-2 bg-white border border-gray-200 cursor-pointer rounded-full text-sm font-medium hover:text-[#1090D0] transition-colors"
                >
                  {exp.title}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 4. Blog Section */}
        {authorsData.authorsData.blogs?.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-[#333333] mb-6 pb-2 border-b border-gray-200">
              Articles & Insights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {authorsData.authorsData.blogs
                .slice(0, visibleBlogs)
                .map((blog: any) => (
                  <div
                    key={blog.id}
                    className="bg-white p-7 rounded-lg shadow-lg hover:shadow-xl transition-shadow group"
                  >
                    <div className="aspect-video relative rounded mb-4 overflow-hidden bg-gray-100">
                      <Link
                        href={`/blog/${blog.category?.category_slug}/${blog.slug_link}`}
                      >
                        {blog.image ? (
                          <Image
                            src={blog.image}
                            alt={blog.image_alt || blog.title || "Blog article"}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 48vw"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            No image available
                          </div>
                        )}
                      </Link>
                    </div>
                    <Link href={`/blog/${blog.category?.category_slug}`}>
                        <span className=" text-[#F13662] px-2 py-1 rounded font-semibold">
                          {blog.category?.name}
                        </span>
                      </Link>
                    <h3 className="font-bold text-lg my-2 group-hover:text-[#1090D0]">
                      <Link
                        href={`/blog/${blog.category?.category_slug}/${blog.slug_link}`}
                      >
                        {blog.title}
                      </Link>
                    </h3>
                    <p
                      onClick={() => toggleExpand(blog.id)}
                      className={`text-homegrey text-[1rem] mb-3 cursor-pointer transition-all duration-200 ${
                        expandedBlogs[blog.id] ? "" : "line-clamp-2"
                      }`}
                      title="Click to expand"
                    >
                      {blog.summary}
                    </p>

                    <div className="flex justify-between items-center text-[0.9rem] font-normal text-homeblack">
                      <span className="text-homeblack">
                        {new Date(blog.blog_date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                     
                    </div>
                  </div>
                ))}
            </div>

            {visibleBlogs < authorsData.authorsData.blogs.length && (
              <div className="mt-8 flex justify-center">
                <div className="" onClick={loadMoreBlogs}>
                  <Button content={"Load More Articles"} />
                </div>
              </div>
            )}

            {/* <div className="mt-2 text-center text-normal text-gray-500">
              Showing{" "}
              {Math.min(visibleBlogs, authorsData.authorsData.blogs.length)} of{" "}
              {authorsData.authorsData.blogs.length} articles
            </div> */}
          </section>
        )}

        {/* 5. Certifications */}
        {authorsData.authorsData.certificate?.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-[#333333] mb-6 pb-2 border-b border-gray-200">
              Certifications & Achievements
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {authorsData.authorsData.certificate?.map(
                (cert: any, index: number) => (
                  <div
                    key={index}
                    className="bg-white p-4 rounded-lg border border-gray-200 text-center hover:scale-105 duration-150"
                  >
                    <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg
                        className="w-6 h-6 text-[#1090D0]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </div>
                    <p className="text-sm font-medium">{cert.title}</p>
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* 8. Connect Section */}
        <section className="bg-linear-to-r/srgb from-blue-50 to-indigo-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-[#333333] mb-10 text-center">
            Connect with {authorsData.authorsData.name}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button target="_blank" href={
                "https://meetings.hubspot.com/sakshi-jass?uuid=ae684c90-b22d-4aed-a972-4de20bef7f87"
              } content="Book A Consultation" />
            {authorsData.authorsData.linkedin && (
              <span className="inline-block"><Button href={authorsData.authorsData.linkedin} target="_blank" rel="noopener noreferrer" content="Follow on LinkedIn" /></span>
            )}
            {/* <Link href="#" target="_blank" className="inline-block">
              <Button content="Invite to Speak" />
            </Link> */}
            <Button target="_blank" aria-label="Go to contact Page" title="Go to contact Page" href={"/contact-us"} content="Let's Collaborate" />
          </div>
        </section>
      </div>
    </>
  );
}
