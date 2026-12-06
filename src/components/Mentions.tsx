"use client"
import Navbar from '@/components/CommonComponent/navbar'
import Image from 'next/image'
import Revenue from '@/components/CommonComponent/revenue'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation';
import Blogs from '@/components/CommonComponent/blogs'
import React from 'react'
import QuickLinks from '@/components/serviceComponent/quickLinks'
import Faq from '@/components/Home/faqComp'
import Button from '@/components/CommonComponent/button'
import MarketingServices from '@/components/serviceComponent/marketingServices'
import TrustedPartner from '@/components/CommonComponent/trustedPartner'
import CluthRating from '@/components/serviceComponent/cluthRating'
import CommonBanner from '@/components/CommonComponent/Common-Banner'
import { motion, AnimatePresence } from 'framer-motion'
import Packages from '@/components/CommonComponent/Packages/index'
import Link from 'next/link'
// import Other from '@/componentsPage'
import CustomerChoose from '@/components/CommonComponent/CustomerChoose';
import { StyledWrapper } from '@/components/Styled'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import { IoArrowDown } from 'react-icons/io5';
import Data from '@/components/Json/Data.json'
import axios from 'axios'
import { BASE_URL } from '@/util/api'
import BlogNewsTabs from '@/components/CommonComponent/tabs'
const Mentions = ({ result, cluth }: any) => {
    const [data, setdata] = useState<any>()
    
    const pathname = usePathname();
    const segments = pathname!.replace(/\/$/, '').split('/');
    const [isOpen, setIsOpen] = useState(true);
    const [isLearnOpen, setIsLearnOpen] = useState(false);
    const [clients, setclients] = useState<any>()
    const [err, seterr] = useState<any>(false)
    const [quicklinks, setquicklinks] = useState<any>()
const [mentions, setMentions] = useState<any[]>([]);
const [mentionBlogs, setMentionBlogs] = useState<any[]>([]);
const [mentionNews, setMentionNews] = useState<any[]>([]);

const fetchMentions = async () => {
  try {
    const response = await axios.get(`${BASE_URL}mention-data/`);
    const mentionData = response.data; // ✅ renamed to avoid mixing with existing 'data'
    console.log("Fetched mention data:", mentionData);
    // ✅ set each part separately
    setMentions(mentionData?.mention || []);
    setMentionBlogs(mentionData?.blog || []);
    setMentionNews(mentionData?.news || []);
  } catch (error) {
    console.error("Error fetching mentions:", error);
  }
};

useEffect(() => {
  fetchMentions();
}, []);

    const fetchclients = async () => {
        try {
            const response1 = await axios.get(`${BASE_URL}our-clients/`);
            setclients(response1?.data?.client[0])
        } catch (error: any) {
            // console.log('clients  error', error);
        }
    };

    useEffect(() => {
        setdata(result?.data)
        fetchclients()
    }, [result])

    const [path_name, setPathName] = useState('');
    const [headings, setHeadings] = useState<any>([]);

    const scrollToSection = (targetId: string) => {
        setTimeout(() => {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center' // Ensures it scrolls to the exact position
                });
                // Optionally highlight the section briefly after scroll
                targetElement.classList.add('highlight');
                setTimeout(() => {
                    targetElement.classList.remove('highlight');
                }, 1500); // Remove highlight after 1.5 sec
            }
        }, 100); // Small delay to ensure the element is available
    };

    useEffect(() => {
        setPathName(window.location.href);

        // Collect all non-null descriptions
        const descriptionsWithKeys = [
            { key: "aboutservice", description: data?.aboutservice?.description },  
            { key: "contentsection1", description: data?.contentsection1?.description },
            { key: "contentsection2", description: data?.contentsection2?.description },
            { key: "contentsection3", description: data?.contentsection3?.description },
        ].filter(item => item.description); // Remove empty descriptions

        if (descriptionsWithKeys.length > 0) {
            const extractedHeadings: any[] = [];

            descriptionsWithKeys.forEach(({ key, description }) => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(description, "text/html");
                const headingElements = doc.querySelectorAll("h2, h3");

                const sectionHeadings = Array.from(headingElements).map((heading: any) => {
                    let text = heading.innerText.trim(); // Trim spaces
                    if (!text) return null; // Skip if no text

                    // Generate a unique slug by adding the section key
                    const slug = `${key}-${text}`
                        .toLowerCase()
                        .replace(/\s+/g, '-') // Replace spaces with dashes
                        .replace(/[^\w-]+/g, '') // Remove special characters
                        .replace(/^-+|-+$/g, ''); // Remove leading/trailing dashes

                    if (!slug) return null; // Ensure slug is not empty

                    heading.id = slug;
                    heading.classList.add(slug); // Add class for better targeting
                    return { id: slug, text, tag: heading.tagName };
                }).filter(Boolean); // Remove null values
                extractedHeadings.push(...sectionHeadings);
                // Update the description content (optional)
                data[key].description = doc.body.innerHTML;
            });
            setHeadings(extractedHeadings);
        }
    }, [
        data?.contentsection1?.description,
        data?.contentsection2?.description,
        data?.contentsection3?.description,
        data?.aboutservice?.description
    ]);

    const toggleVisibility = () => {
        setIsOpen(!isOpen);
    };
    if (err) {
        return (<div className='w-full'>
            {/* <Header /> */}
            <DownNavbar />
            <Navbar />
            <div className='w-full flex justify-center items-center bg-lightblue'>
                <div className='flex flex-col justify-center items-center max-h-[500px] xl:w-[95%]  2xl:w-[75%] px-6 mx-auto'>
                    {/* Ensure the image path is correct */}
                    <Link href={'/'}>
                        <Image src='/images/loader.gif' height={500} width={500} alt='Loading Animation' />
                    </Link>
                    <p className='text-[48px] font-extrabold  text-center mt-6 drop-shadow-lg'>
                        404 Page Not Found
                    </p>
                    <div className='mt-8 pb-24 flex gap-4'>
                        <Button href="/" content='Home' />
                        <Button href="/blog" content='Blog' />
                    </div>
                </div>
            </div>
        </div>)
    }
    return (
      <>
        <div >
            
                <div>
                
                        <div className=''>
                                <CommonBanner
                                    status="true"
                                    title="Mentions & Media Highlights: Where W3era’s Expertise Meets Global Recognition"
                                    description="<b>Our work doesn’t just deliver results — it earns attention</b>. </br>At <b>W3era</b>, we’re proud to be featured by leading marketing and technology platforms that recognize our expertise, innovation, and data-driven success."
                                    image="/images/mentions.webp"
                                    btntext="Contact Us"
                                    btnlink="contact-us/"
                                    image_alt="Digital Marketing Growth Banner"
                                />

                            <div>
                                <h2 className='text-homeblack text-center mt-10 text-3xl font-bold'>
                                    Our Valued Clients
                                </h2>
                            </div>
                            <div className='flex my-8 gap-4 border-b border-slate-200 py-10 justify-center xl:flex-nowrap flex-wrap'>
                                {
                                    clients?.client_list?.slice(0, 6).map((elem: any, i: number) => {
                                        return (
                                            <div key={i} className="flex w-[145px] xl:w-[165px]  h-[120px] p-6 group sm:size-[181px] justify-center items-center border border-slate-100 rounded-sm">
                                                <Image
                                                    src={elem?.image}
                                                    alt={elem?.image_alt}
                                                    height={95}
                                                    width={160}
                                                    className="grayscale  md:max-w-[160px] group-hover:grayscale-0 transition duration-100 ease-in-out"
                                                />
                                            </div>
                                        )
                                    })
                                }
                            </div>

                            {
                                data?.aboutservice?.title || data?.aboutservice?.subtitle || data?.aboutservice?.description ? (
                                    <div className='bg-white mt-12 mb-8 flex xl:w-[95%]  2xl:w-[80%] px-4  mx-auto'>
                                        <div className='md:w-2/3'>
                                            <h2 className='text-homeblack  text-center font-bold '>
                                                {data?.aboutservice?.title || ''}
                                            </h2>
                                            <div className='flex justify-between mt-6 items-start lg:gap-16'>
                                                {data?.aboutservice?.image && (
                                                    <div className=' hidden bg-blue rounded-xl py-3  lg:block min-w-[477px]'>
                                                        <Image
                                                            src={data?.aboutservice?.image || ''}
                                                            height={300}
                                                            width={545}
                                                            alt={data?.aboutservice?.image_alt}
                                                            className='max-h-[300px]'
                                                        />
                                                    </div>
                                                )}
                                                <StyledWrapper>
                                                    <div className='w-full '>
                                                        <h3 className='text-homeblack text-[18px] lg:text-[20px] font-semibold leading-[29px]'>
                                                            {data?.aboutservice?.subtitle || ''}
                                                        </h3>
                                                        <div
                                                            className='text-homegrey  text-[18px] mt-4'
                                                            dangerouslySetInnerHTML={{ __html: data?.aboutservice?.description ?? '' }}
                                                        />
                                                    </div>
                                                </StyledWrapper>
                                            </div>
                                        </div>
                                    </div>
                                ) : null
                            }
                                 <div className='w-full mx-auto xl:w-[95%]  2xl:w-[80%] flex  gap-4 px-6  py-12'>
                                     <StyledWrapper>
                                    <div
                                        className=""
                                        dangerouslySetInnerHTML={{
                                        __html:
                                            `
                                            <section>
                                            <h2 class="text-2xl font-bold mb-4 text-gray-900">
                                                Who We Are: The Agency Behind the Mentions
                                            </h2>
                                            <p class="text-gray-700 mb-4 leading-relaxed">
                                                W3era is a full-service search engine marketing agency dedicated to helping businesses grow through intelligent SEO, PPC, and AI-powered marketing strategies.
                                            </p>
                                            <p class="text-gray-700 mt-4 leading-relaxed">
                                                Our approach blends <b>creativity, technology, and analytics</b> to build measurable success stories. Over the years, we’ve become trusted voices in conversations about <b>SEO trends, AI marketing, content intelligence, and online brand strategy</b> — which has earned us mentions across major media and industry publications.
                                            </p>
                                            </section>
                                            `,
                                        }}
                                    />
                                    </StyledWrapper>
                                </div>
                    <div className='w-full mx-auto xl:w-[95%]  2xl:w-[80%] flex  gap-4 px-6  py-12'>

                                     <StyledWrapper>
                                              <section>
                                                      <div className="leading-tight w-full rounded-lg text-textGrey text-[18px]">
                                                              <h2 className="text-gray-700 mb-4 leading-relaxed">
                                                            As Seen In Leading Marketing & Technology Platforms Worldwide
                                                        </h2>
                                                        <div className="flex justify-between items-center w-full text-black">
                                                          <p className="text-[20px] pb-1 text-homeblack font-medium mb-4">
                                                            We’ve been featured on top platforms like:
                                                          </p>
                                                        </div>
                                                          <AnimatePresence>
                                                                <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: "auto", opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                transition={{ duration: 0.3 }}
                                                                className="max-h-[90vh] overflow-y-auto"
                                                                >
                                                                <ul className="list-disc list-inside space-y-2">
                                                                    {mentions.map((item: any, index: number) => (
                                                                        <li key={item.id}>
                                                                        <motion.a
                                                                            href={`/mentions/${item.slug}/`}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            className="hover:text-blue cursor-pointer text-[16px]"
                                                                            initial={{ opacity: 0 }}
                                                                            animate={{ opacity: 1 }}
                                                                            exit={{ opacity: 0 }}
                                                                            transition={{ delay: index * 0.1, duration: 0.3 }}
                                                                        >
                                                                            {item.title}
                                                                        </motion.a>
                                                                        </li>
                                                                    ))}
                                                                    </ul>

                                                                </motion.div>
                                                            
                                                            </AnimatePresence>
                                                               <p className="text-gray-700 leading-relaxed mt-4">
                                                            These mentions highlight our insights on SEO, content optimization, and digital growth.
                                                          </p>
                                                      </div>
                                                    </section>
                                    </StyledWrapper>
                                </div>

                                <div className='w-full mx-auto xl:w-[95%] 2xl:w-[80%] flex gap-4 px-6  py-12'>
                                     <StyledWrapper>
                                    <div
                                        className=""
                                        dangerouslySetInnerHTML={{
                                        __html:
                                            `<section>
                                            <h2 class="text-2xl font-bold mb-4 text-gray-900">
                                                Press Mentions & Publications That Amplify Our Digital Voice
                                            </h2>
                                            <p class="text-gray-700 mb-4 leading-relaxed">
                                                From industry interviews to research-based features, our experts are frequently quoted across global marketing outlets.
                                            </p>
                                            <p class="text-gray-700 mt-4 leading-relaxed">
                                                We share insights on <b>AI SEO, local marketing</b>, and <b>content innovation</b> that drive measurable results.
                                            </p>
                                            </section>`,
                                        }}
                                    />
                                    </StyledWrapper>
                                </div>

                            <div className='w-full bg-blue py-10 text-white  lg:py-16'>
                                <div className=' md:w-[75%] mx-auto xl:w-[50%]'>
                                    <p className='text-[22px] md:text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]'>Get A Top Rank on Google Search Results,
                                        Qualified Leads and Increased Sales
                                    </p>
                                    <div className='flex flex-wrap mt-8 justify-center gap-4'>
                                        <Button href='/get-a-free-quote' content={'Get a Quote Now!'} />
                                        <Button href='/request-a-free-seo-analysis' content={'Analyse your Website for Free!'} />
                                    </div>
                                </div>
                            </div>
          <div className='w-full mx-auto xl:w-[95%] 2xl:w-[80%] flex gap-4 px-6  py-12'>
                                     <StyledWrapper>
                                    <div
                                        className=""
                                        dangerouslySetInnerHTML={{
                                        __html:
                                            `<section>
                                            <h2 class="text-2xl font-bold mb-4 text-gray-900">
                                             Our Thought Leadership: Insights That Shape the Future of Digital Marketing
                                            </h2>
                                            <p class="text-gray-700 mb-4 leading-relaxed">
                                              Our team contributes to global discussions through guest articles, podcasts, and webinars.
                                            </p>
                                            <p class="text-gray-700 mt-4 leading-relaxed">
                                             We share forward-thinking perspectives on <b>search trends, automation, and data-driven creativity</b>.
                                            </p>
                                            </section>`,
                                        }}
                                    />
                                    </StyledWrapper>
                                </div>
                                          <div className='w-full mx-auto xl:w-[95%] 2xl:w-[80%] flex gap-4 px-6  py-12'>
                                     <StyledWrapper>
                                    <div
                                        className=""
                                        dangerouslySetInnerHTML={{
                                        __html:
                                            `<section>
                                            <h2 class="text-2xl font-bold mb-4 text-gray-900">
                                             Awards & Recognitions: Celebrating Innovation, Strategy, and Impact
                                            </h2>
                                            <p class="text-gray-700 mb-4 leading-relaxed">
                                             Recognized by <b>Clutch, Agency Vista</b>, and <b>GoodFirms</b>, we’ve earned top rankings for excellence in SEO and AI marketing.
                                            </p>
                                            <p class="text-gray-700 mt-4 leading-relaxed">
                                             Each award reflects our dedication to innovation and client success.
                                            </p>
                                            </section>`,
                                        }}
                                    />
                                    </StyledWrapper>
                                </div>
                                       <div className='w-full mx-auto xl:w-[95%] 2xl:w-[80%] flex gap-4 px-6  py-12'>
                                     <StyledWrapper>
                                    <div
                                        className=""
                                        dangerouslySetInnerHTML={{
                                        __html:
                                            `<section>
                                            <h2 class="text-2xl font-bold mb-4 text-gray-900">
                                            Want to Feature Us?
                                            </h2>
                                            <p class="text-gray-700 mb-4 leading-relaxed">
                                            Looking to quote our experts or collaborate on industry stories?
                                            </p>
                                            <p class="text-gray-700 mt-4 leading-relaxed">
                                            Reach out at <a href="mailto:sales@w3era.com" class="text-blue-600 hover:underline font-bold">sales@w3era.com</a>
                                             — we’re always open to sharing authentic, insight-driven marketing expertise.
                                            </p>
                                            </section>`,
                                        }}
                                    />
                                    </StyledWrapper>
                                </div>
                            <div className='choose'>
                                <CustomerChoose />
                            </div>
                            {data?.our_package.length > 0 &&
                                <div className='packages'>
                                    <Packages props={data?.our_package} />
                                </div>}
                            <div className='xl:w-[95%]  py-12 bg-white 2xl:w-[72%] rounded-xl p-6 mx-auto'>
                                <CluthRating props={cluth} />
                            </div>
                            {
                                data?.service_packages_faq?.title && data?.service_packages_faq?.card &&
                                <div className='faq'>
                                    <Faq props={data?.service_packages_faq?.card || []} title={data?.service_packages_faq.title} />
                                </div>
                            }
                            {quicklinks && quicklinks?.link_category > 0 && <QuickLinks props={quicklinks?.link_category} title={quicklinks?.title} />}
                            {
                                data?.service_card3.length > 0 &&
                                <MarketingServices props={data?.service_card3[0]} />
                            }
                            <div className='blogs'>
                                <BlogNewsTabs blogs={mentionBlogs} news={mentionNews} />
                            </div>
                        </div>
              
                </div>
           
        </div>
   </>
    )
}
export default Mentions


