import { Metadata } from 'next';
import React, { Suspense } from 'react'
import { fetchMeta } from "@/app/action";
import Header from "@/components/CommonComponent/header";
import Navbar from "@/components/CommonComponent/navbar";
import DownNavbar from "@/components/CommonComponent/DownNavbar";
import DeferredFooter from "@/components/CommonComponent/DeferredFooter";
import EmpSlider from "@/components/CommonComponent/employees/page";
import { getStaticEndpoint } from "@/lib/static-data";
const banner_data: any = {
    heading: "Work, Grow, and Thrive with Us!",
    description: "At W3era, we believe that a positive work environment fuels creativity, collaboration, and growth. Our culture is built on innovation, teamwork, and a passion for delivering excellence.",
}
async function getHomeData() {
    return getStaticEndpoint("home/").catch(() => null);
}
async function SchemaScript() {
    const metaData = await fetchMeta("meet-our-team")
    const schemaData = metaData?.scripts?.[0]?.content
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
        />
    )
}
const MeetOurTeam = async () => {
    const apidata = await getHomeData();    
    return (
        <>
            <Suspense fallback={null}>
                {/* <SchemaScript /> */}
            </Suspense>
            <Header />
            <DownNavbar />
            <Navbar />
            <div className='flex justify-start w-full h-fit meetourteam-bg 2xl:pt-28 2xl:pb-52 py-20'>
                <div className='mx-auto xl:w-[95%] 2xl:w-[80%] w-full px-6 flex flex-col justify-start z-10'>
                    <div className='flex flex-col py-4 md:py-10 gap-7 max-w-2xl text-white'>
                        <h1 className='leading-none xl:leading-[55px] font-bold!'>{banner_data?.heading}</h1>
                        <p>{banner_data?.description}</p>
                    </div>
                    <a href="/career" className='text-white inline-block w-fit px-6 py-2 text-xl border-2 border-white hover:rounded-lg transition-all duration-300'>Search For Job</a>
                </div>
            </div>
            <div className='flex items-center justify-center py-20'>
                <div className='flex flex-col items-center justify-center max-w-4xl text-center text-black gap-4'>
                    <span className='text-base font-medium uppercase tracking-wide'>OUR TEAM</span>
                    <h2 className='font-bold! text-2xl md:text-3xl text-gray-900'>Meet the W3era team</h2>
                    <p className='text-homegrey text-lg md:text-xl'>Get to know the passionate experts behind our success. Meet the team dedicated to innovation and excellence.</p>
                </div>
            </div>
            <div className='mb-20'>
                <EmpSlider emp_data={apidata?.ouremployees} />
            </div>
            <DeferredFooter />
        </>
    )
}
export default MeetOurTeam
export async function generateMetadata(): Promise<Metadata> {
    try {
        const metaData = await fetchMeta("meet-our-team");
        return {
            title: metaData?.title || 'W3era® | Performance Driven Digital Marketing Company',
            description: metaData?.description || 'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
            keywords: metaData?.keywords || '',
            openGraph: metaData?.openGraph
                ? {
                    type: metaData.openGraph.type,
                    title: metaData.openGraph.title,
                    description: metaData.openGraph.description,
                    url: metaData.openGraph.url,
                    siteName: metaData.openGraph.siteName,
                    images: metaData.openGraph.images?.map((image: any) => ({
                        url: image?.url,
                        width: parseInt(image?.width),
                        height: parseInt(image?.height),
                        alt: image?.alt,
                    })),
                    locale: metaData.openGraph.locale,
                    authors: metaData.openGraph.authors || [],
                    publishedTime: metaData.openGraph.publishedTime || '',
                }
                : undefined,
            robots: {
                index: metaData?.robots?.index ?? false,
                follow: metaData?.robots?.follow ?? false,
            },
            icons: metaData?.icons
                ?
                {
                    // icon: metaData.icons.icon,
                    icon: [
                        {
                            url: metaData.icons.icon,
                            sizes: "32x32",
                            type: "image/png",
                        },
                        {
                            url: metaData.icons.icon,
                            sizes: "192x192",
                            type: "image/png",
                        },
                    ],
                    shortcut: metaData.icons.shortcut,
                    apple: metaData.icons.apple,
                    // other: [
                    //   {
                    //     rel: "msapplication-TileImage",
                    //     url: metaData.icons.apple,
                    //   },
                    // ],
                }
                : undefined,
            twitter: metaData?.twitter
                ? {
                    card: metaData.twitter.card,
                    title: metaData.twitter.title,
                    description: metaData.twitter.description,
                    creator: metaData.twitter.creator,
                    images: metaData.twitter.images,
                }
                : undefined,
        };
    }
    catch (error) {
        // //console.error('Error fetching meta data:', error);
        return {
            title: 'W3era® | Performance Driven Digital Marketing Company',
            description: 'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
        };
    }
}
