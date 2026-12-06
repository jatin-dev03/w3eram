'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MdOutlineCalendarMonth, MdOutlineKeyboardDoubleArrowRight, MdVerified } from "react-icons/md";
import Button from '@/components/CommonComponent/button';
import Faq1 from "@/components/Home/faqComp";
import { BASE_URL } from '@/util/api';
import { Form, Input, Modal } from 'antd';
import axios from 'axios';
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { BiCategory } from "react-icons/bi";
import { CiClock2 } from 'react-icons/ci';
import { FaFacebookF, FaLinkedinIn, FaUserCircle } from 'react-icons/fa';
import { FaAngleDown, FaXTwitter } from 'react-icons/fa6';
import { IoArrowDown, IoList, IoNewspaperOutline, IoShareSocial } from 'react-icons/io5';
import { RiArrowLeftDoubleFill, RiArrowRightDoubleFill } from 'react-icons/ri';
import styled from 'styled-components';
import GetQuoteAudit from '@/components/Pages/GetFreeSeoAuditPage'
import BlogNewsTabs from '@/components/CommonComponent/tabs';


const MentionDetailPage = ({ apidata, blogs }: any) => {
    const [path_name, setPathName] = useState('');
    const [headings, setHeadings] = useState<any>([]);
    const [isExpanded, setIsExpanded] = useState(false)
    const pathname = usePathname();

    const [isOpen, setIsOpen] = useState(true);
    const [showrecentblogs, setshowrecentblogs] = useState(false)
    const [expandedTitle, setExpandedTitle] = useState<number | null>(null)
    const [expandedSummary, setExpandedSummary] = useState<number | null>(null)
    const [blogBannerStyle, setBlogBannerStyle] = useState({});
    const [showcategory, setshowcategory] = useState(false);
    const [isAsideExpanded, setIsAsideExpanded] = useState(false);
    const [modalDwdOpen, setModalDwdOpen] = useState(false);
    const [modalContactOpen, setModalContactOpen] = useState(false);
    const [modalData, setModalData] = useState({
        name: "",
        email: ""
    })
    const [isDwding, setIsDwding] = useState(false)

    const toggleAsideVisibility = () => {
        setIsAsideExpanded(!isAsideExpanded);
    };

    // console.log(apidata,"rrrr");
    const toggleVisibility = () => {
        setIsOpen(!isOpen);
    };
    const toggleVisibilityrecent = () => {
        setshowrecentblogs(!showrecentblogs);
    };
    const toggleVisibilitycategory = () => {
        setshowcategory(!showcategory);
    };
    const segments = pathname!.replace(/\/$/, '').split('/');
    const lastsegment = segments.pop();
    const [parsedBody, setParsedBody] = useState<string | null>(null);

    useEffect(() => {
        setPathName(window.location.href);
    }, []);
    useEffect(() => {
        if (apidata?.body) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(apidata.body, 'text/html');
            const headingElements = doc.querySelectorAll('h2, h3');
            const extractedHeadings = Array.from(headingElements)
                .map((heading: any) => {
                    let text = heading.innerText.trim();
                    if (!text) return null;
                    const slug = text
                        .toLowerCase()
                        .replace(/\s+/g, '-')
                        .replace(/[^\w-]+/g, '')
                        .replace(/^-+|-+$/g, '');
                    if (!slug) return null;
                    heading.id = slug;
                    heading.classList.add(slug);
                    return { id: slug, text, tag: heading.tagName };
                })
                .filter(Boolean);
            setHeadings(extractedHeadings);
            // console.log(extractedHeadings,"rrrr");
            setParsedBody(doc.body.innerHTML);
            // console.log(doc.body.innerHTML);
        }
    }, [apidata.body]);

    const scrollToSection = (targetId: string) => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };
    function truncateText(text: string, limit: number) {
        if (text?.length > limit) {
            return text.substring(0, limit) + '...'
        }
        return text
    }
    useEffect(() => {
        const images = [
            '/blog/blog-inner-bg1.webp',
            '/blog/blog-inner-bg2.webp',
            '/blog/blog-inner-bg3.webp',
            '/blog/blog-inner-bg4.webp',
            '/blog/blog-inner-bg5.webp',
        ];

        // Select a random image
        const randomImage = images[Math.floor(Math.random() * images.length)];

        // Set background image dynamically
        setBlogBannerStyle({
            backgroundImage: `url(${randomImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        });
    }, []);

    useEffect(() => {
        if (apidata?.body) {
            const handleDocumentClick = (event: Event) => {
                const target = event.target as HTMLElement;
                if (!target) return;

                if (target.id === 'downloadModalOpen') {
                    setModalDwdOpen(true);
                }

                if (target.id === 'contactModalOpen') {
                    setModalContactOpen(true);
                }
            };

            document.addEventListener('click', handleDocumentClick);

            return () => {
                document.removeEventListener('click', handleDocumentClick);
            };
        }
    }, [apidata?.body]);



    async function handleDwd() {
        setIsDwding(true)
        try {
            await axios.post(`${BASE_URL}subscription/`, { name: modalData.name, email: modalData.email });
            toast.success("Subscribed successfully");
            const link = document.createElement("a");
            link.href = apidata?.excel_upload;
            link.download = "W3era_Excel.xlsx";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setModalDwdOpen(false)
        } catch (error: any) {
            toast.error(error?.response?.data?.email || "Something went wrong!");
        }
        finally {
            setIsDwding(false)
        }

    }

    return (
        <div>
            {
                <div className='w-full '>
                    <div className='mb-8'>
                        <div
                            className="w-full h-[430px]  hidden bg-image md:block px-6"
                            style={blogBannerStyle} // Apply the dynamically set style
                        >
                        </div>
                        <div className=' md:mt-[-45vh] xl:mt-[-300px] md:w-[70%] lg:w-[70%] rounded-2xl shadow-sm h-fit xl:w-fit mx-auto '>
                            <Image src={apidata?.image} alt={apidata?.image_alt} height={381} width={970}
                                unoptimized
                                className='mx-auto 3xl:w-auto  rounded-2xl max-h-[382px] 3xl:h-full border-blue'></Image>
                        </div>
                    </div>
                    <div className='py-5'>
                        <div className='w-full  flex lg:gap-0 xl:gap-3 2xlgap-10 flex-col-reverse  lg:flex-row lg:flex-nowrap 2xl:ml-20 flex-wrap xl:w-[95%]
                        2xl:w-[80%]  px-4 text-white mb-8 lg:mb-12 '>
                            <aside className={`${isAsideExpanded ? 'xl:min-w-[314px] lg:w-[314px]' : 'w-[60px]'} transition-all duration-300 h-fit sticky top-20`}>
                            </aside>
                            <div className='w-full lg:w-full  flex flex-col gap-10 text-black '>
                                {/* <div class="table-container"> add this class in a div before adding table for every blog body */}
                                <StyledWrapper>
                                    <div className='bg-white rounded-lg p-4 md:px-8'>
                                        {apidata ? (
                                            <div>
                                                <div>
                                                    <div className=" w-full leading-tight rounded-lg text-textGrey text-[18px] ">
                                                        <div className="text-[16px]  flex items-center justify-start gap-2 flex-wrap">
                                                            <span className="text-blue">
                                                                <Link href="/">Home</Link>
                                                            </span>
                                                            <span>
                                                                <MdOutlineKeyboardDoubleArrowRight />
                                                            </span>
                                                            <span className=" max-w-[150px] text-blue sm:max-w-[200px] lg:max-w-[250px]">
                                                                <Link href="/mentions/">Mentions</Link>
                                                            </span>
                                                            <span>
                                                                <MdOutlineKeyboardDoubleArrowRight />
                                                            </span>
                                                            <span className="truncate max-w-[150px] sm:max-w-[200px] lg:max-w-[250px] text-blue">
                                                                <Link href={`/mentions/${apidata?.slug}`}>
                                                                    {apidata?.category}
                                                                </Link>
                                                                {/* <Link href={`/mention/${apidata?.slug}`}>
                                                                {apidata?.title}
                                                                </Link> */}

                                                            </span>
                                                            {/* <span>
                                                                <MdOutlineKeyboardDoubleArrowRight />
                                                            </span> */}
                                                            <span className="text-[16px] truncate max-w-[150px] sm:max-w-[200px] lg:max-w-[250px] xl:max-w-[400px] 2xl:max-w-full">
                                                                {apidata?.title}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <h1 className='text-[28px] text-left mt-4 text-homeblack font-bold md:text-left  mb-2'>{apidata.title || "No Title Available"}</h1>
                                                    <div className=" mx-auto ">
                                                        <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-3 text-lg">
                                                            {
                                                                apidata?.blog_date &&
                                                                <div className="flex items-center gap-2">
                                                                    <MdOutlineCalendarMonth className="w-6 h-6" />
                                                                    <span>Published: {apidata?.blog_date}</span>
                                                                </div>
                                                            }
                                                            <div className="flex items-center gap-2">
                                                                <CiClock2 className="w-6 h-6" />
                                                                {
                                                                    apidata?.reading_time > 0 &&
                                                                    <span>{apidata?.reading_time} min.read</span>
                                                                }
                                                            </div>
                                                        </div>
                                                        {
                                                            apidata?.blog_author?.name &&
                                                            <div className="flex items-center gap-3 mb-6">
                                                                <div className="relative w-12 h-12 flex justify-center items-center rounded-full overflow-hidden shrink-0">
                                                                    {
                                                                        apidata?.blog_author?.profile_image ? (
                                                                            <Image
                                                                                src={apidata?.blog_author?.profile_image || ''}
                                                                                alt={apidata?.blog_author?.name || 'Savannah Swanson'}
                                                                                className="w-full h-full object-cover"
                                                                                fill
                                                                                unoptimized
                                                                            />) :
                                                                            (<FaUserCircle className='text-[38px] text-textGrey' />)
                                                                    }
                                                                </div>
                                                                <div className="flex-1">
                                                                    <div className="flex items-center gap-2">
                                                                        <Link href={`/authors/${apidata?.blog_author?.slug}`} passHref>
                                                                            <span className="text-[20px]! text-homeblack font-semibold m-0 cursor-pointer">
                                                                                {apidata?.blog_author?.name}
                                                                            </span>
                                                                        </Link>
                                                                        <MdVerified className="w-5 h-5 text-blue" />
                                                                    </div>
                                                                    <button
                                                                        onClick={() => setIsExpanded(!isExpanded)}
                                                                        className="flex items-center gap-1 text-homegrey text-md hover:text-gray-700 transition-colors"
                                                                    >
                                                                        <span> {apidata?.blog_author?.designation}</span>
                                                                        <motion.span
                                                                            animate={{ rotate: isExpanded ? 180 : 0 }}
                                                                            transition={{ duration: 0.2 }}
                                                                        >
                                                                            <FaAngleDown className="w-4 h-4" />
                                                                        </motion.span>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        }
                                                        <AnimatePresence>
                                                            {isExpanded && (
                                                                <motion.div
                                                                    initial={{ height: 0, opacity: 0 }}
                                                                    animate={{ height: "auto", opacity: 1 }}
                                                                    exit={{ height: 0, opacity: 0 }}
                                                                    transition={{
                                                                        height: { duration: 0.3, ease: "easeOut" },
                                                                        opacity: { duration: 0.2, ease: "easeOut" }
                                                                    }}
                                                                    className="overflow-hidden"
                                                                > <div className="text-homegrey text-[16px] mb-5"
                                                                    dangerouslySetInnerHTML={{ __html: apidata?.blog_author?.description || 'No Description available about author' }} />
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                    <StyledWrapper>
                                                        {parsedBody ? (
                                                            <>
                                                                <div
                                                                    className="prose text-homeblack w-[98%] lg:w-full leading-[30px] blog-img"
                                                                    dangerouslySetInnerHTML={{ __html: parsedBody }}
                                                                />
                                                            </>
                                                        ) : (
                                                            <p>Loading content...</p>
                                                        )}
                                                    </StyledWrapper>
                                                </div>
                                            </div>
                                        ) : (
                                            <p>Loading...</p>
                                        )}

                                    </div>
                                </StyledWrapper>
                            </div>
                        </div>
                    </div>
                </div>
            }

            {
                apidata?.blog_faq.length > 0 &&
                <Faq1 props={apidata?.blog_faq} title={apidata?.faq_title} />
            }
            <div className='mx-auto border-t border-slate-200 px-5 lg:px-0 lg:w-[95%]  py-12'>
                <p className="text-homeblack font-bold text-[36px] mb-5">Other Mentions:</p>
                <div className='flex flex-wrap  gap-4 lg:gap-0 lg:justify-between w-full ' >
                    {
                        apidata?.related_mentions.map((elem: any, i: number) => (
                            <div key={i} className="relative border-2 border-lightblue hover:shadow-xl duration-300 sm:w-[45%] w-[95%] lg:w-[32%] xl:w-[24%] pb-2 rounded-lg">
                                <div>
                                    <Image src={elem?.image || ''} unoptimized alt={elem?.image_alt} height={218} width={461} className="rounded-lg w-full max-h-[218px]" />
                                </div>
                                <div className="p-4 flex flex-col gap-3 justify-between">
                        <Link href={`/mentions/${elem?.slug}`}>
                        <p
                            className="font-bold text-homeblack text-[24px] leading-tight cursor-pointer"
                             >
                          {expandedTitle === i ? elem?.title : truncateText(elem?.title, 30)}
                        </p>
                             </Link>

                             <p
                             className="text-homegrey leading-[21px] text-[18px] cursor-pointer"
                             onClick={() => setExpandedSummary(expandedSummary === i ? null : i)}
                            >
                                {expandedSummary === i ? elem?.summary : truncateText(elem?.summary, 60)}
                                 </p>

                        <div>
                        <Button href={`/mentions/${elem?.slug}`} content={'View'} />
                        </div>
                            </div>

                            </div>))}
                </div>
            </div>
                            <div className='w-full bg-blue py-10 text-white  lg:py-16'>
                                <div className=' md:w-[75%] mx-auto xl:w-[50%]'>
                                    <p className='text-[22px] md:text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]'>  Write for Us – Contribute to W3era
                                    </p>
                                    <div className='flex flex-wrap mt-8 justify-center gap-4'>
                                        <Button href="/write-for-us/" target='_blank' content={'Submit Your Information'} />
                                    </div>
                                </div>
                            </div>
            <BlogNewsTabs blogs={blogs?.blog || []} news={blogs?.news || []} />

            <Modal
                open={modalDwdOpen}
                onCancel={() => setModalDwdOpen(false)}
                footer={null}
                title="One Quick Step Before You Download!"
            >
                <Form layout="vertical" onFinish={handleDwd} onValuesChange={(changedValues, allValues) => {
                    setModalData(allValues);
                }}>
                    <Form.Item label="Name" name="name" rules={[{ required: true, message: 'Please enter your name' }]}>
                        <Input />
                    </Form.Item>

                    <Form.Item label="Email" name="email" rules={[
                        { required: true, message: 'Please enter your email' },
                        { type: 'email', message: 'Please enter a valid email address' }
                    ]}>
                        <Input />
                    </Form.Item>

                    <Form.Item>
                        <button type="submit" className="text-blue bg-white border border-blue px-4 py-1 rounded-md">{isDwding ? <span className='flex gap-2'><Loader2 className='animate-spin' />Downloading</span> : "Download Now!"}</button>
                    </Form.Item>
                </Form>
            </Modal>

            <Modal
                open={modalContactOpen}
                onCancel={() => setModalContactOpen(false)}
                footer={null}
                title="Almost There! Help Us Reach You Faster"
                centered
                width={1000}
            >
                <GetQuoteAudit />
            </Modal>
        </div>
    );
};
export default MentionDetailPage;


const StyledWrapper = styled.div`
  ul {
    list-style: disc;
  }

  h1, h2, h3, h4, h5, h6, strong {
    color: #333333;
  }

  p, li, td {
    color: #535353;
    font-size: 18px !important;
  }

  ol, ul {
    padding-left: 1.5rem;
    list-style-type: disc;
    color: #535353;
    font-size: 18px !important;
  }

  @media (max-width: 499px){
    table {
    border: 1px solid black;
    margin: 26px 0;
    color: #535353;
    width: 100% !important;
    min-width: 200px;
    display: block;
    max-width: 100%;
    overflow-x: auto;
    border-collapse: collapse;
  }
  }

  @media (min-width: 500px){
    table {
    border: 1px solid black;
    margin: 26px 0;
    color: #535353;
    width: 100% !important;
    min-width: 200px;
    /* display: block; */
    max-width: 100%;
    overflow-x: auto;
    border-collapse: collapse;
  }
  }

 

  td {
    padding: 15px;
    color: #535353;
    border: 1px solid black;
    font-size: 18px !important;
  }

  th {
    border: 1px solid black;
  }

  .table-container {
    width: 100%;
    overflow-x: auto;
  }

  a {
    text-decoration: underline;
    text-decoration-color: #1090d0;
    text-decoration-thickness: 2px;
    text-underline-offset: 5px;
  }

  a:hover {
    text-decoration-color: #ef1649;
  }

  blockquote {
    quotes: "“" "”";
    font-style: italic;
    color: #535353;
    margin: 0 !important;
    padding: 0 !important;
    display: inline;
  }

  blockquote::before {
    content: open-quote;
    margin-bottom: 0; 
    vertical-align: top;
    line-height: 1;
    font-size: inherit;
  }

  blockquote::after {
    content: close-quote;
  }

  blockquote p {
    margin: 0 !important;
    display: inline;
    font-style: italic;
  }

  
  @media (max-width: 499px) {
    h1 { font-size: 28px !important; }
    h2 { font-size: 26px !important; }
    h3 { font-size: 24px !important; }
    h4 { font-size: 22px !important; }
    h5 { font-size: 20px !important; }
    h6 { font-size: 18px !important; }
    p, td, li { font-size: 18px !important; }
  }

  
  @media (min-width: 500px) and (max-width: 1023px) {
    h1 { font-size: 38px !important; }
    h2 { font-size: 26px !important; }
    h3 { font-size: 24px !important; }
    h4 { font-size: 22px !important; }
    h5 { font-size: 20px !important; }
    h6 { font-size: 18px !important; }
    p, td, li { font-size: 16px !important; }
  }

 
  @media (min-width: 1024px) and (max-width: 1299px) {
    h1 { font-size: 38px !important; }
    h2 { font-size: 30px !important; }
    h3 { font-size: 24px !important; }
    h4 { font-size: 22px !important; }
    h5 { font-size: 20px !important; }
    h6 { font-size: 18px !important; }
    p, td, li { font-size: 18px !important; }
  }

  
  @media (min-width: 1300px) {
    h1 { font-size: 54px !important; }
    h2 { font-size: 38px !important; }
    h3 { font-size: 28px !important; }
    h4 { font-size: 22px !important; }
    h5 { font-size: 20px !important; }
    h6 { font-size: 18px !important; }
    p, td, li { font-size: 18px !important; }
  }

  h1, h2, h3, h4, h5, h6,
  p, ul, ol, li {
    margin-top: 1rem;
    margin-bottom: 1rem;
  }
.keyTakeWay{
  background-color: #F1F8FC;
  padding: 1rem 2rem;
  border-radius: 12px;
}

.keyTakeWay strong {
  font-size: 1.1rem;
  font-weight: 900;
}
.keyTakeWay p strong {
    font-size: 1.5rem;
    color: red;
}
`;
