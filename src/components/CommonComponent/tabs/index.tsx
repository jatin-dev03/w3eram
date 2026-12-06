'use client'

import { useState } from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { GoArrowUpRight } from 'react-icons/go'

const truncateText = (text: string, limit: number) =>
    text.length > limit ? text.slice(0, limit) + '...' : text

const splitStringByLastWords = (text: string, numOfWords: number) => {
    const words = text.split(' ')
    if (numOfWords >= words.length) {
        return { first: '', second: text }
    }
    const splitIndex = words.length - numOfWords
    const firstPart = words.slice(0, splitIndex).join(' ')
    const secondPart = words.slice(splitIndex).join(' ')
    return { first: firstPart, second: secondPart }
}

const ctaClasses =
    'text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300'

const CTAContent = ({ content }: { content: string }) => (
    <>
        <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
            <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
        </span>
        <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
            {content}
        </span>
    </>
)

const Card = ({ elem, activeTab }: { elem: any, activeTab: 'blogs' | 'news' }) => {
    const postUrl = activeTab === 'blogs'
        ? `/blog/${elem?.category?.category_slug}/${elem?.slug_link}`
        : `/news/${elem?.category?.category_slug || ''}/${elem?.slug_link}`
    
    const categoryUrl = activeTab === 'blogs'
        ? `/blog/${elem?.category?.category_slug}`
        : `/news/${elem?.category?.category_slug || ''}`

    return (
        <div className="relative flex flex-col h-full bg-white border-2 border-lightblue hover:border-pink/40 hover:shadow-xl duration-300 rounded-2xl overflow-hidden w-full group">
            <div className="bg-pinkdarker absolute top-3 left-3 text-white text-[14px] lg:text-[15px] font-medium rounded-lg py-1 px-3 z-10 shadow">
                {elem?.blog_date ? (() => {
                    const date = new Date(elem.blog_date)
                    const day = String(date.getDate()).padStart(2, '0')
                    const month = date.toLocaleString('en-US', { month: 'short' })
                    const year = date.getFullYear()
                    return `${day} ${month}, ${year}`
                })() : ''}
            </div>

            <div className="text-bluedarker font-medium text-[13px] lg:text-[14px] px-3 py-1 w-fit absolute top-3 right-3 rounded-md bg-white shadow-md z-10 hover:text-pink transition-colors">
                <Link href={categoryUrl}>
                    <span>{elem?.category?.name || 'Uncategorized'}</span>
                </Link>
            </div>

            <div className="relative w-full h-[220px] bg-slate-50 overflow-hidden">
                {elem?.image && (
                    <Link href={postUrl} className="block w-full h-full">
                        <Image
                            src={elem.image}
                            alt={elem?.image_alt || elem?.title || 'thumbnail'}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 duration-300"
                        />
                    </Link>
                )}
            </div>

            <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-2">
                    <h3 className="font-bold text-homeblack text-[18px] lg:text-[20px] 2xl:text-[22px] leading-snug cursor-pointer line-clamp-2 group-hover:text-pink transition-colors">
                        <Link href={postUrl}>
                            {elem?.title}
                        </Link>
                    </h3>

                    {elem?.summary && (
                        <p className="text-homegrey text-[15px] leading-relaxed line-clamp-2">
                            {elem.summary}
                        </p>
                    )}
                </div>

                <div className="pt-2 flex justify-start">
                    <div className="w-fit">
                        <Link href={postUrl} className={`${ctaClasses} !mb-0`}>
                            <CTAContent content="View" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

type BlogNewsTabsProps = {
    blogs?: any[]
    news?: any[]
    tab?: 'blogs' | 'news'
}

export default function BlogNewsTabs({ blogs = [], news = [], tab }: BlogNewsTabsProps) {
    const [activeTab, setActiveTab] = useState<'blogs' | 'news'>('blogs')
    
    const blogHead = splitStringByLastWords('Latest Blog Posts & Industry Insights', 2)
    const newsHead = splitStringByLastWords('Search Marketing News & Trends', 3)
   

    return (
        <div className="w-full px-4 mx-auto py-10 lg:py-10 xl:w-[95%] 2xl:w-[80%]">
            <div className="flex justify-center gap-6 mb-7"> 
                <button
                    onClick={() => setActiveTab('blogs')}
                    className={`xl:px-8 lg:px-5 px-2  py-2 rounded-md text-lg font-semibold border transition-all ${activeTab === 'blogs'
                        ? 'bg-pink text-white border-pink shadow-lg'
                        : 'bg-white border-homegrey text-homegrey hover:bg-pink hover:text-white'
                        }`}
                >
                    Blogs
                </button>
               {tab!=="news" && (
                 <button
                    onClick={() => setActiveTab('news')}
                    className={`xl:px-8 lg:px-5 px-2  py-2 rounded-md text-lg font-semibold border transition-all ${activeTab === 'news'
                        ? 'bg-pink text-white border-pink shadow-lg'
                        : 'bg-white border-homegrey text-homegrey hover:bg-pink hover:text-white'
                        }`}
                >
                    News
                </button>
               )

               }
            </div>
            {activeTab === "blogs" &&
                <>
                    <h2 className="  text-homeblack font-bold text-center my-4">
                        {blogHead?.first} <span className="text-pink">{blogHead?.second}</span>
                    </h2>
                    <p className="text-homegrey text-[16px] lg:text-[18px] text-center">
                        Stay ahead of Search marketing trends with expert blogs, case studies, and in-depth guides on SEO, PPC, content marketing, and more.
                    </p></>
            }
            {activeTab === "news" &&
                <>
                    <h2 className="  text-homeblack font-bold text-center my-4">
                        {newsHead?.first} <span className="text-pink">{newsHead?.second}</span>
                    </h2>
                    <p className="text-homegrey text-[16px] lg:text-[18px] text-center">
                        Stay updated with industry movements, and actionable news covering SEO, PPC, content strategy, emerging platforms, and marketing innovation.
                    </p></>
            }

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 mt-8">
              {(activeTab === 'blogs' ? blogs : news).slice(0, 3).map((item, i) => (
                <Card key={i} elem={item} activeTab={activeTab} />
              ))}
            </div>


            <div className="w-full mt-10 flex justify-center items-center">
                <div className="w-fit">
                    <Link href={activeTab === 'blogs' ? '/blog' : '/news'} className={ctaClasses}>
                        <CTAContent content={`View All ${activeTab === 'blogs' ? 'Blogs' : 'News'}`} />
                    </Link>
                </div>
            </div>
        </div>
    )
}
