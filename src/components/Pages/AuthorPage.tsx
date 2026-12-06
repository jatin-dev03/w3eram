"use client";
import Image from "next/image";
import React, { useState } from "react";
import { FaLinkedin, FaFileAlt, FaUserCircle } from "react-icons/fa";
import Link from "next/link";
import Button from "@/components/CommonComponent/button";
import { MdWifiCalling3 } from "react-icons/md";
import { Useapi } from "@/helpers/apiContext";
import { AnimatePresence, motion } from "framer-motion";

const Authors = ({ authors }: any) => {
  // console.log(authors,"rrr")

  const { basic_details } = Useapi();

  return (
    <div className="xl:w-[95%]  2xl:w-[80%] mx-auto mt-10 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-[#333333] mb-10">
          Meet the Experts Behind{" "}
          <span className="text-[#F13662]">W3era&apos;s Insights</span>
        </h1>
        <p className="text-xl text-[#686868] mx-auto">
          Our content is led by seasoned digital marketing professionals,
          strategists, and industry specialists who don&apos;t just write—they
          execute, test, and deliver real results. Each author brings unique
          expertise, practical knowledge, and years of hands-on experience
          across SEO, paid advertising, content strategy, data analytics, and
          more. Explore our team of authors and learn from thought leaders
          driving successful campaigns for businesses worldwide.
        </p>
      </div>

      {/* Authors Grid */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#333333]">
          Our Content Leaders & Contributors
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author: any) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      </section>

      {/* Why Authors Matter Section */}
      <section className="mb-20  p-8 rounded-xl">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#333333]">
          Why Our Authors Matter
        </h2>
        <p className="text-lg text-[#686868] text-center mx-auto">
          Unlike generic contributors, every article on W3era is written or
          reviewed by professionals actively managing live campaigns. Our team
          operates across 3,500+ global projects, blending data, strategy, and
          AI to deliver content that&apos;s not only insightful but also
          actionable. We follow strict editorial guidelines, fact-checking
          processes, and performance-focused thinking—ensuring that every
          article, guide, and case study reflects real-world value.
        </p>
      </section>

      {/* What You'll Learn Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-10 text-[#333333]">
          What You&apos;ll Learn from Our Authors
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningPoints.map((point, index) => (
            <div
              key={index}
              className="bg-white py-12 px-12 rounded-lg shadow-lg hover:text-[#1090D0]  hover:shadow-md transition-shadow"
            >
              <p className="text-lg font-medium  text-[#1090D0] ">{point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Connect Section */}
      <section className="text-center bg-linear-to-r/srgb from-blue-50 to-indigo-50 p-12 rounded-xl">
        <h2 className="text-3xl font-bold mb-6 text-[#333333]">
          Want to Connect with an Author?
        </h2>
        <p className="text-xl text-gray-600 mb-8 mx-auto">
          Have questions about a specific topic? Want to collaborate, invite an
          author for a webinar, or seek consulting? Reach out to our content and
          strategy team—we&apos;re happy to share deeper insights and real
          solutions.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="mr-5 hidden sm:flex  bg-pinkdarker  items-center justify-center px-2 w-[50px] h-[50px] py-[8px] 2xl:py-3 text-white bg-pink hover:bg-pinkdarker rounded-full transition duration-300">
            <span
              className="font-semibold text-[24px]"
              style={{
                animation: " 0.5s ease-in-out infinite",
                display: "inline-block",
              }}
            >
              <Link
                href={`tel:${
                  basic_details?.basic_details[0]
                    ? basic_details?.basic_details[0]?.country === "US"
                      ? basic_details?.basic_details[0]?.us_number || ""
                      : basic_details?.basic_details[0]?.phonenumber || ""
                    : ""
                }`}
                aria-label="Talk To our Team"
                title="Talk To our Team"
              >
                <MdWifiCalling3 />
              </Link>
            </span>
          </button>

          <Button href={"/get-a-free-quote"} content={"Get A Proposal Now"} />
        </div>
      </section>
    </div>
  );
};

const AuthorCard = ({ author }: { author: any }) => {
  const [showFullBio, setShowFullBio] = useState(false);
  const toggleBio = () => setShowFullBio(!showFullBio);

  const cleanText = (html: string) => {
    // First decode HTML entities
    const decoded = html
      .replace(/&nbsp;/g, " ")
      .replace(/&rsquo;/g, "'")
      .replace(/&lsquo;/g, "'")
      .replace(/&rdquo;/g, '"')
      .replace(/&ldquo;/g, '"')
      .replace(/&amp;/g, "&");

    // Then remove any remaining HTML tags
    return decoded.replace(/<[^>]*>/g, "");
  };

  const bioText = cleanText(author.description || "");
  const truncatedBio = bioText.slice(0, 100);

  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
      <div className="p-6 group">
        <div className="flex flex-col items-center mb-4">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 shadow-lg mb-4 flex items-center justify-center bg-gray-100">
            {author.profile_image ? (
              <Image
                src={author.profile_image}
                alt={author.image_alt || author.name || "Author"}
                width={128}
                height={128}
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <FaUserCircle className="w-full h-full text-gray-400 p-2" />
            )}
          </div>
          <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 group-hover:text-[#1090D0] transition-colors">
            <a href={`/authors/${author.slug}`}>{author.name}</a>
          </h3>
          <p className="text-blue-600  font-normal">{author.designation}</p>
        </div>

        <div className="mb-4 relative">
          <AnimatePresence initial={false}>
            <motion.div
              key={showFullBio ? "full" : "truncated"}
              initial={{ height: showFullBio ? 0 : "auto" }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="text-homegrey text-left text-[1rem]">
                {showFullBio ? bioText : truncatedBio}
                {bioText.length > 100 && !showFullBio && "..."}
              </p>
            </motion.div>
          </AnimatePresence>

          {bioText.length > 100 && (
            <motion.button
              onClick={toggleBio}
              className="text-[#EF1649] font-medium  mt-1 inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {showFullBio ? "Show less" : "Read more"}
            </motion.button>
          )}
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-gray-500">
            <FaFileAlt className="mr-2" />
            <span>{author.blog_count} articles</span>
          </div>
          <a
            href={author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-800 transition-colors"
          >
            <FaLinkedin size={20} className="text-[#0073B2] " />
          </a>
        </div>
        <motion.a
          href={`/authors/${author.slug}`}
          className="block w-full text-center px-4 py-2 text-[#1090D0] font-medium rounded-lg hover:bg-blue-100 transition-colors duration-300"
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
        >
          View Profile
        </motion.a>
      </div>
    </div>
  );
};

const learningPoints = [
  "Proven SEO Strategies for Fast Growth",
  "Google Ads & Budget Optimization Techniques",
  "Ecommerce & Lead Gen Funnel Tactics",
  "Content Marketing & AI-Powered SEO",
  "CRO, Analytics, and Real Campaign Results",
  "Industry-Specific Digital Marketing Tips",
];

export default Authors;
