
import React from 'react'
import Career from '@/components/Pages/Career'
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import { BASE_URL } from '@/util/api';
import Footer from '@/components/CommonComponent/footer'
import Header from '@/components/CommonComponent/header'
import Navbar from '@/components/CommonComponent/navbar'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import { StyledWrapper } from '@/components/Styled';
async function SchemaScript() {
    const metaData = await fetchMeta("thank-you-for-get-a-free-strategy-review")
    const schemaData = metaData?.scripts?.[0]?.content

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
        />
    )
}
async function getOtherData() {
    const res = await fetch(`${BASE_URL}other/thank-you-for-get-a-free-strategy-review/`,
        { cache: 'force-cache' }
    );
    if (!res.ok) {
        throw new Error('career data not found from others');
    }
    return res.json();
}

const Page = async () => {
    const apidata = await getOtherData();

    return (
        <>
            <Suspense fallback={null}>
                <SchemaScript />
            </Suspense>
            <Header />
            <DownNavbar />
            <Navbar />
            <div className='w-full bg-gradient-to-b from-[#F8FCFF] to-white border-b border-slate-200/80 py-12 px-4'>
                <div className='max-w-3xl mx-auto text-center'>
                    <h1 className='text-[32px] lg:text-[44px] font-extrabold text-[#333333] tracking-tight'>{apidata?.title || 'Thank You'}</h1>
                </div>
            </div>
            <StyledWrapper>
                <div className='min-h-screen px-6 xl:px-0 xl:w-[95%] 2xl:w-[78%] py-12 mx-auto' dangerouslySetInnerHTML={{ __html: apidata?.body }}>
                </div></StyledWrapper>
            <Footer />

        </>
    )
}
export default Page
export async function generateMetadata() {
    try {
        const metaData = await fetchMeta("thank-you-for-get-a-free-strategy-review");
        return {
            title: metaData?.title || '',
            description: metaData?.description || '',
            keywords: metaData?.keywords || '',

            openGraph: metaData?.openGraph
                ? {
                    type: metaData.openGraph.type || '',
                    title: metaData.openGraph.title || '',
                    description: metaData.openGraph.description || '',
                    url: metaData.openGraph.url || '',
                    siteName: metaData.openGraph.siteName || '',
                    images: metaData.openGraph.images?.map((image: any) => ({
                        url: image?.url || '',
                        width: parseInt(image?.width) || '',
                        height: parseInt(image?.height) || '',
                        alt: image?.alt || '',
                    })) || [],
                    locale: metaData.openGraph.locale || '',
                    authors: metaData.openGraph.authors || [],
                    publishedTime: metaData.openGraph.publishedTime || '',
                }
                : undefined,
            robots: {
                index: metaData?.robots?.index ?? false, // Default to true if not provided
                follow: metaData?.robots?.follow ?? false,
            },
            icons: metaData?.icons
                ? {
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
                    card: metaData.twitter.card || '',
                    title: metaData.twitter.title || '',
                    description: metaData.twitter.description || '',
                    creator: metaData.twitter.creator || '',
                    images: metaData.twitter.images || '',
                }
                : undefined,
            // alternates: {
            //   canonical: metaData?.openGraph?.url || '',
            // },
        };
    } catch (error) {
        // //console.error('Error fetching meta data:', error);
        return {
            title: 'W3era® | Performance Driven Digital Marketing Company',
            description: 'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
        };
    }
}
