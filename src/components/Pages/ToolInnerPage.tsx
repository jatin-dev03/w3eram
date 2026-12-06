
"use client";

import Loader from '@/components/CommonComponent/loader';
import Popup from '@/components/CommonComponent/Popup';
import Faq from "@/components/Home/faqComp";
import KeywordPlanner from '@/components/OtherComponent/Keywordsuggestion';
import ResultTable from '@/components/OtherComponent/ResultTable';
import { StyledWrapper } from '@/components/Styled';
import WebsiteSEOAnalyzer from '@/components/website-seo-analyzer';
import Sites from '@/Data/Sites.json';
import { BASE_URL } from '@/util/api';
import { getRecaptchaToken } from '@/util/recaptcha';
import { message } from "antd";
import axios from 'axios';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { BsArrowRight } from 'react-icons/bs';
import { GoArrowRight, GoArrowUpRight } from 'react-icons/go';
import { IoReturnUpBackOutline } from 'react-icons/io5';
import { MdStar } from 'react-icons/md';

const Tool = ({ tools, tools_body }: any) => {
    const router = useRouter()
    const [innerloading, setinnerloading] = useState<any>(true)
    const pathname = usePathname();
    const segments = pathname!.replace(/\/$/, '').split('/');
    const lastSegment = segments.pop();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<any>(null);
    const [currentTool, setCurrentTool] = useState<any[]>([]);
    const [showresult, setshowresult] = useState<any>(false)
    const [displayedRows, setDisplayedRows] = useState<any[]>([]);
    const [showPopup, setShowPopup] = useState(false);
    const formRef = useRef<any>(null);
    const [category, setCategory] = useState<any>([]);
    const [activeCategory, setActiveCategory] = useState("all");
    const [categoryTools, setCategoryTools] = useState<any>([]);
    const [allTools, setAllTools] = useState<any>([]);
    const [isloading, setisloading] = useState(false);
    const [showalll, setshowalll] = useState(false);
    const [locations, setLocations] = useState<any>(null);
    const [seoAnalyzerResult, setSeoAnalyzerResult] = useState<any>(null);
    const [isOpen, setIsOpen] = useState(true);
    const [showRedirectNotice, setShowRedirectNotice] = useState(false);




    const openUrl = () => {
         window.open("https://dashboard.wranker.com/signin", "_blank")
     };

    const WRANKER_TOOL_REDIRECTS: Record<string, string> = {
        "website-seo-analyzer": "https://wranker.com/seo-tools/website-seo-analyzer/",
        "google-index-checker": "https://wranker.com/seo-tools/google-index-checker/",
        "page-size-checker": "https://wranker.com/seo-tools/page-size-checker/",
        "pagespeed-insights-checker": "https://wranker.com/seo-tools/core-web-vitals-checker/",
        "page-speed-checker": "https://wranker.com/seo-tools/core-web-vitals-checker/",
        "xml-sitemap-generator": "https://wranker.com/seo-tools/xml-sitemap-generator/",
    };

    const getWrankerDestination = (slug?: string) => {
        if (slug && WRANKER_TOOL_REDIRECTS[slug]) {
            return WRANKER_TOOL_REDIRECTS[slug];
        }
        return "https://dashboard.wranker.com/";
    };

    const toolsWithSignupButton = [
        "keywords-research-tool",
        "keyword-ranking-checker",
        "keyword-density-checker",
        "link-analyzer-tool",
        "www-redirect-checker",
        "backlink-checker",
        "readability-checker",
    ]

    const shouldShowCTAButton = (toolSlug: string) => {
        return !toolsWithSignupButton.includes(toolSlug);
    };

    const isWrankerRedirectTool = Boolean(lastSegment && WRANKER_TOOL_REDIRECTS[lastSegment]);
    const isMaintenanceTool = lastSegment === "online-ping-website-tool" || lastSegment === "page-authority-checker";

    const toolsWithBannerImage = [
        "keywords-research-tool",
        "spider-simulator",
        "keyword-position-checker",
        "robots-txt-generator",
        "readability-checker",
        "word-counter",
        "meta-tag-generator",
    ];



    const fetchLocations = async () => {
        try {
            const response = await axios.get(`${BASE_URL}location/seotools/website-seo-analyzer/`);
            setLocations(response?.data?.data);
        } catch (error: any) {
            console.log('locations error', error);
        }
    };

    useEffect(() => {
        fetchLocations();
    }, []);

    const getAllTools = (data: any) => {
        const uniqueToolsMap = new Map();
    
        data.forEach((category: any) => {
            category.tools.forEach((tool: any) => {
                if (!uniqueToolsMap.has(tool.id)) {
                    uniqueToolsMap.set(tool.id, tool);
                }
            });
        });

        return Array.from(uniqueToolsMap.values());
    };

    const handleCategoryClick = (categoryTitle: string) => {
        setActiveCategory(categoryTitle);
    };

    useEffect(() => {
        const categories = tools?.map((item: any) => item.category.title);
        setCategory(categories);
        setAllTools(getAllTools(tools));
    }, [tools]);

    useEffect(() => {
        if (activeCategory !== "all") {
            setCategoryTools(tools?.filter((item: any) => item.category.title === activeCategory));
        } else {
            setshowalll(false);
            setCategoryTools([]);
        }
    }, [activeCategory, tools]);

    useEffect(() => {
        if (isloading) {
            const timer = setTimeout(() => {
                setisloading(false);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [isloading]);

    const filteredTools = activeCategory === "all" ? [] : categoryTools;

    const handleSubmitForm = async (values: any) => {
        try {
            const token = await getRecaptchaToken();
            const selectedServices = Object.entries(values)
                .filter(([key, value]) => key.startsWith('service_') && value === true)
                .map(([key]) => key.replace('service_', ''))
                .join(';');
            const response = await fetch(
                "https://api.hsforms.com/submissions/v3/integration/submit/20095080/2aeda8d3-d0a1-4624-87f7-39fea7a4d68d",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        fields: [
                            { name: "firstname", value: values.firstname },
                            { name: "email", value: values.email },
                            { name: "phone", value: values.phoneNumber },
                            { name: "0-2/website", value: values.website },
                            { name: "message", value: values.message },
                            { name: "recaptcha_token", value: token },
                        ],
                    }),
                }
            );
            if (response.ok) {
                message.success("Form submitted successfully!");
                formRef.current.resetFields();
                router.push('/thank-you');
            } else {
                const errorData = await response.json();
                message.error("Failed to submit form. Please try again.");
            }
        } catch (error) {
            message.error("An unexpected error occurred. Please try again.");
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowPopup(true);
        }, 30000);
        return () => clearTimeout(timer);
    }, []);

    const searchParams = useSearchParams();
    const websiteParam = searchParams?.get('website') || '';
    
    const [formData, setFormData] = useState({
        url: websiteParam ? decodeURIComponent(websiteParam) : '',
        domain:'',
        keywords: '',
        metaTitle: '',
        description: '',
        depth: '',
        pageno: '',
        useragent: '',
        allowpath: '',
        disallowpath: '',
        crawlDelay: '',
        sitemapUrl: '',
        strategy_input: '',
        country_code: '',
        device:'',
        location_id: '',
    });




    const progress = (displayedRows.length / Sites.sites.length) * 100;

    const displayRowsOneByOne = (rows: any[]) => {
        let i = 0;
        const appendRow = () => {
            if (i < rows.length) {
                setDisplayedRows((prevRows) => [...prevRows, rows[i]]);
                i++;
                const randomDelay = Math.floor(Math.random() * (4000 - 2000 + 1)) + 2000
                setTimeout(appendRow, randomDelay);
                if (i == rows.length - 1) {
                    setinnerloading(false);
                }
            }
        };
        appendRow();
    };

    useEffect(() => {
        if (result?.length > 0) {
            setDisplayedRows([]);
            displayRowsOneByOne(result);
        }
    }, [result]);

    const checkBacklink = () => {
        if (!formData.url) return;
        const formattedDomain = formData.url.replace(/https?:\/\/|www\./g, "");
        setshowresult(true);
        setLoading(true);
        setError(null);
        setTimeout(() => {
            setLoading(false);
            const formattedResults = Sites?.sites.map((site: any, index: number) => ({
                id: index + 1,
                Page: site.replace("{domain}", formattedDomain),
                Status: "Success",
            }));
            setResult(formattedResults || []);
            setshowresult(true)
        }, 2000);
    };

    useEffect(() => {
        const foundTool = tools?.map((category: any) =>
            category.tools.find((tool: any) => tool.slug_link === lastSegment)
        ).find((tool: any) => tool !== undefined);
        setCurrentTool(foundTool ? [foundTool] : []);
        setShowRedirectNotice(false);
    }, [tools, lastSegment]);

const [taskId, setTaskId] = useState<string | null>(null);
const [visibleCount, setVisibleCount] = useState(10); // default 10 rows

const filteredResults =
  Array.isArray(result) && result.length
    ? Object.values(
        result.reduce((acc: any, item: any) => {
          const id = item.task_id;

          // if no entry yet for this task_id
          if (!acc[id]) {
            acc[id] = item;
          } else {
            const existing = acc[id];

            // Always keep the record with higher ID (latest)
            if (item.id > existing.id) {
              // If the latest is Completed, take it directly
              if (item.status === "Completed") {
                acc[id] = item;
              } else {
                // If latest is Pending but existing was Completed, keep Completed
                if (existing.status === "Completed") {
                  acc[id] = existing;
                } else {
                  acc[id] = item;
                }
              }
            }
          }

          return acc;
        }, {})
      )
    : [];


// Only show up to visibleCount
const visibleResults = filteredResults.slice(0, visibleCount);
const fetchResult = async (taskId: string): Promise<string | null> => {
  if (!taskId) return null;

  try {
    const AccessToken = localStorage.getItem("accessToken");
    const res = await axios.get(
      `https://dashboard.wranker.com/api/keyword-ranking-result/${taskId}/`,
      { headers: { Authorization: `Bearer ${AccessToken}` } }
    );

    const filteredData = Array.isArray(res.data)
      ? res.data.filter((item: any) => item.task_id === taskId)
      : [];

    // setResult((prev: any[]) => {
    //   const existing = Array.isArray(prev) ? prev : [];
    //   const merged = [...existing, ...filteredData];

    //   const uniqueLatest = Object.values(
    //     merged.reduce((acc: any, item: any) => {
    //       const key = `${item.task_id}_${item.keyword}`;

    //       if (!acc[key] || item.id > acc[key].id) {
    //         acc[key] = item;
    //       }
    //       return acc;
    //     }, {})
    //   );

    //   return uniqueLatest;
    // });


setResult((prev: any[]) => {
  const existing = Array.isArray(prev) ? prev : [];

  const updated = filteredData.map((newItem: any) => {
    const oldItem = existing.find(
      (o: any) =>
        o.task_id === newItem.task_id && o.keyword === newItem.keyword
    );

    // Always take the latest (by ID)
    if (!oldItem || newItem.id > oldItem.id) {
      return newItem;
    }

    // keep old item if it's newer
    return oldItem;
  });

  // Remove any duplicates
  const unique = [
    ...existing.filter(
      (e) =>
        !updated.some(
          (u) => u.task_id === e.task_id && u.keyword === e.keyword
        )
    ),
    ...updated,
  ];

  return unique;
});


    let finalStatus = "Pending";

    if (filteredData.length > 0) {
      const sorted = [...filteredData].sort((a, b) => b.id - a.id);
      const latest = sorted[0];

      const rawStatus = latest.status?.toLowerCase() || "";

      if (
        rawStatus === "completed" ||
        rawStatus === "done" ||
        rawStatus === "success"
      ) {
        finalStatus = "Completed";
      }
    }
    const local = localStorage.getItem(`taskStatus_${taskId}`);
    if (local === "Completed") finalStatus = "Completed";

    return finalStatus;
  } catch (err: any) {
    console.error(`❌ Error fetching task ${taskId}:`, err.message);
    return null;
  }
};

    const [inputValue, setInputValue] = useState('')
    const handleInputChange = (e: any) => {
        setInputValue(e.target.value)
    }

    const handleGetResults = async () => {
        if (inputValue.trim() === '') {
            toast.error('Please enter some text or a URL to analyze')
            return
        }
        setResult('')
        setshowresult(true)
        setLoading(true);
        setError(null);
        try {
            const response = await axios.post(`${BASE_URL}calculate-readability/`, {
                input_data: inputValue,
                is_url: activeTab === 'website'
            })
            const resultWithoutIsUrl = { ...response.data };
            delete resultWithoutIsUrl.is_url;
            setResult(resultWithoutIsUrl);
        } catch (error) {
            toast.error('An error occurred while analyzing the text')
        }
        finally {
            setLoading(false)
        }
    }

    const handleWebsiteSEOAnalyzer = async () => {
        if (!formData.url) {
            toast.error("Please enter a URL to analyze");
            return;
        }
        
        setLoading(true);
        // setshowresult(true);
        
        try {
            const response = await axios.post(`https://dashboard.wranker.com/api/seo-check/`, {
                url: formData.url
            });
            setSeoAnalyzerResult(response.data);
        } catch (error: any) {
            toast.error(error.response?.data?.error || "An error occurred while analyzing the URL");
        } finally {
            setLoading(false);
        }
    };

const [tokenn, setTokenn] = useState<string | null>(null);

const fetchToolResult = async () => {
  const payload: Record<string, any> = { ...formData };

  // For meta-tag-generator, backend expects comma-separated string for keywords and PascalCase MetaTitle
  if (lastSegment === "meta-tag-generator") {
    if (Array.isArray(payload.keywords)) {
      payload.keywords = payload.keywords.join(", ");
    } else if (typeof payload.keywords === "string") {
      payload.keywords = payload.keywords
        .split(/\r?\n/)
        .map((k: string) => k.trim())
        .filter(Boolean)
        .join(", ");
    }
    payload.MetaTitle = payload.metaTitle || payload.MetaTitle || payload.title || "";
  }

  // For spider-simulator, provide sensible defaults for depth and pageno
  if (lastSegment === "spider-simulator") {
    const depthNum = parseInt(payload.depth, 10);
    const pageNum = parseInt(payload.pageno, 10);
    payload.depth = !isNaN(depthNum) && depthNum > 0 ? depthNum : 1;
    payload.pageno = !isNaN(pageNum) && pageNum > 0 ? pageNum : 5;
  }

  try {
    const response = await axios.post(`${BASE_URL}tools/${lastSegment}/`, payload);
    const data = response.data;

    // For meta-tag-generator, check if the generated metadata contains an invalid/missing title ("None")
    if (lastSegment === "meta-tag-generator") {
      const metaDetail = data?.["Meta Detail"] || "";
      if (metaDetail.includes('content="None"') || metaDetail.includes("content='None'")) {
        setResult(null);
        setError(
          "This tool is temporarily under maintenance. Our team is working to restore its functionality. Please try again later."
        );
        return;
      }
    }

    setResult(data);
    setError(null);
    setinnerloading(true);
  } catch (err: any) {
    console.error("fetchToolResult error:", err);
    setResult(null);
    if (
      lastSegment === "online-ping-website-tool" ||
      lastSegment === "page-authority-checker"
    ) {
      setError(
        "This tool is temporarily under maintenance. Our team is working to restore its functionality. Please try again later."
      );
    } else {
      setError(
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "An error occurred while processing your request. Please try again."
      );
    }
  }
};

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (isWrankerRedirectTool || isMaintenanceTool) {
    return;
  }

  setResult(null);
  setLoading(true);
  setError(null);
  setshowresult(true);

  try {
    // 1️⃣ Login and get token
    if (lastSegment !== "keyword-position-checker") {
      await fetchToolResult();
      return;
    }

    const loginRes = await axios.post(
      "https://dashboard.wranker.com/api/backend-auth/login/",
      {
        email: "one@one.com",
        password: "123456",
      },
      { headers: { "Content-Type": "application/json" } }
    );

    const token =
      loginRes?.data?.access ||
      loginRes?.data?.access_token ||
      loginRes?.data?.token;

    if (!token) throw new Error("No access token received from login");

    setTokenn(token);
    localStorage.setItem("accessToken", token);


    
    // 2️⃣ Submit keywords to API
    const postRes = await axios.post(
      "https://dashboard.wranker.com/api/check-keywords/",
      { ...formData },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    // 3️⃣ Extract all task IDs
    const taskIds = postRes?.data?.results
      ?.map((item: any) => item?.task_id)
      .filter(Boolean);

    if (!taskIds?.length) throw new Error("No task IDs received.");

    setTaskId(taskIds);

    const allResults = await Promise.all(taskIds.map((id: string) => fetchResult(id)));
    const mergedResults = allResults.flat().filter(Boolean);
    window.scrollTo(0, 0);
  } catch (err: any) {
    setError(err.message);
    console.error("❌ Submit Error:", err.message);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  if (!taskId || !Array.isArray(taskId) || taskId.length === 0) return;

  const intervals: Record<string, NodeJS.Timeout> = {};

  const pollTask = (id: string) => {
    const pollResult = async () => {
      try {
        const status = await fetchResult(id);

        // console.log(`🔁 [${id}] Status from fetchResult():`, status);

        if (!status) {
        //   console.log(` [${id}] No status yet → Pending`);
          localStorage.setItem(`taskStatus_${id}`, "Pending");
          return;
        }

        // ------------------------------
        // 2️⃣ FINAL NORMALIZED STATUS
        // ------------------------------
        const normalized =
          status.toLowerCase() === "completed" ||
          status.toLowerCase() === "done" ||
          status.toLowerCase() === "success"
            ? "Completed"
            : "Pending";

        // console.log(` [${id}] Final normalized status:`, normalized);

        localStorage.setItem(`taskStatus_${id}`, normalized);

    setResult((prev: any[]) =>
      prev.map((row) =>
        row.task_id === id ? { ...row, status: normalized } : row
      )
    );
        if (normalized === "Completed") {
        //   console.log(` [${id}] Completed → Stopping polling.`);
          clearInterval(intervals[id]);
          delete intervals[id];
        }
      } catch (err) {
        console.error(` [${id}] Polling error:`, err);
      }
    };

    pollResult();

    intervals[id] = setInterval(pollResult, 20000);
  };

  taskId.forEach((id) => {
    const storedStatus = localStorage.getItem(`taskStatus_${id}`);

    if (!storedStatus || storedStatus === "Pending") {
      pollTask(id);
    } else {
    //   console.log(`[${id}] Already completed → Skip polling`);
    }
  });

  return () => {
    Object.values(intervals).forEach(clearInterval);
  };
}, [JSON.stringify(taskId)]);


    const [searchTerm, setSearchTerm] = useState("");
    const [countries, setCountries] = useState<any>([]);
    const [showDropdown, setShowDropdown] = useState(false);
const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
    const { name, value } = e.target;
   
  setFormData((prevState) => ({
    ...prevState,
    [name]: value,
  }));
};
const handleChangee = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  const keywordsArray = value
    .split(/\r?\n/)                // split each line
    .map((kw) => kw.trim())        // clean extra spaces
    .filter((kw) => kw !== "");    // remove empty lines

  setFormData((prevState) => ({
    ...prevState,
    [name]: keywordsArray, // store as array instead of single string
  }));
};



    const handleWordCount = (e:any) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleClear = () => {
        setFormData({
            url: '',
            domain: '',
            keywords: '',
            metaTitle: '',
            description: '',
            depth: '',
            pageno: '',
            useragent: '',
            allowpath: '',
            disallowpath: '',
            crawlDelay: '',
            sitemapUrl: '',
            strategy_input: "",
            country_code: '',
            device:'',
            location_id: '',
        });
        setInputValue('');
        setSearchTerm('');
        setCountries([]);
        setShowDropdown(false);
        setResult(null);
        setshowresult(false);
        setSeoAnalyzerResult(null);
    };

    const hasAnyInput = Object.values(formData).some((value) => {
        if (Array.isArray(value)) {
            return value.length > 0;
        }

        return String(value).trim() !== '';
    }) || inputValue.trim() !== '' || searchTerm.trim() !== '';


useEffect(() => {
  const fetchCountries = async () => {
    if (searchTerm.length < 3) {
      setCountries([]);
      setShowDropdown(false);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://dashboard.wranker.com/api/search-engines/?country=${searchTerm}`
      );

      const data = await response.json();

      if (response.ok) {
        setCountries(data);
        setShowDropdown(true);
      } else {
        setCountries([]);
      }
    } catch (error) {
      console.error("Error fetching countries:", error);
      setCountries([]);
    } finally {
      setLoading(false);
    }
  };

  const timeoutId = setTimeout(fetchCountries, 500);
  return () => clearTimeout(timeoutId);
}, [searchTerm]);

const [selectedCountryName, setSelectedCountryName] = useState('');
const handleSelectCountry = (country: any) => {
  setFormData((prevState) => ({
    ...prevState,
    location_id: country.id,
    // country_code: country.id,
  }));
    setSelectedCountryName(country.country);
  setSearchTerm(country.country);
  setShowDropdown(false);
};
    const [activeTab, setActiveTab] = useState('text')

    function generateBreadcrumb(slug: any) {
        const parts = slug.split("/");
        let path = "";
        return parts.map((part: any, index: number) => {
            path += (index === 0 ? "" : "/") + part;
            const isLast = index === parts.length - 1;
            return (
                <span key={index} className="flex items-center gap-2">
                    <span>&gt;</span>
                    {isLast ? (
                        <span className="capitalize text-gray-500">
                            {part.replace(/-/g, " ")}
                        </span>
                    ) : (
                        <Link
                            href={`/${path}`}
                            className="text-blue hover:text-pink hover:underline capitalize"
                        >
                            {part.replace(/-/g, " ")}
                        </Link>
                    )}
                </span>
            );
        });
    }

    const cleanText = (value: any) => {
        if (typeof value !== 'string') {
            return '';
        }

        return value
            .replace(/<[^>]*>/g, ' ')
            .replace(/&nbsp;/g, ' ')
            .replace(/&#39;/g, "'")
            .replace(/&amp;/g, '&')
            .replace(/&quot;/g, '"')
            .replace(/\s+/g, ' ')
            .trim();
    };

    const toolTitle = currentTool?.[0]?.title || 'SEO Tool';
    const slugToolName = (currentTool?.[0]?.slug_link || lastSegment || '')
        .split('-')
        .filter(Boolean)
        .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ') || toolTitle;
    const ctaTitle = cleanText(tools_body?.cta_title) || 'Make SEO checks faster and easier';
    const ctaSubtitle = cleanText(tools_body?.cta_subtitle) || 'Use this free SEO tool to review important website signals, find quick opportunities, and move ahead with a cleaner optimization workflow.';
    const rawCtaUrl = cleanText(tools_body?.cta_url);
    const isHubspotMeetingUrl = Boolean(rawCtaUrl && rawCtaUrl.includes('meetings.hubspot.com'));
    const mappedWrankerUrl = lastSegment ? WRANKER_TOOL_REDIRECTS[lastSegment] : undefined;
    const ctaUrl = isHubspotMeetingUrl
        ? rawCtaUrl
        : (mappedWrankerUrl || rawCtaUrl || 'https://wranker.com/');
    const ctaText = cleanText(tools_body?.cta_text) || 'Explore More SEO Tools';

    const renderResultsSection = () => {
        if (!showresult) {
            return null;
        }

        return (
            <div className='mt-8 rounded-xl p-4 sm:p-7 shadow-xl border-slate-100 border bg-white'>
                {result && (
                    <div className="p-2 overflow-auto">
                        {lastSegment == 'backlink-maker' && (
                            <div className='w-full max-h-[400px] overflow-y-auto relative'>
                                <div className='sticky top-0 z-10 bg-gray-200 flex mb-4 h-4 rounded-full'>
                                    <div
                                        className='bg-blue h-full flex rounded-full items-center justify-center text-white'
                                        style={{ width: `${progress}%`, transition: 'width 0.5s ease' }}
                                    >
                                        {Math.round(progress)}%
                                    </div>
                                </div>
                                <div className='overflow-x-auto'>
                                    <table className='table-auto w-full min-w-[500px] border-collapse border border-gray-300'>
                                        <thead>
                                            <tr className='bg-gray-100 border-b'>
                                                <th className='p-2 border-r'>S.no</th>
                                                <th className='p-2 border-r'>Pages contain backlink</th>
                                                <th className='p-2'>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {displayedRows.map((elem: any, index: number) => (
                                                <tr key={index} className='border-b'>
                                                <td className='p-2 text-center border-r'>{index + 1}</td>
                                                <td className='p-2 border-r'>
                                                    <a
                                                        href={elem?.Page}
                                                        target='_blank'
                                                        rel='noopener noreferrer'
                                                        className='text-blue-500 hover:text-blue duration-75 hover:underline'
                                                    >
                                                        {elem?.Page}
                                                    </a>
                                                </td>
                                                    <td className={`p-2 ${elem?.Status === 'Success' ? 'text-green-600' : 'text-red-600'}`}>
                                                        {elem?.Status}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {innerloading && (
                                    <div className='flex mt-4 justify-center items-center'>
                                        <div className='loader'></div>
                                    </div>
                                )}
                            </div>
                        )}
                        {!(lastSegment === 'backlink-maker' || lastSegment === 'keyword-position-checker') && (
                            <ResultTable result={result} lastSegment={lastSegment} />
                        )}
                        {lastSegment === 'keyword-position-checker' && (
                            <table className="w-full border border-slate-500 text-center">
                                <thead>
                                    <tr>
                                        <th className="border border-slate-200 p-2">Domain</th>
                                        <th className="border border-slate-200 p-2">Rank</th>
                                        <th className="border border-slate-200 p-2">SERP Page</th>
                                        <th className="border border-slate-200 p-2">Keyword</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {visibleResults.length ? (
                                        <>
                                            {visibleResults.map((item: any, index: number) => (
                                                <tr key={`${item.task_id}-${index}`} className="hover:bg-slate-50 transition">
                                                    <td className="border border-slate-200 p-2 text-center">{item.domain ?? "-"}</td>
                                                    <td className="border border-slate-200 p-2 text-center">
                                                        {item.rank === null ? (
                                                            item.status === "Pending" ? (
                                                                <div className="inline-block w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin opacity-80 mx-auto"></div>
                                                            ) : (
                                                                "Not rank"
                                                            )
                                                        ) : (
                                                            item.rank
                                                        )}
                                                    </td>
                                                    <td className="border border-slate-200 p-2 text-center">
                                                        {item.serp_page === null ? (
                                                            item.status === "Pending" ? (
                                                                <div className="inline-block w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin opacity-80 mx-auto"></div>
                                                            ) : (
                                                                "-"
                                                            )
                                                        ) : (
                                                            item.serp_page
                                                        )}
                                                    </td>
                                                    <td className="border border-slate-200 p-2 text-sm whitespace-pre-wrap wrap-break-word text-left">
                                                        {item.keyword ?? "-"}
                                                    </td>
                                                </tr>
                                            ))}
                                            {filteredResults.length > visibleCount && (
                                                <tr>
                                                    <td colSpan={5} className="text-center py-3">
                                                        <Link href="https://wranker.com/" target="_blank">
                                                            <span className="inline-block redirect-to-app_w3era-tools-popup">
                                                                Learn More
                                                            </span>
                                                        </Link>
                                                    </td>
                                                </tr>
                                            )}
                                        </>
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="text-center text-gray-500 p-4">
                                                No data available
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
                {error && (
                    <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-center text-[16px] leading-relaxed">
                        {error}
                    </div>
                )}
                {loading && (
                    <div className="flex justify-center items-center">
                        <div className="loader"></div>
                    </div>
                )}
            </div>
        );
    };

 

    return (
        <>
            {!tools && currentTool && <Loader />}
            {tools && currentTool && (
                <div>
                    {showPopup && (
                        <motion.div
                            className="fixed md:bottom-10 bottom-4 bg-white border border-slate-300 right-4 md:right-10 p-2 z-50  rounded-2xl  shadow-lg"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                        >
                            <Popup />
                            <div className="flex ml-2 items-center gap-4 mt-6">
                                <Link href="https://wranker.com/" target='_blank'>
                                    <span className="inline-block redirect-to-app_w3era-tools-popup">
                                        Explore Tools Now
                                    </span>
                                </Link>
                                <button
                                    className="text-blue font-bold underline"
                                    onClick={() => {
                                        setShowPopup(false);
                                    }}
                                >
                                    Skip for now
                                </button>
                            </div>
                        </motion.div>
                    )}
                    <div className='w-full overflow-hidden'>
                        <div className='w-full bg-no-repeat bg-center bg-cover min-h-[40vh] bg-[url("/images/tool-bg.png")] px-4 py-9 flex flex-col justify-center items-center'>
                            <h1 className='max-w-[800px] text-center text-[32px] lg:text-[44px] font-bold leading-tight text-white wrap-break-word'>
                                {toolTitle}
                            </h1>
                        </div>
                    </div>
                    <div className='mt-4 w-full px-4 xl:px-0 xl:w-[95%]  2xl:w-[75%] mx-auto'>
                        <div className="border-b border-slate-200 pb-2 grow">
                            <div className="flex gap-2  h-[50px] items-center">
                                <Link href="/" className="text-blue hover:text-pink hover:underline">
                                    Home
                                </Link>
                                <div className="flex gap-1 items-center">{generateBreadcrumb(`seo-tools/${lastSegment}`)}</div>
                            </div>
                        </div>

                        {hasAnyInput && (
                        <div className='flex  gap-3 mt-6'>
                            {/* <div className='w-fit'>
                                <Link href={'/seo-tools'}>
                                    <button className='bg-lightpink text-pink mb-7 p-2 px-4 text-[18px] font-medium flex justify-center gap-3 rounded-lg items-center'>
                                        <IoReturnUpBackOutline className='text-[24px]' /> Back
                                    </button>
                                </Link>
                            </div> */}
                            <button onClick={handleClear}
                                className=' h-fit px-7 py-[9px] rounded-md bg-lightpink text-pink font-medium  hover:bg-pink hover:text-white duration-200 mb-3'>Clear</button>
                        </div>
                        )}
                        <div className='grid grid-cols-1 xl:grid-cols-[minmax(0,3fr)_minmax(320px,2fr)] gap-6 xl:gap-8 items-stretch mt-2'>
                        <div className='rounded-xl p-4 sm:p-7 shadow-xl border-slate-100 border min-w-0 h-full'>
                            <div className='bg-grey px-4 py-2 rounded-lg w-full flex items-center gap-3'>
                                <div className='w-[93px] h-[93px] bg-white rounded-full flex justify-center items-center'>
                                    <Image src={currentTool?.[0]?.image || ''} height={53} width={53} alt={currentTool?.[0]?.image_alt} />
                                </div>
                                <div>
                                    <p className='text-homeblack font-semibold text-[18px] md:text-[20px]'>{slugToolName}</p>
                                </div>
                            </div>
                            
                            {currentTool[0]?.slug_link === 'readability-checker' && (
                                <div className="p-6">
                                    <div className="border-b mb-6">
                                        <div className="flex gap-8">
                                            <button
                                                onClick={() => setActiveTab('text')}
                                                className={`pb-4 px-1 relative font-medium ${activeTab === 'text' ? 'text-blue' : 'text-gray-600'}`}
                                            >
                                                Analyze Text
                                                {activeTab === 'text' && (
                                                    <motion.span
                                                        layoutId="activeTab"
                                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue"
                                                    />
                                                )}
                                            </button>
                                            <button
                                                onClick={() => setActiveTab('website')}
                                                className={`pb-4 px-1 relative font-medium ${activeTab === 'website' ? 'text-blue' : 'text-gray-600'}`}
                                            >
                                                Analyze Website
                                                {activeTab === 'website' && (
                                                    <motion.span
                                                        layoutId="activeTab"
                                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue"
                                                    />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div>
                                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                                                {activeTab === 'text' ? 'Enter text to analyze' : 'Enter website URL'} <MdStar className="text-red-500" />
                                            </label>
                                            <textarea
                                                placeholder={activeTab === 'text' ? 'Enter your text here...' : 'https://example.com'}
                                                className="w-full px-3 py-2 bg-lightblue rounded-md outline-hidden focus:ring-2 focus:ring-blue"
                                                value={inputValue}
                                                onChange={handleInputChange}
                                                rows={5}
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-6 flex justify-start">
                                        <button
                                            onClick={handleGetResults}
                                            disabled={loading}
                                            className="px-8 py-2 bg-pink text-white rounded-lg flex items-center gap-2 hover:scale-105 smooth3 transition-colors"
                                        >
                                            {loading ? 'Checking Readability...' : 'Check Readability'}
                                        </button>
                                    </div>
                                </div>
                            )}
                            
                            {!(currentTool[0]?.slug_link === 'keywords-research-tool' || 
                               currentTool[0]?.slug_link === 'keywords-suggestion-tool' || 
                               currentTool[0]?.slug_link === 'robots-txt-generator' ||
                               currentTool[0]?.slug_link === 'readability-checker' ||
                               currentTool[0]?.slug_link === 'what-is-my-browser' || 
                               currentTool[0]?.slug_link === 'word-counter' || 
                               currentTool[0]?.slug_link === 'keyword-position-checker' || 
                               currentTool[0]?.slug_link === 'my-ip-address' ||
                               currentTool[0]?.slug_link === 'meta-tag-generator') && (
                                <div className='rounded-lg w-full border-grey border-2 flex justify-between items-center p-3 px-4 sm:px-6 mt-4 bg-white min-w-0'>
                                    <input
                                        type="text"
                                        className='w-full min-w-0 flex-1 bg-white border-none outline-hidden text-[16px] sm:text-[18px] text-[black]'
                                        placeholder='Enter url'
                                        name='url'
                                        onChange={handleChange}
                                        value={formData.url}
                                    />
                                </div>
                                
                            )}
                            {(currentTool[0]?.slug_link === 'keyword-position-checker') && (
                                <div className='rounded-lg w-full border-grey border-2 flex justify-between items-center p-3 px-6 mt-4 bg-white dark:bg-gray-900'>
                                    <input
                                        type="text"
                                         className="w-full bg-transparent text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 caret-black dark:caret-white border-none outline-hidden"
                                        placeholder='Enter Domain'
                                        name='domain'
                                        onChange={handleChange}
                                        value={formData.domain}
                                    />
                                </div>
                            )}
                          
                            {(currentTool[0]?.slug_link === 'keyword-position-checker' || 
                              currentTool[0]?.slug_link === 'keywords-suggestion-tool') && (
                                <div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
                                    <textarea 
                                        // type="text" 
                                        placeholder='Enter one keyword per line'
                                        className='w-full bg-white  border-none outline-hidden'
                                        name='keywords' 
                                        onChange={handleChangee} 
                                        value={Array.isArray(formData?.keywords) ? formData.keywords.join('\n') : formData?.keywords} 
                                    />

                                </div>
                            )}

                            {(currentTool[0]?.slug_link === 'word-counter') && (
                                <div className='rounded-lg w-full border-grey border-2 p-3 px-6 mt-4 bg-white'>
                                    <textarea
                                        className='w-full bg-white border-none outline-hidden text-[18px] text-black resize-none'
                                        placeholder='Type or paste your text here...'
                                        name='url'
                                        rows={8}
                                        onChange={handleWordCount}
                                        value={formData.url}
                                    ></textarea>
                                </div>
                            )}
                            
                                    <div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-6'>
                                {(currentTool[0]?.slug_link === 'keyword-position-checker') && (
                                    <div className="mt-6">
                                        <div className="flex items-center gap-4 text-sm text-homeblack mb-1">
                                            <div className="flex items-center gap-2">
                                                <span className="w-5 h-5 bg-homtext-homeblack rounded flex items-center justify-center">📍</span>
                                                Select location <MdStar className="text-red-500" />
                                            </div>
                                        </div>
                                        <div className="mt-4 relative location-dropdown">
                                            <input
                                                type="text"
                                                name="country"
                                                value={searchTerm}
                                                onChange={(e) => {
                                                    setSearchTerm(e.target.value);
                                                    setShowDropdown(true);
                                                }}
                                                placeholder="Enter country name..."
                                                autoComplete="off"
                                                className="w-full bg-white p-3 border border-grey rounded-lg outline-hidden"
                                                readOnly={!!formData.location_id}
                                            />
                                            {loading && <p className="text-gray-500 text-sm mt-1">Loading...</p>}
                                            {showDropdown && countries.length > 0 && !formData.location_id && (
                                                <ul className="absolute z-10 w-full mt-1 bg-white border border-grey rounded-lg shadow-lg max-h-60 overflow-auto">
                                                    {countries.map((country: any) => (
                                                        <li
                                                            key={country.cca2}
                                                            className="px-4 py-2 cursor-pointer hover:bg-lightpink hover:text-pink transition-colors duration-150"
                                                            onClick={() => handleSelectCountry(country)}
                                                        >
                                                            {country.country} 
                                                            {/* ({country.cca2}) */}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    {formData.location_id && (
                                    <div className="mt-2 p-2 bg-lightpink text-pink rounded-lg flex justify-between items-center">
                                        <span>
                                        Selected: {selectedCountryName} 
                                        </span>
                                        <button
                                        onClick={() => {
                                            setFormData((prevState) => ({ ...prevState, location_id: '',
                                                // country_code: '' 
                                            }));
                                            setSelectedCountryName('');
                                            setSearchTerm('');
                                        }}
                                        className="text-pink hover:text-red-600 focus:outline-hidden"
                                        >
                                        ✕
                                        </button>
                                    </div>
                                    )}


                                    </div>
                                )}
                                                   {(currentTool[0]?.slug_link === 'keyword-position-checker') && (
                                        <div className="mt-6">
                                            <div className="flex items-center gap-4 text-sm text-homeblack mb-1">
                                            <div className="flex items-center gap-2">
                                                <span className="w-5 h-5 bg-homtext-homeblack rounded flex items-center justify-center">📱</span>
                                                Select Device <MdStar className="text-red-500" />
                                            </div>
                                            </div>

                                            <div className="mt-4 relative device-dropdown">
                                            <select
                                                name="device"
                                                value={formData.device || ''}
                                                onChange={(e) =>
                                                setFormData((prevState) => ({
                                                    ...prevState,
                                                    device: e.target.value,
                                                }))
                                                }
                                                className="w-full bg-white p-3 border border-grey rounded-lg outline-hidden"
                                            >
                                                <option value="">Select Device...</option>
                                                <option value="desktop">💻 Desktop</option>
                                                <option value="mobile">📱 Mobile</option>
                                            </select>
                                            </div>

                                            {formData.device && (
                                            <div className="mt-2 p-2 bg-lightpink text-pink rounded-lg flex justify-between items-center">
                                                <span>Selected: {formData.device === 'desktop' ? '💻 Desktop' : '📱 Mobile'}</span>
                                                <button
                                                onClick={() =>
                                                    setFormData((prevState) => ({
                                                    ...prevState,
                                                    device: '',
                                                    }))
                                                }
                                                className="text-pink hover:text-red-600 focus:outline-hidden"
                                                >
                                                ✕
                                                </button>
                                            </div>
                                            )}
                                        </div>
                                                    )}
                                </div>
                            
                            {currentTool[0]?.slug_link === 'meta-tag-generator' && (
                                <div className="space-y-4 mt-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Site / Meta Title <MdStar className="inline text-red-500 text-xs ml-0.5" />
                                        </label>
                                        <div className="border-grey border-2 rounded-lg p-3 px-4 bg-white min-w-0">
                                            <input 
                                                type="text" 
                                                placeholder="Enter Meta Title" 
                                                className="w-full bg-white border-none outline-hidden text-[16px] text-black"
                                                name="metaTitle" 
                                                onChange={handleChange}
                                                value={formData?.metaTitle ?? ""} 
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Meta Description <MdStar className="inline text-red-500 text-xs ml-0.5" />
                                        </label>
                                        <div className="border-grey border-2 rounded-lg p-3 px-4 bg-white min-w-0">
                                            <input 
                                                type="text" 
                                                placeholder="Enter Meta Description" 
                                                className="w-full bg-white border-none outline-hidden text-[16px] text-black"
                                                name="description" 
                                                onChange={handleChange} 
                                                value={formData?.description ?? ""} 
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Keywords
                                        </label>
                                        <div className="border-grey border-2 rounded-lg p-3 px-4 bg-white min-w-0">
                                            <textarea 
                                                rows={5}
                                                placeholder="Enter keywords (one per line or comma-separated)"
                                                className="w-full bg-white border-none outline-hidden text-[16px] text-black min-h-[120px] resize-y"
                                                name="keywords" 
                                                onChange={handleChangee} 
                                                value={Array.isArray(formData?.keywords) ? formData.keywords.join('\n') : (formData?.keywords ?? "")} 
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Website URL <MdStar className="inline text-red-500 text-xs ml-0.5" />
                                        </label>
                                        <div className="border-grey border-2 rounded-lg p-3 px-4 bg-white min-w-0">
                                            <input 
                                                type="text" 
                                                placeholder="Enter Website URL (e.g. https://www.example.com)" 
                                                className="w-full bg-white border-none outline-hidden text-[16px] text-black"
                                                name="url" 
                                                onChange={handleChange}
                                                value={formData?.url ?? ""} 
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {(currentTool[0]?.slug_link === 'keywords-research-tool') && (
                                <div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
                                    <KeywordPlanner />
                                </div>
                            )}
                            
                            {currentTool[0]?.slug_link === 'spider-simulator' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Crawler Depth (1–10)
                                        </label>
                                        <div className="border-grey border-2 rounded-lg p-3 px-4 bg-white flex items-center min-w-0">
                                            <input 
                                                type="number" 
                                                min={1}
                                                max={10}
                                                placeholder="Enter Crawler Depth (e.g. 1)" 
                                                className="w-full bg-white border-none outline-hidden text-[16px] text-black"
                                                name="depth" 
                                                onChange={handleChange} 
                                                value={formData?.depth ?? ""} 
                                            />
                                        </div>
                                        <span className="text-xs text-gray-500 mt-1 block">Default: 1 (Max: 10)</span>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Number of Pages (1–100)
                                        </label>
                                        <div className="border-grey border-2 rounded-lg p-3 px-4 bg-white flex items-center min-w-0">
                                            <input 
                                                type="number" 
                                                min={1}
                                                max={100}
                                                placeholder="Enter Number of Pages (e.g. 5)" 
                                                className="w-full bg-white border-none outline-hidden text-[16px] text-black"
                                                name="pageno"
                                                value={formData?.pageno ?? ""} 
                                                onChange={handleChange} 
                                            />
                                        </div>
                                        <span className="text-xs text-gray-500 mt-1 block">Default: 5 (Max: 100)</span>
                                    </div>
                                </div>
                            )}

                            {isMaintenanceTool && (
                                <div className="mt-6 p-4 sm:p-5 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 flex items-start gap-3">
                                    <span className="text-2xl leading-none select-none">⚠️</span>
                                    <div>
                                        <p className="font-semibold text-amber-950 text-[16px]">Tool Under Maintenance</p>
                                        <p className="mt-1 text-sm text-amber-900 leading-relaxed">
                                            This tool is temporarily under maintenance while our team updates the backend service. We apologize for the inconvenience. Please check back later.
                                        </p>
                                    </div>
                                </div>
                            )}
                            
                            {(currentTool[0]?.slug_link === 'robots-txt-generator') && (
                                <div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
                                    <input 
                                        type="text" 
                                        placeholder='Enter user agents separated by comma (,)' 
                                        className='w-full bg-white border-none outline-hidden'
                                        name='useragent' 
                                        value={formData?.useragent} 
                                        onChange={handleChange} 
                                    />
                                </div>
                            )}
                            
                            {(currentTool[0]?.slug_link === 'robots-txt-generator') && (
                                <div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
                                    <input 
                                        type="text" 
                                        placeholder='Enter disallow paths separated by comma (,)' 
                                        className='w-full bg-white border-none outline-hidden'
                                        name='disallowpath'
                                        value={formData?.disallowpath}
                                        onChange={handleChange} 
                                    />
                                </div>
                            )}
                            
                            {(currentTool[0]?.slug_link === 'robots-txt-generator') && (
                                <div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
                                    <input 
                                        type="text" 
                                        placeholder='Enter allow paths separated by comma (,)' 
                                        name='allowpath' 
                                        value={formData?.allowpath}
                                        className='w-full bg-white  border-none outline-hidden'
                                        onChange={handleChange} 
                                    />
                                </div>
                            )}
                            
                            {(currentTool[0]?.slug_link === 'robots-txt-generator') && (
                                <div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
                                    <input 
                                        type="text" 
                                        placeholder='Enter Crawler Delay' 
                                        className='w-full bg-white border-none outline-hidden'
                                        value={formData?.crawlDelay} 
                                        name='crawlDelay' 
                                        onChange={handleChange} 
                                    />
                                </div>
                            )}
                            
                            {(currentTool[0]?.slug_link === 'robots-txt-generator') && (
                                <div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
                                    <input 
                                        type="text" 
                                        placeholder='Enter sitemap URL' 
                                        className='w-full bg-white border-none outline-hidden'
                                        name='sitemapUrl'
                                        value={formData?.sitemapUrl} 
                                        onChange={handleChange} 
                                    />
                                </div>
                            )}
                            
                            {false && showresult && (
                                <div className=' rounded-xl p-7  mt-5 border-slate-100 border'>
                                    {/* {error && <p className="text-center text-red-500">{error}</p>} */}
                                    {result && (
                                        <div className=" p-2 overflow-auto">
                                            {lastSegment == 'backlink-maker' && (
                                                <div className='w-full max-h-[400px] overflow-y-auto relative'>
                                                    <div className='sticky top-0 z-10 bg-gray-200 flex mb-4 h-4 rounded-full'>
                                                        <div
                                                            className='bg-blue h-full flex rounded-full items-center justify-center text-white'
                                                            style={{ width: `${progress}%`, transition: 'width 0.5s ease' }}
                                                        >
                                                            {Math.round(progress)}%
                                                        </div>
                                                    </div>
                                                    <div className='overflow-x-auto'>
                                                        <table className='table-auto w-full min-w-[500px] border-collapse border border-gray-300'>
                                                            <thead>
                                                                <tr className='bg-gray-100 border-b'>
                                                                    <th className='p-2 border-r'>S.no</th>
                                                                    <th className='p-2 border-r'>Pages contain backlink</th>
                                                                    <th className='p-2'>Status</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {displayedRows.map((elem: any, index: number) => (
                                                                    <tr key={index} className='border-b'>
                                                                        <td className='p-2 text-center border-r'>{index + 1}</td>
                                                                        <td className='p-2 border-r'>
                                                                            <a
                                                                                href={elem?.Page}
                                                                                target='_blank'
                                                                                rel='noopener noreferrer'
                                                                                className='text-blue-500 hover:text-blue duration-75 hover:underline'
                                                                            >
                                                                                {elem?.Page}
                                                                            </a>
                                                                        </td>
                                                                        <td className={`p-2 ${elem?.Status === 'Success' ? 'text-green-600' : 'text-red-600'}`}>
                                                                            {elem?.Status}
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    {innerloading && (
                                                        <div className='flex mt-4 justify-center items-center'>
                                                            <div className='loader'></div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                            <div>
                                                {!(lastSegment === 'backlink-maker' || lastSegment === 'keyword-position-checker') && (
                                                    <ResultTable result={result} lastSegment={lastSegment} />
                                                )}
                                            </div>
                                            {lastSegment === 'keyword-position-checker' && (
                                                <>
                                                <table className="w-full border border-slate-500 text-center">
                                                    <thead>
                                                        <tr>
                                                        <th className="border border-slate-200 p-2">Domain</th>
                                                        <th className="border border-slate-200 p-2">Rank</th>
                                                        <th className="border border-slate-200 p-2">SERP Page</th>
                                                        <th className="border border-slate-200 p-2">Keyword</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                    {visibleResults.length ? (
                                                        <>
                                                        {visibleResults.map((item: any, index: number) => (
                                                            <tr
                                                            key={`${item.task_id}-${index}`}
                                                            className="hover:bg-slate-50 transition"
                                                            >
                                                            {/* Domain */}
                                                            <td className="border border-slate-200 p-2 text-center">
                                                                {item.domain ?? "-"}
                                                            </td>

                                                            {/* Rank */}
                                                            <td className="border border-slate-200 p-2 text-center">
                                                                {item.rank === null ? (
                                                                item.status === "Pending" ? (
                                                                    <div className="inline-block w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin opacity-80 mx-auto"></div>
                                                                ) : (
                                                                    "Not rank"
                                                                )
                                                                ) : (
                                                                item.rank
                                                                )}
                                                            </td>

                                                            {/* SERP Page */}
                                                            <td className="border border-slate-200 p-2 text-center">
                                                                {item.serp_page === null ? (
                                                                item.status === "Pending" ? (
                                                                    <div className="inline-block w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin opacity-80 mx-auto"></div>
                                                                ) : (
                                                                    "-"
                                                                )
                                                                ) : (
                                                                item.serp_page
                                                                )}
                                                            </td>
                                                            <td className="border border-slate-200 p-2 text-sm whitespace-pre-wrap wrap-break-word text-left">
                                                                {item.keyword ?? "-"}
                                                            </td>
                                                            </tr>
                                                        ))}
                                                        {filteredResults.length > visibleCount && (
                                                            <tr>
                                                            <td colSpan={5} className="text-center py-3">
                                                                <Link href="https://wranker.com/" target="_blank">
                                                                <span className="inline-block redirect-to-app_w3era-tools-popup">
                                                                    Learn More
                                                                </span>
                                                                </Link>
                                                            </td>
                                                            </tr>
                                                        )}
                                                        </>
                                                    ) : (
                                                        <tr>
                                                        <td colSpan={5} className="text-center text-gray-500 p-4">
                                                            No data available
                                                        </td>
                                                        </tr>
                                                    )}
                                                    </tbody>
                                                    </table>
                                                </>
                                            )}
                                        </div>
                                    )}
                                    {loading && (
                                        <div className=" flex justify-center items-center">
                                            <div className=" loader"></div>
                                        </div>
                                    )}
                                </div>
                            )}
                            
                            {/* {lastSegment === 'website-seo-analyzer' && showresult && (
                                <div className="mt-6">
                                     {loading ? (
                                        <div className="flex justify-center items-center py-12">
                                            <div className="text-center">
                                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
                                                <p className="text-gray-600">Analyzing your website...</p>
                                            </div>
                                        </div>
                                    ):seoAnalyzerResult ? (
                                        <WebsiteSEOAnalyzer url={formData.url} />
                                    ) : error ? (
                                        <div className="text-red-500 text-center">{error}</div>
                                    ) : null}
                                </div>
                            )} */}
                            
                            <div className='flex flex-wrap items-center gap-3 mt-4'>
                                {isWrankerRedirectTool ? (
                                    <div className="w-full">
                                        <Link
                                            href={getWrankerDestination(lastSegment)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => {
                                                try {
                                                    setShowRedirectNotice(true);
                                                } catch (e) {
                                                    console.error("Redirect notice error:", e);
                                                }
                                            }}
                                            className="text-pink text-[18px] bg-white gap-3 inline-flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300 w-full sm:w-fit"
                                        >
                                            <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                                                <GoArrowUpRight className="-rotate45 group-hover:text-white text-[28px] text-pink" />
                                            </span>
                                            <span className="tool-analyzed pr-6 font-semibold">
                                               Analyze Website
                                            </span>
                                        </Link>

                                        {showRedirectNotice && (
                                            <div
                                                role="status"
                                                aria-live="polite"
                                                className="mt-1 mb-4 p-4 rounded-xl bg-lightblue border border-blue/20 flex items-start gap-3 w-full max-w-xl transition-all duration-300"
                                            >
                                                <span className="mt-0.5 flex h-7 w-7 min-w-[28px] items-center justify-center rounded-full bg-blue text-white shadow-xs">
                                                    <GoArrowUpRight className="-rotate-45 text-[18px]" />
                                                </span>
                                                <div className="flex-1">
                                                    <p className="font-semibold text-blue text-[15px] sm:text-[16px] leading-tight">
                                                        You&apos;re being redirected to WRanker!
                                                    </p>
                                                    <p className="mt-1 text-[13px] sm:text-[14px] text-homegrey leading-normal">
                                                        Your requested SEO tool is opening in a new tab. Please continue there.
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : isMaintenanceTool ? (
                                    <div className="w-full sm:w-fit">
                                        <button
                                            type="button"
                                            disabled
                                            className="text-gray-400 text-[18px] bg-gray-100 gap-3 flex items-center rounded-full p-[2px] mb-4 border-gray-300 border-2 font-medium cursor-not-allowed opacity-75 w-full sm:w-fit"
                                        >
                                            <span className="min-w-[45px] h-[45px] flex bg-gray-200 justify-center items-center rounded-full border-gray-300 border">
                                                <GoArrowUpRight className="-rotate-45 text-[28px] text-gray-400" />
                                            </span>
                                            <span className="tool-analyzed pr-6 font-semibold">
                                                Tool Under Maintenance
                                            </span>
                                        </button>
                                    </div>
                                ) : lastSegment === 'keywords-research-tool' ? (
                                    <div className="w-fit">
                                        <Link
                                            href="https://dashboard.wranker.com/keyword-research"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-pink text-[18px] bg-white gap-3 inline-flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
                                        >
                                            <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                                                <GoArrowUpRight className="-rotate45 group-hover:text-white text-[28px] text-pink" />
                                            </span>
                                            <span className="tool-analyzed pr-6 font-semibold">
                                                Sign Up For Detailed Analysis
                                            </span>
                                        </Link>
                                    </div>
                                ) : (
                                    <div>
                                        {(lastSegment !== 'readability-checker' && lastSegment !=='article-rewriter') && (
                                            <div
                                                className="mt-4 w-fit"
                                                onClick={lastSegment === 'backlink-maker' ? checkBacklink : handleSubmit}
                                            >
                                                <button
                                                    type="submit"
                                                    className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
                                                >
                                                    <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                                                        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pink" />
                                                    </span>
                                                    <span className="tool-analyzed">Check</span>
                                                </button>
                                            </div>
                                        )}
                                        {(lastSegment === 'article-rewriter') && (
                                            <div
                                                className="mt-4 w-fit"
                                                onClick={openUrl}
                                            >
                                                <button
                                                    type="submit"
                                                    className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
                                                >
                                                    <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                                                        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pink" />
                                                    </span>
                                                    <span className="tool-analyzed">Check</span>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {!isWrankerRedirectTool && !isMaintenanceTool && shouldShowCTAButton(lastSegment || "") && (
                                    <div className="w-fit mt-4">
                                        <Link
                                            href={getWrankerDestination(lastSegment)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-pink text-[18px] bg-white gap-3 inline-flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
                                        >
                                            <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                                                <GoArrowUpRight className="-rotate45 group-hover:text-white text-[28px] text-pink" />
                                            </span>
                                            <span className="tool-analyzed pr-6">
                                                Sign Up to Explore Free SEO Tools
                                            </span>
                                        </Link>
                                    </div>
                                )}

                                {!isWrankerRedirectTool &&
                                    !isMaintenanceTool &&
                                    showresult &&
                                    result &&
                                    toolsWithSignupButton.includes(lastSegment || "") &&
                                    lastSegment !== "keywords-research-tool" && (
                                        <div className="w-fit mt-4">
                                            <Link
                                                href={getWrankerDestination(lastSegment)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-pink text-[18px] bg-white gap-3 inline-flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
                                            >
                                                <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                                                    <GoArrowUpRight className="-rotate45 group-hover:text-white text-[28px] text-pink" />
                                                </span>
                                                <span className="tool-analyzed pr-6">
                                                    Sign Up For Detailed Analysis
                                                </span>
                                            </Link>
                                        </div>
                                    )}
                            </div>
                        </div>
                        <aside className='rounded-xl border border-slate-100 bg-white p-6 sm:p-8 shadow-xl min-w-0 h-full flex flex-col'>
                            <div className="flex flex-1 flex-col">
                                <h2 className='text-[30px] sm:text-[38px] font-bold leading-tight text-blue wrap-break-word'>{ctaTitle}</h2>
                                <p className='mt-4 text-[15px] sm:text-[16px] leading-7 text-homegrey wrap-break-word'>{ctaSubtitle}</p>
                                {toolsWithBannerImage.includes(lastSegment || "") && (
                                    <div className="relative mt-6 min-h-[300px] flex-1 w-full overflow-hidden rounded-xl bg-white">
                                        <Image
                                            src="/images/Banner_tool.png"
                                            alt="Search engine marketing professionals"
                                            fill
                                            sizes="(min-width: 1280px) 40vw, 100vw"
                                            className="object-contain"
                                        />
                                    </div>
                                )}
                            </div>
                            <Link
                                href={ctaUrl}
                                target={ctaUrl.startsWith('http') ? '_blank' : undefined}
                                className='group mt-8 inline-flex w-fit max-w-full items-center justify-center gap-3 rounded-full border-2 border-lightpink bg-white p-[2px] pr-6 text-center text-[16px] font-semibold text-pink transition-all duration-300 hover:bg-white hover:shadow-lg'
                            >
                                <span className="flex min-w-[45px] h-[45px] items-center justify-center rounded-full border border-lightpink bg-lightpink text-[0px] transition-transform duration-300 group-hover:translate-x-2 group-hover:rotate-45 group-hover:bg-pink">
                                    <GoArrowUpRight className="-rotate 45 text-[28px] text-pink group-hover:text-white" />
                                    ↗
                                </span>
                                {ctaText}
                            </Link>
                        </aside>
                        </div>
                        {renderResultsSection()}
                    </div>
                    
                    <div className='flex justify-center items-center'>
                        {lastSegment === "backlink-maker" && (
                            <div className="mt-10 w-fit">
                                <button
                                    type="submit"
                                    className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
                                >
                                    <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                                        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pink" />
                                    </span>
                                    <span className="tool-analyzed">
                                        <Link target="_blank" href="https://www.vefogix.com/seo-tools/backlink-generator/">
                                            Generate High-Quality Backlinks Instantly
                                        </Link>
                                    </span>
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="bg-white shadow-sm mt-10 py-5 lg:h-[730px] rounded-lg lg:w-[95%] 2xl:w-[75%] relative gap-6 mx-auto px-4 flex-col lg:flex-row flex w-full">
                        <aside>
                            <div className="min-w-[200px] rounded-lg p-4 bg-blue shadow-sm sticky! top-16 flex flex-wrap justify-center lg:justify-start lg:flex-col gap-4">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.5 }}
                                    className={`p-3 cursor-pointer bg-white rounded-md ${
                                        activeCategory === "all" ? "text-pink shadow-sm font-bold bg-lightblue" : ""
                                    }`}
                                    onClick={() => {
                                        handleCategoryClick("all");
                                        setisloading(true);
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                    }}
                                >
                                    All tools
                                </motion.div>
                                {category?.map((cat: any, index: number) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            delay: (index / 4) * 2,
                                            duration: 0.5,
                                        }}
                                        onClick={() => {
                                            setisloading(true);
                                            handleCategoryClick(cat);
                                            setshowalll(true);
                                            window.scrollTo({ top: 0, behavior: "smooth" });
                                        }}
                                        className={`cursor-pointer p-3 bg-white rounded-md ${
                                            activeCategory === cat ? "text-pink shadow-sm font-bold bg-lightblue" : ""
                                        }`}
                                    >
                                        {cat}
                                    </motion.div>
                                ))}
                            </div>
                        </aside>
                        <div className="w-full overflow-y-auto">
                            {isloading ? (
                                <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
                                    <div className="loader"></div>
                                </div>
                            ) : activeCategory === "all" ? (
                                <div>
                                    <div className="text-black mb-4 font-semibold text-[22px]">All Tools</div>
                                    <div className="flex gap-5 flex-1 justify-start flex-wrap items-center">
                                        {allTools?.map((tool: any, index: number) => (
                                            <Link
                                                href={`/seo-tools/${tool.slug_link}`}
                                                key={index}
                                                className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
                                            >
                                                <div
                                                    className="bg-lightblue hover:shadow-lg p-5 
                                                    group flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
                                                    transition-all duration-300 ease-in-out transform hover:scale-105"
                                                >
                                                    <div className="flex w-full justify-between gap-5">
                                                        <div
                                                            className="h-[60px] w-[60px] 2xl:min-h-[80px] rounded-lg flex 
                                                            justify-center items-center 2xl:min-w-[80px]
                                                            bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
                                                        >
                                                            <Image
                                                                src={tool?.image || "/placeholder.svg"}
                                                                height={50}
                                                                width={50}
                                                                alt={tool?.image_alt}
                                                                className="transition-all w-[40px] h-[40px] 2xl:w-[50px] 2xl:h-[50px] duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
                                                            />
                                                        </div>
                                                        <span className="flex duration-300 justify-center group-hover:-rotate-45 text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
                                                            <BsArrowRight className="" />
                                                        </span>
                                                    </div>
                                                    <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
                                                        {tool?.title}
                                                    </p>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex gap-5 flex-1 justify-start flex-wrap items-center">
                                    {filteredTools?.map((category: any, index: number) => (
                                        <div key={index} className="w-full">
                                            <div className="flex justify-between bg-blue py-2 rounded-lg text-white px-8 gap-8 items-center mb-6">
                                                <div className="font-semibold text-[22px]">{category.category.title}</div>
                                                {!showalll && (
                                                    <div
                                                        className="flex hover:cursor-pointer text-white bg-pink hover:bg-blue hover:bg-white px-3 
                                                        py-1 duration-200 rounded-md hover:text-pink text-nowrap items-center text-[16px] text-blue gap-3"
                                                        onClick={() => {
                                                            setisloading(true);
                                                            setshowalll(true);
                                                            handleCategoryClick(category.category.title);
                                                            window.scrollTo({ top: 0, behavior: "smooth" });
                                                        }}
                                                    >
                                                        View all <GoArrowRight />
                                                    </div>
                                                )}
                                            </div>
                                            {showalll ? (
                                                <div>
                                                    {isloading ? (
                                                        <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
                                                            <div className="loader"></div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex gap-5 flex-1 justify-start flex-wrap items-center">
                                                            {category.tools.map((tool: any, toolIndex: number) => (
                                                                <Link
                                                                    href={`/seo-tools/${tool.slug_link}`}
                                                                    key={toolIndex}
                                                                    className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
                                                                >
                                                                    <div
                                                                        className="bg-lightblue hover:shadow-lg p-5 
                                                                        group flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
                                                                        transition-all duration-300 ease-in-out transform hover:scale-105"
                                                                    >
                                                                        <div className="flex w-full justify-between gap-5">
                                                                            <div
                                                                                className="min-h-[80px] rounded-lg flex 
                                                                                justify-center items-center min-w-[80px] bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
                                                                            >
                                                                                <Image
                                                                                    src={tool?.image || "/placeholder.svg"}
                                                                                    height={50}
                                                                                    width={50}
                                                                                    alt={tool?.image_alt}
                                                                                    className="transition-all duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
                                                                                />
                                                                            </div>
                                                                            <span className="flex duration-300 justify-center group-hover:-rotate-45 text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
                                                                                <BsArrowRight className="" />
                                                                            </span>
                                                                        </div>
                                                                        <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
                                                                            {tool?.title}
                                                                        </p>
                                                                    </div>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <div className="">
                                                    {isloading ? (
                                                        <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
                                                            <div className="loader"></div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex gap-5 flex-1 w-full justify-start flex-wrap items-center">
                                                            {category.tools.slice(0, 4).map((tool: any, toolIndex: number) => (
                                                                <Link
                                                                    href={`/seo-tools/${tool.slug_link}`}
                                                                    key={toolIndex}
                                                                    className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
                                                                >
                                                                    <div
                                                                        className="bg-lightblue hover:shadow-lg p-5 
                                                                        group flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
                                                                        transition-all duration-300 ease-in-out transform hover:scale-105"
                                                                    >
                                                                        <div className="flex w-full justify-between gap-5">
                                                                            <div
                                                                                className="min-h-[80px] rounded-lg flex 
                                                                                justify-center items-center min-w-[80px] bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
                                                                            >
                                                                                <Image
                                                                                    src={tool?.image || "/placeholder.svg"}
                                                                                    height={50}
                                                                                    width={50}
                                                                                    alt={tool?.image_alt}
                                                                                    className="transition-all duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
                                                                                />
                                                                            </div>
                                                                            <span className="flex justify-center duration-300 group-hover:-rotate-45 text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
                                                                                <BsArrowRight className="" />
                                                                            </span>
                                                                        </div>
                                                                        <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
                                                                            {tool?.title}
                                                                        </p>
                                                                    </div>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className='bg-white relative flex justify-between gap-3 xl:w-[77%] mx-auto px-4 w-full my-10'>
                        {tools_body?.body && (
                            <div className='w-full rounded-xl border-slate-100 border h-full py-8 px-6 shadow-lg'>
                                <div>
                                    <div className='my-8 md:px-4'>
                                        <StyledWrapper>
                                            <div dangerouslySetInnerHTML={{ __html: tools_body?.body || 'body is null' }} />
                                        </StyledWrapper>
                                    </div>
                                </div>
                            </div>
                        )}
                        <aside></aside>
                    </div>
                    
                    <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full my-10">
                        <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
                            <p className="text-homeblack font-bold text-center mb-5">
                                Best SEO Company - Find Out Tops the List
                            </p>
                            <div className="flex justify-center flex-wrap gap-4">
                                {locations?.map((country: any) => (
                                    <React.Fragment key={country.id}>
                                        <Link
                                            href={`/${country.slug.replace(/-/g, '/')}`}
                                            className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                                            bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                                            text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                                        >
                                            {country.name}
                                        </Link>
                                        
                                        {country.cities?.map((city: any) => {
                                            let path = `/${city.slug.replace(/-/g, "/")}`;

                                            if (path.startsWith("/seo/services/")) {
                                                const parts = path.split("/");
                                                if (parts.length > 4) {
                                                    const cityParts = parts.slice(3);
                                                    path = `/${parts[1]}/${parts[2]}/${cityParts.join(
                                                        "-"
                                                    )}/`;
                                                } else {
                                                    path = `${path}/`;
                                                }
                                            } else {
                                                path = `${path}/`;
                                            }

                                            return (
                                                <Link
                                                    key={city.id}
                                                    href={path}
                                                    className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
                                                    bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
                                                    text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
                                                >
                                                    {city.name}
                                                </Link>
                                            );
                                        })}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>
                
                    {tools_body?.tool_faq?.length > 0 && (
                        <div className="Faq mb-10" id="Faq">
                            <Faq
                                props={tools_body.tool_faq}
                                title={tools_body.faq_title}
                            />
                        </div>
                    )}
                </div>
            )}
        </>
    );
}

export default Tool;






































































// "use client";

// import Navbar from '@/components/CommonComponent/navbar';
// import React, { useEffect, useRef, useState } from 'react';
// import { IoIosSearch } from 'react-icons/io';
// import { usePathname } from 'next/navigation';
// import axios from 'axios';
// import { BASE_URL } from '@/util/api';
// import Link from 'next/link';
// import Image from 'next/image';
// import { IoReturnUpBackOutline } from 'react-icons/io5';
// import Loader from '@/components/CommonComponent/loader';
// import { StyledWrapper } from '@/components/Styled'
// import Sites from '@/Data/Sites.json'
// import ResultTable from '@/components/OtherComponent/ResultTable';
// import { motion } from 'framer-motion'
// import Popup from '@/components/CommonComponent/Popup'
// import { GoArrowRight, GoArrowUpRight } from 'react-icons/go';
// import { MdStar } from 'react-icons/md';
// import toast from 'react-hot-toast';
// import KeywordPlanner from '@/components/OtherComponent/Keywordsuggestion';
// import {  message } from "antd";
// import { useRouter } from 'next/navigation'
// import {city} from '@/Data/company-city'
// import { useSearchParams } from "next/navigation";
// import Faq from "@/components/Home/faqComp";
// import { BsArrowRight } from 'react-icons/bs';
// import { HiArrowTopRightOnSquare } from 'react-icons/hi2';
// import { AnimatePresence } from 'framer-motion';

// declare global {
//     interface Window {
//         grecaptcha: any;
//     }
// }
// const Tool = ({ tools, tools_body }: any) => {
//     // console.log(tools)
//     // console.log(tools_body,"uuuuuu");
//     const router = useRouter()

//     const [innerloading, setinnerloading] = useState<any>(true)
//     const pathname = usePathname();
//     const segments = pathname!.replace(/\/$/, '').split('/');
//     const lastSegment = segments.pop();
//     const [loading, setLoading] = useState<boolean>(false); // Loading state
//     const [error, setError] = useState<string | null>(null); // Error state
//     const [result, setResult] = useState<any>(null); // Result state
//     const [currentTool, setCurrentTool] = useState<any[]>([]);
//     const [showresult, setshowresult] = useState<any>(false)
//     const [displayedRows, setDisplayedRows] = useState<any[]>([]); // Initially empty
//     const [showPopup, setShowPopup] = useState(false);
//     const formRef = useRef<any>(null);
//     const [category, setCategory] = useState<any>([]);
//     const [activeCategory, setActiveCategory] = useState("all");
//     const [categoryTools, setCategoryTools] = useState<any>([]);
//     const [allTools, setAllTools] = useState<any>([]);
//     const [isloading, setisloading] = useState(false);
//     const [showalll, setshowalll] = useState(false);
//      const [locations, setLocations] = useState<any>(null);

//      const toolsWithSignupButton = [
//     "website-seo-analyzer",
//     "keywords-research-tool",
//     "keyword-ranking-checker",
//     "keyword-density-checker",
//     "link-analyzer-tool",
//     "www-redirect-checker",
//     "backlink-checker",
//     "readability-checker",
//   ]

//       const fetchLocations = async () => {
//   try {
//     const response = await axios.get(`${BASE_URL}location/seotools/website-seo-analyzer/`);
//     setLocations(response?.data?.data);
//     // console.log(response?.data?.data);
//   } catch (error: any) {
//     console.log('locations error', error);
//   }
// };

// useEffect(() => {
//   fetchLocations();
// }, []);

// const getAllTools = (data: any) => {
//     const uniqueToolsMap = new Map();
  
//     data.forEach((category: any) => {
//     category.tools.forEach((tool: any) => {
//         if (!uniqueToolsMap.has(tool.id)) {
//         uniqueToolsMap.set(tool.id, tool);
//         }
//     });
//     });

//     return Array.from(uniqueToolsMap.values());
// };


// const handleCategoryClick = (categoryTitle: string) => {
//   setActiveCategory(categoryTitle);
// };

// useEffect(() => {
//   const categories = tools?.map((item: any) => item.category.title);
//   setCategory(categories);
//   setAllTools(getAllTools(tools));
// }, [tools]);

// useEffect(() => {
//   if (activeCategory !== "all") {
//     setCategoryTools(tools?.filter((item: any) => item.category.title === activeCategory));
//   } else {
//     setshowalll(false);
//     setCategoryTools([]);
//   }
// }, [activeCategory, tools]);

// useEffect(() => {
//   if (isloading) {
//     const timer = setTimeout(() => {
//       setisloading(false);
//     }, 2000);
//     return () => clearTimeout(timer);
//   }
// }, [isloading]);

// const filteredTools = activeCategory === "all"
//   ? []
//   : categoryTools;

//     // Load the reCAPTCHA script dynamically on mount
//     useEffect(() => {
//         const script = document.createElement('script');
//         script.src = `https://www.google.com/recaptcha/api.js?render=6Ld9Q7kqAAAAACUZQAsyTE39c4sKSsf66u5um8MX`;
//         script.async = true;
//         script.onload = () => {
           
//         };
//         script.onerror = () => {
//             message.error("Failed to load reCAPTCHA script. Please refresh the page.");
//         };
//         document.body.appendChild(script);
//     }, []);
//     const handleSubmitForm = async (values: any) => {
//         if (!window.grecaptcha) {
//             message.error("reCAPTCHA failed to load. Please refresh the page.");
//             return;
//         }
//         try {
//             const token = await window.grecaptcha.execute("6Ld9Q7kqAAAAACUZQAsyTE39c4sKSsf66u5um8MX", { action: "submit" });
//             const selectedServices = Object.entries(values)
//                 .filter(([key, value]) => key.startsWith('service_') && value === true)
//                 .map(([key]) => key.replace('service_', ''))
//                 .join(';');
//             const response = await fetch(
//                 "https://api.hsforms.com/submissions/v3/integration/submit/20095080/2aeda8d3-d0a1-4624-87f7-39fea7a4d68d",
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                         fields: [
//                             { name: "firstname", value: values.firstname },
//                             // { name: "lastname", value: values.lastname },
//                             { name: "email", value: values.email },
//                             { name: "phone", value: values.phoneNumber },
//                             // { name: "select_services", value: selectedServices },
//                             // { name: "monthly_spent_budget_for_digital_marketing", value: values.monthly_spent_budget_for_digital_marketing },
//                             // { name: "0-2/facebook_company_page", value: values.social_media_profiles },
//                             { name: "0-2/website", value: values.website },
//                             { name: "message", value: values.message },
//                             // { name: "recaptcha_token", value: token },  // Send the reCAPTCHA v3 token
//                         ],
//                     }),
//                 }
//             );
//             if (response.ok) {
//                 message.success("Form submitted successfully!");
//                 formRef.current.resetFields();
//                 router.push('/thank-you');


//             } else {
//                 const errorData = await response.json();
//                 // //console.error("Error submitting form:", errorData);
//                 message.error("Failed to submit form. Please try again.");
//             }
//         } catch (error) {
//             // //console.error("Error submitting form:", error);
//             message.error("An unexpected error occurred. Please try again.");
//         }
//     };
//     useEffect(() => {
//         // Set a timer to show the popup after 5 seconds
//         const timer = setTimeout(() => {
//             setShowPopup(true);
//         }, 3000);
//         // Cleanup the timer if the component unmounts
//         return () => clearTimeout(timer);
//     }, []);
//     const searchParams = useSearchParams();
//     const websiteParam = searchParams?.get('website') || '';

//     const [formData, setFormData] = useState({
//         url: websiteParam ? decodeURIComponent(websiteParam) : '',
//         keywords: '',
//         metaTitle: '',
//         description: '',
//         depth: '',
//         pageno: '',
//         useragent: '',
//         allowpath: '',
//         disallowpath: '',
//         crawlDelay: '',
//         sitemapUrl: '',
//         strategy_input: '',
//         country_code: '',
//         device: 'desktop'

//     });
//     const progress = (displayedRows.length / Sites.sites.length) * 100;
//     const displayRowsOneByOne = (rows: any[]) => {
//         let i = 0;
//         const appendRow = () => {
//             if (i < rows.length) {
//                 setDisplayedRows((prevRows) => [...prevRows, rows[i]]);
//                 i++;
//                 // Generate a random delay between 5 and 20 seconds
//                 const randomDelay = Math.floor(Math.random() * (4000 - 2000 + 1)) + 2000
//                 setTimeout(appendRow, randomDelay); // Schedule the next row with random delay
//                 if
//                     (
//                     i == rows.length - 1
//                 ) {
//                     setinnerloading(false); //
//                 }
//             }
//         };
//         appendRow();
//         // Start the recursive process
//     };
//     useEffect(() => {
//         if (result?.length > 0) {
//             setDisplayedRows([]); // Reset displayed rows
//             displayRowsOneByOne(result);
//         }
//     }, [result]);
//     const checkBacklink = () => {
//         if (!formData.url) return; // Ensure the URL is valid before proceeding
//         const formattedDomain = formData.url.replace(/https?:\/\/|www\./g, ""); // Remove protocol and 'www.'
//         setshowresult(true); // Show the result section
//         setLoading(true); // Set loading to true
//         setError(null);        // Use setTimeout to delay the result display
//         setTimeout(() => {
//             setLoading(false); // Stop loading after 3 seconds
//             // Show the result section
//             const formattedResults = Sites?.sites.map((site: any, index: number) => ({
//                 id: index + 1, // Incremental ID
//                 Page: site.replace("{domain}", formattedDomain), // Replace `{domain}` in URLs
//                 Status: "Success", // Example status
//             }));
//             setResult(formattedResults || []);
//             setshowresult(true) // Update the state with the formatted results
//         }, 2000); // 3 seconds delay
//     };
//     useEffect(() => {
//         const foundTool = tools?.map((category: any) =>
//             category.tools.find((tool: any) => tool.slug_link === lastSegment)
//         ).find((tool: any) => tool !== undefined);
//         setCurrentTool(foundTool ? [foundTool] : []); // Wrap in an array for consistency
//     }, [tools, lastSegment]);
//     const fetchResult = async () => {
//         setshowresult(true)
//         setLoading(true); // Set loading to true
//         setError(null); // Reset error state
//         // console.log('sending data is ', { ...formData })
//   console.log('data is coming',formData)
       
//         try {
         
//             const response = await axios.post(`${BASE_URL}tools/${lastSegment}/`, {
//                 ...formData
//             });

        
            
//             setResult(response.data); // Save result in state
//             setinnerloading(true)
//             // console.log('resposned data ----', response.data);
//         } catch (error: any) {
//             setError(error.message); // Set error message
//             // console.log("Service error", error.message);
//         }
//         finally {
//             setLoading(false); // Set loading to false
//         }
//     };
//     const [inputValue, setInputValue] = useState('')
//     const handleInputChange = (e: any) => {
//         setInputValue(e.target.value)
//     }
//     const handleGetResults = async () => {
//         if (inputValue.trim() === '') {
//             toast.error('Please enter some text or a URL to analyze')
//             return
//         }
//         setResult('')
//         setshowresult(true)
//         setLoading(true); // Set loading to true
//         setError(null);
//         try {
//             // console.log('handle result called')
//             // console.log('input value:', inputValue)
//             const response = await axios.post('https://www.w3era.com/api/calculate-readability/', {
//                 input_data: inputValue,
//                 is_url: activeTab === 'website'
//             })
//             // console.log('the result is ', response.data)
//             const resultWithoutIsUrl = { ...response.data };
//             delete resultWithoutIsUrl.is_url;
//             setResult(resultWithoutIsUrl);
//         } catch (error) {
//             // //console.error('Error fetching readability scores:', error)
//             toast.error('An error occurred while analyzing the text')
//         }
//         finally {
//             setLoading(false)
//         }
//     }

//     const handleWebsiteSEOAnalyzer = () => {
//     if (!formData.url) {
//       toast.error("Please enter a URL to analyze")
//       return
//     }
//     router.push(`/website-seo-analyzer?url=${encodeURIComponent(formData.url)}`)
//   }

//     const handleSubmit = (e: React.FormEvent) => {
//        if (lastSegment === "website-seo-analyzer") {
//       handleWebsiteSEOAnalyzer()
//       return
//     }
//         setResult(null)
//         fetchResult(); // Call fetch on submit
//         window.scrollTo(0, 0);  // Scroll to the top of the page
//     };
//     const [searchTerm, setSearchTerm] = useState("");
//     const [countries, setCountries] = useState<any>([]);
//     const [showDropdown, setShowDropdown] = useState(false);


//     console.log("search Term",searchTerm)
//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const { name, value } = e.target;
//         setFormData((prevState) => ({
//             ...prevState,
//             [name]: value,
//         }));
//     };
//     const handleClear = () => {
//         setFormData({
//             url: '',
//             keywords: '',
//             metaTitle: '',
//             description: '',
//             depth: '',
//             pageno: '',
//             useragent: '',
//             allowpath: '',
//             disallowpath: '',
//             crawlDelay: '',
//             sitemapUrl: '',
//             strategy_input: ""
//             ,
//             country_code: '',
//             device: 'desktop',
//         });
//         setResult(null);
//         setshowresult(false);
//     };
//     useEffect(() => {
//         const fetchCountries = async () => {
//             if (searchTerm.length < 3) {
//                 setCountries([]);
//                 setShowDropdown(false);
//                 return;
//             }
//             setLoading(true);
//             try {
//                 const response = await fetch(
//                     `https://restcountries.com/v3.1/name/${searchTerm}`
//                 );
//                 const data = await response.json();
//                 if (response.ok) {
//                     // console.log('the locations are', data)
//                     setCountries(data);
//                     setShowDropdown(true);
//                 } else {
//                     setCountries([]);
//                 }
//             } catch (error) {
//                 // //console.error("Error fetching countries:", error);
//                 setCountries([]);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         const timeoutId = setTimeout(fetchCountries, 500); // Debounce API calls
//         return () => clearTimeout(timeoutId);
//     }, [searchTerm]);
//     const handleSelectCountry = (country: any) => {
//         setFormData((prevState) => ({
//             ...prevState,
//             country_code: country?.cca2, // Use `cca2` for country code
//         }));
//         setSearchTerm(country.name.common); // Update input field with country name
//         setShowDropdown(false);
//     };
//     const [activeTab, setActiveTab] = useState('text')

//     function generateBreadcrumb(slug: any) {
//         const parts = slug.split("/");
//         let path = "";
//         return parts.map((part: any, index: number) => {
//           path += (index === 0 ? "" : "/") + part;
//           const isLast = index === parts.length - 1;
//           return (
//             <span key={index} className="flex items-center gap-2">
//               <span>&gt;</span>
//               {isLast ? (
//                 <span className="capitalize text-gray-500">
//                   {part.replace(/-/g, " ")}
//                 </span>
//               ) : (
//                 <Link
//                   href={`/${path}`}
//                   className="text-blue hover:text-pink hover:underline capitalize"
//                 >
//                   {part.replace(/-/g, " ")}
//                 </Link>
//               )}
//             </span>
//           );
//         });
//       }
//     return (
//         <>
//             {
//                 !tools && currentTool &&
//                 <Loader />
//             }
//             {
//                 tools && currentTool &&
//                 <div>
                    
//                     {
//                         showPopup && (
//                             <motion.div
//                                 className="fixed md:bottom-10 bottom-4 bg-white border border-slate-300 right-4 md:right-10 p-2 z-50  rounded-2xl  shadow-lg"
//                                 initial={{ scale: 0, opacity: 0 }}
//                                 animate={{ scale: 1, opacity: 1 }}
//                                 exit={{ scale: 0, opacity: 0 }}
//                                 transition={{ duration: 0.3, ease: 'easeInOut' }}
//                             >
//                                 <Popup />
//                                 <div className="flex ml-2 items-center gap-4 mt-6">
//                                     <Link href="https://wranker.com/" target='_blank'>
//                                         <button className="redirect-to-app_w3era-tools-popup">
//                                             Explore Tools Now
//                                         </button>
//                                     </Link>
//                                     <button
//                                         className="text-blue font-bold underline"
//                                         onClick={() => {
//                                             setShowPopup(false);
//                                         }}
//                                     >
//                                         Skip for now
//                                     </button>
//                                 </div>
//                             </motion.div>
//                         )
//                     }
//                     <div className='w-full'>
//                         <div className='w-full bg-no-repeat bg-center min-h-[40vh] bg-[url("/images/tool-bg.png")] py-9 flex flex-col justify-center items-center'>
//                             <div className='text-[32px] lg:text-[44px] font-bold text-white'>{currentTool[0]?.title || ''}</div>
//                         </div>
//                     </div>
//                     <div className='mt-4 w-full px-4 xl:px-0 xl:w-[95%]  2xl:w-[75%] mx-auto'>

//                                 <div className="border-b border-slate-200 pb-2 grow">
//                                     <div className="flex gap-2  h-[50px] items-center">
//                                         <Link href="/" className="text-blue hover:text-pink hover:underline">
//                                             Home
//                                         </Link>
//                                         <div className="flex gap-1 items-center">{generateBreadcrumb(`seo-tools/${lastSegment}`)}</div>
//                                     </div>
//                                 </div>

//                         <div className='flex  gap-3 mt-6'>
//                             <div className='w-fit'>
//                                 <Link href={'/seo-tools'}>
//                                     <button className='bg-lightpink text-pink mb-7 p-2 px-4 text-[18px] font-medium flex justify-center gap-3 rounded-lg items-center'>
//                                         <IoReturnUpBackOutline className='text-[24px]' /> Back
//                                     </button>
//                                 </Link>
//                             </div>
//                             <button onClick={handleClear}
//                                 className=' h-fit px-7 py-[9px] rounded-md bg-lightpink text-pink font-medium  hover:bg-pink hover:text-white duration-200'>Clear</button>
//                         </div>
//                         <div className='rounded-xl p-7 shadow-xl border-slate-100 border'>
//                             <div className='bg-grey px-4 py-2 rounded-lg w-full flex items-center gap-3'>
//                                 <div className='w-[93px] h-[93px] bg-white rounded-full flex justify-center items-center'>
//                                     <Image src={currentTool?.[0]?.image || ''} height={53} width={53} alt={currentTool?.[0]?.image_alt} />
//                                 </div>
//                                 <div>
//                                     <p className='text-homeblack font-semibold text-[18px] md:text-[20px]'>{currentTool?.[0]?.title}</p>
//                                 </div>
//                             </div>
//                             {
//                                 currentTool[0]?.slug_link === 'readability-checker' &&
//                                 <div className="p-6">
//                                     <div className="border-b mb-6">
//                                         <div className="flex gap-8">
//                                             <button
//                                                 onClick={() => setActiveTab('text')}
//                                                 className={`pb-4 px-1 relative font-medium ${activeTab === 'text' ? 'text-blue' : 'text-gray-600'}`}
//                                             >
//                                                 Analyze Text
//                                                 {activeTab === 'text' && (
//                                                     <motion.div
//                                                         layoutId="activeTab"
//                                                         className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue"
//                                                     />
//                                                 )}
//                                             </button>
//                                             <button
//                                                 onClick={() => setActiveTab('website')}
//                                                 className={`pb-4 px-1 relative font-medium ${activeTab === 'website' ? 'text-blue' : 'text-gray-600'}`}
//                                             >
//                                                 Analyze Website
//                                                 {activeTab === 'website' && (
//                                                     <motion.div
//                                                         layoutId="activeTab"
//                                                         className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue"
//                                                     />
//                                                 )}
//                                             </button>
//                                         </div>
//                                     </div>
//                                     <div className="space-y-6">
//                                         <div>
//                                             <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
//                                                 {activeTab === 'text' ? 'Enter text to analyze' : 'Enter website URL'} <MdStar className="text-red-500" />
//                                             </label>
//                                             <textarea
//                                                 placeholder={activeTab === 'text' ? 'Enter your text here...' : 'https://example.com'}
//                                                 className="w-full px-3 py-2 bg-lightblue rounded-md outline-none focus:ring-2 focus:ring-blue"
//                                                 value={inputValue}
//                                                 onChange={handleInputChange}
//                                                 rows={5}
//                                             />
//                                         </div>
//                                     </div>
//                                     <div className="mt-6 flex justify-start">
//                                         <button
//                                             onClick={handleGetResults}
//                                             disabled={loading}
//                                             className="px-8 py-2 bg-pink text-white rounded-lg flex items-center gap-2 hover:scale-105 smooth3 transition-colors"
//                                         >
//                                             {loading ? 'Checking Readability...' : 'Check Readability'}
//                                         </button>
//                                     </div>
//                                 </div>
//                             }
//                             {
//                                 !(currentTool[0]?.slug_link === 'keywords-research-tool' || currentTool[0]?.slug_link === 'keywords-suggestion-tool' || currentTool[0]?.slug_link === 'robots-txt-generator' ||
//                                     currentTool[0]?.slug_link === 'readability-checker' ||
//                                     currentTool[0]?.slug_link === 'what-is-my-browser' || currentTool[0]?.slug_link === 'my-ip-address') && (
//                                     <div className='rounded-lg w-full border-grey border-2 flex justify-between items-center p-3 px-6 mt-4  bg-white'>
//                                         <input
//                                             type="text"
//                                             className='text-textGrey w-full dark:bg-white border-none outline-none text-[18px]'
//                                             placeholder='Enter url'
//                                             name='url'
//                                             onChange={handleChange}
//                                             value={formData.url}
//                                         />
//                                     </div>
//                                 )
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'keyword-position-checker' || currentTool[0]?.slug_link === 'keywords-suggestion-tool' || currentTool[0]?.slug_link ===
//                                     'meta-tag-generator') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder='Enter Your Keyword'
//                                         className='w-full dark:bg-white  border-none outline-none' name='keywords' onChange={handleChange} value={formData?.keywords} />
//                                 </div>)
//                             }
//                             <div>
//                                 {(currentTool[0]?.slug_link === 'keyword-position-checker') && (
//                                     <div className="mt-6">
//                                         <div className="flex items-center gap-4 text-sm text-homeblack mb-1">
//                                             <div className="flex items-center gap-2">
//                                                 <span className="w-5 h-5 bg-homtext-homeblack rounded flex items-center justify-center">📍</span>
//                                                 Select location <MdStar className="text-red-500" />
//                                             </div>
//                                         </div>
//                                         <div className="mt-4 relative location-dropdown">
//                                             <input
//                                                 type="text"
//                                                 name="country"
//                                                 value={searchTerm}
//                                                 onChange={(e) => {
//                                                     setSearchTerm(e.target.value);
//                                                     setShowDropdown(true);
//                                                 }}
//                                                 placeholder="Enter country name..."
//                                                 autoComplete="off"
//                                                 className="w-full dark:bg-white p-3 border border-grey rounded-lg outline-none"
//                                                 readOnly={!!formData.country_code}
//                                             />
//                                             {loading && <p className="text-gray-500 text-sm mt-1">Loading...</p>}
//                                             {showDropdown && countries.length > 0 && !formData.country_code && (
//                                                 <ul className="absolute z-10 w-full mt-1 bg-white border border-grey rounded-lg shadow-lg max-h-60 overflow-auto">
//                                                     {countries.map((country: any) => (
//                                                         <li
//                                                             key={country.cca2}
//                                                             className="px-4 py-2 cursor-pointer hover:bg-lightpink hover:text-pink transition-colors duration-150"
//                                                             onClick={() => handleSelectCountry(country)}
//                                                         >
//                                                             {country.name.common} ({country.cca2})
//                                                         </li>
//                                                     ))}
//                                                 </ul>
//                                             )}
//                                         </div>
//                                         {formData.country_code && (
//                                             <div className="mt-2 p-2 bg-lightpink text-pink rounded-lg flex justify-between items-center">
//                                                 <span>Selected: {countries.find((c: any) => c.cca2 === formData.country_code)?.name.common} ({formData.country_code})</span>
//                                                 <button
//                                                     onClick={() => {
//                                                         setFormData((prevState) => ({ ...prevState, country_code: '' }));
//                                                         setSearchTerm('');
//                                                     }}
//                                                     className="text-pink hover:text-red-600 focus:outline-none"
//                                                 >
//                                                     ✕
//                                                 </button>
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}
//                                 {/* ... rest of the component ... */}
//                             </div>
//                             {(currentTool[0]?.slug_link === 'keyword-position-checker') && (
//                                 <div className="mt-6">
//                                     <div className="flex items-center gap-4 text-sm text-homeblack mb-1">
//                                         <div className="flex items-center gap-2">
//                                             <span className="w-5 h-5 bg-homtext-homeblack rounded flex items-center justify-center">D</span>
//                                             Select device <MdStar className="text-red-500" />
//                                         </div>
//                                     </div>
//                                     <div className="mt-4 relative device-dropdown">
//                                         <select
//                                             name="device"
//                                             value={formData.device}
//                                             onChange={(e) =>
//                                                 setFormData((prevState) => ({
//                                                     ...prevState,
//                                                     device: e.target.value,
//                                                 }))
//                                             }
//                                             className="w-full dark:bg-white p-3 border border-grey rounded-lg outline-none"
//                                         >
//                                             <option value="desktop">Desktop</option>
//                                             <option value="mobile">Mobile</option>
//                                         </select>
//                                     </div>
//                                 </div>
//                             )}
//                             {
//                                 (currentTool[0]?.slug_link === 'meta-tag-generator') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder='Enter Meta Title' className='w-full dark:bg-white  border-none outline-none' name='metaTitle' onChange={handleChange}
//                                         value={formData?.metaTitle} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'keywords-research-tool') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <KeywordPlanner />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'meta-tag-generator') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder='Enter Meta Description' className='w-full dark:bg-white border-none outline-none' name='description' onChange={handleChange}
//                                         value={formData?.description} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'spider-simulator') &&
//                                 (<div className='mt-4 border-grey flex justify-between border-2 rounded-lg p-6 w-full '>
//                                     <input type="number" placeholder='Enter Crawler Depth' className='w-full dark:bg-white border-none outline-none' name='depth' onChange={handleChange} value={formData?.depth} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'spider-simulator') &&
//                                 (<div className='mt-4 border-grey flex justify-between border-2 rounded-lg p-6 w-full '>
//                                     <input type="number" placeholder='Enter Number of Pages' className='w-full dark:bg-white border-none outline-none' name='pageno'
//                                         value={formData?.pageno} onChange={handleChange} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'robots-txt-generator') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder=' Enter user agents Seprated By Coma(,)' className='w-full dark:bg-white border-none outline-none'
//                                         name='useragent' value={formData?.useragent} onChange={handleChange} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'robots-txt-generator') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder='   Enter disallow paths Seprated By Coma(,)' className='w-full dark:bg-white border-none outline-none' name='disallowpath'
//                                         value={formData?.disallowpath}
//                                         onChange={handleChange} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'robots-txt-generator') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder='   Enter allow paths Seprated By Coma(,)' name='allowpath' value={formData?.allowpath}
//                                         className='w-full dark:bg-white  border-none outline-none' onChange={handleChange} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'page-speed-checker' || currentTool[0]?.slug_link === 'pagespeed-insights-checker') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder='   Enter the strategy (mobile/desktop)' name='strategy_input' value={formData?.strategy_input}
//                                         className='w-full dark:bg-white  border-none outline-none' onChange={handleChange} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'robots-txt-generator') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder='   Enter Crawler Delay' className='w-full dark:bg-white
//                                     border-none outline-none' value={formData?.crawlDelay} name='crawlDelay' onChange={handleChange} />
//                                 </div>)
//                             }
//                             {
//                                 (currentTool[0]?.slug_link === 'robots-txt-generator') &&
//                                 (<div className='mt-4 border-grey border-2 rounded-lg p-6 w-full '>
//                                     <input type="text" placeholder='Enter sitemap URL' className='w-full dark:bg-white border-none outline-none' name='sitemapUrl'
//                                         value={formData?.sitemapUrl} onChange={handleChange} />
//                                 </div>)
//                             }
//                             {showresult && <div className=' rounded-xl p-7  mt-5 border-slate-100 border'>
//                                 {error && <p className="text-center text-red-500">{error}</p>}
//                                 {result && (
//                                     <div className=" p-2 overflow-auto">
//                                         {
//                                             lastSegment == 'backlink-maker' &&
//                                             <div className='w-full max-h-[400px] overflow-y-auto relative'>
//                                                 {/* Progress Bar Container */}
//                                                 <div className='sticky top-0 z-10 bg-gray-200 flex mb-4 h-4 rounded-full'>
//                                                     <div
//                                                         className='bg-blue h-full flex rounded-full items-center justify-center text-white'
//                                                         style={{ width: `${progress}%`, transition: 'width 0.5s ease' }}
//                                                     >
//                                                         {Math.round(progress)}%
//                                                     </div>
//                                                 </div>
//                                                 {/* Scrollable Table */}
//                                                 <div className='overflow-x-auto'>
//                                                     <table className='table-auto w-full min-w-[500px] border-collapse border border-gray-300'>
//                                                         <thead>
//                                                             <tr className='bg-gray-100 border-b'>
//                                                                 <th className='p-2 border-r'>S.no</th>
//                                                                 <th className='p-2 border-r'>Pages contain backlink</th>
//                                                                 <th className='p-2'>Status</th>
//                                                             </tr>
//                                                         </thead>
//                                                         <tbody>
//                                                             {displayedRows.map((elem: any, index: number) => (
//                                                                 <tr key={index} className='border-b'>
//                                                                     <td className='p-2 text-center border-r'>{index + 1}</td>
//                                                                     <td className='p-2 border-r'>
//                                                                         <a
//                                                                             href={elem?.Page}
//                                                                             target='_blank'
//                                                                             rel='noopener noreferrer'
//                                                                             className='text-blue-500 hover:text-blue duration-75 hover:underline'
//                                                                         >
//                                                                             {elem?.Page}
//                                                                         </a>
//                                                                     </td>
//                                                                     <td className={`p-2 ${elem?.Status === 'Success' ? 'text-green-600' : 'text-red-600'}`}>
//                                                                         {elem?.Status}
//                                                                     </td>
//                                                                 </tr>
//                                                             ))}
//                                                         </tbody>
//                                                     </table>
//                                                 </div>
//                                                 {/* Loading Indicator */}
//                                                 {innerloading && (
//                                                     <div className='flex mt-4 justify-center items-center'>
//                                                         <div className='loader'></div>
//                                                     </div>
//                                                 )}
//                                             </div>
//                                         }
//                                         {
//                                             <div>
//                                                 {!(lastSegment === 'backlink-maker' || lastSegment === 'keyword-position-checker') && <ResultTable result={result} lastSegment={lastSegment} />}
//                                             </div>
//                                         }
//                                         {
//                                             lastSegment === 'keyword-position-checker' &&
//                                             <table className="w-full border border-slate-500 text-center">
//                                                 <thead>
//                                                     <tr>
//                                                         {Object.keys(result[0]).map((key) => (
//                                                             <th key={key} className="border border-slate-200 capitalize p-2">
//                                                                 {key.replace(/_/g, " ")}
//                                                             </th>
//                                                         ))}
//                                                     </tr>
//                                                 </thead>
//                                                 <tbody>
//                                                     {result.map((item: any, rowIndex: any) => (
//                                                         <tr key={rowIndex}>
//                                                             {Object.values(item).map((value: any, colIndex) => (
//                                                                 <td key={colIndex} className="border border-slate-200 p-2">
//                                                                     {value}
//                                                                 </td>
//                                                             ))}
//                                                         </tr>
//                                                     ))}
//                                                 </tbody>
//                                             </table>
//                                         }
//                                     </div>
//                                 )}
//                                 {loading && <div className=" flex justify-center items-center">
//                                     <div className=" loader"></div>
//                                 </div>
//                                 }
//                             </div>}
//                             <div className='flex flex-wrap items-center gap-3 mt-4'>
//                                 {lastSegment === 'website-seo-analyzer' ? (
//                                     <div className="mt-4 w-fit">
//                                         <button
//                                             type="submit"
//                                              onClick={handleWebsiteSEOAnalyzer}
//                                             className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
//                                         >
//                                             <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
//                                                 <GoArrowUpRight className="-rotate-30 group-hover:text-white text-[28px] text-pink" />
//                                             </span>
//                                             <span className="tool-analyzed">
//                                                 {/* <Link href="https://app.w3era.com/">Check</Link> */}
//                                                 Check         
//                                             </span>
//                                         </button>
//                                     </div>
//                                 ) : lastSegment === 'keywords-research-tool' ? (
//                                     <div className="mt-4 w-fit">
//                                         <button
//                                             type="submit"
//                                             className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
//                                         >
//                                             <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
//                                                 <GoArrowUpRight className="-rotate-30 group-hover:text-white text-[28px] text-pink" />
//                                             </span>
//                                             <span className="tool-analyzed">
//                                                 <Link href="https://dashboard.wranker.com/keyword-research">Sign Up For Deatiled Analysis</Link>
//                                             </span>
//                                         </button>
//                                     </div>)
//                                 : (
//                                     <div>
//                                         {(lastSegment !== 'readability-checker' ) && <div
//                                             className="mt-4 w-fit"
//                                             onClick={lastSegment === 'backlink-maker' ? checkBacklink : handleSubmit}
//                                         >
//                                             <button
//                                                 type="submit"
//                                                 className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
//                                             >
//                                                 <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
//                                                     <GoArrowUpRight className="-rotate-30 group-hover:text-white text-[28px] text-pink" />
//                                                 </span>
//                                                 <span className="tool-analyzed">Check  </span>
//                                             </button>
//                                         </div>}
//                                     </div>
//                                 )
//                                 }

//                                {showresult &&
//                   result &&
//                   toolsWithSignupButton.includes(lastSegment || "") &&
//                   lastSegment !== "keywords-research-tool" && (
//                     <div className="mt-4 w-fit">
//                       <button
//                         type="submit"
//                         className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
//                       >
//                         <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
//                           <GoArrowUpRight className="-rotate-30 group-hover:text-white text-[28px] text-pink" />
//                         </span>
//                         <span className="tool-analyzed">
//                           <Link href="https://dashboard.wranker.com/">Sign Up For Detailed Analysis</Link>
//                         </span>
//                       </button>
//                     </div>
//                   )}
//                             </div>
//                         </div>
//                     </div>
//                     <div className='flex justify-center items-center'>
//                     {lastSegment === "backlink-maker" && (
//                       <div className="mt-10 w-fit">
//                         <button
//                           type="submit"
//                           className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
//                         >
//                           <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
//                             <GoArrowUpRight className="-rotate-30 group-hover:text-white text-[28px] text-pink" />
//                           </span>
//                           <span className="tool-analyzed">
//                             <Link target="_blank" href="https://www.vefogix.com/seo-tools/backlink-generator/">
//                             Generate High-Quality Backlinks Instantly
//                             </Link>
//                           </span>
//                         </button>
//                       </div>
//                     )}
//                     </div>

//                     <div className="bg-white shadow mt-10 py-5 lg:h-[730px] rounded-lg lg:w-[95%] 2xl:w-[75%] relative gap-6 mx-auto px-4 flex-col lg:flex-row flex w-full">
//   <aside>
//     <div className="min-w-[200px] rounded-lg p-4 bg-blue shadow sticky! top-16 flex flex-wrap justify-center lg:justify-start lg:flex-col gap-4">
//       <motion.div
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.2, duration: 0.5 }}
//         className={`p-3 cursor-pointer bg-white rounded-md ${
//           activeCategory === "all" ? "text-pink shadow font-bold bg-lightblue" : ""
//         }`}
//         onClick={() => {
//           handleCategoryClick("all");
//           setisloading(true);
//           window.scrollTo({ top: 0, behavior: "smooth" });
//         }}
//       >
//         All tools
//       </motion.div>
//       {category?.map((cat: any, index: number) => (
//         <motion.div
//           key={index}
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{
//             delay: (index / 4) * 2,
//             duration: 0.5,
//           }}
//           onClick={() => {
//             setisloading(true);
//             handleCategoryClick(cat);
//             setshowalll(true);
//             window.scrollTo({ top: 0, behavior: "smooth" });
//           }}
//           className={`cursor-pointer p-3 bg-white rounded-md ${
//             activeCategory === cat ? "text-pink shadow font-bold bg-lightblue" : ""
//           }`}
//         >
//           {cat}
//         </motion.div>
//       ))}
//     </div>
//   </aside>
//   <div className="w-full overflow-y-auto">
//     {isloading ? (
//       <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
//         <div className="loader"></div>
//       </div>
//     ) : activeCategory === "all" ? (
//       <div>
//         <div className="text-black mb-4 font-semibold text-[22px]">All Tools</div>
//         <div className="flex gap-5 flex-1 justify-start flex-wrap items-center">
//           {allTools?.map((tool: any, index: number) => (
//             <Link
//               href={`/seo-tools/${tool.slug_link}`}
//               key={index}
//               className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
//             >
//               <div
//                 className="bg-lightblue hover:shadow-lg p-5 
//                 group flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
//                 transition-all duration-300 ease-in-out transform hover:scale-105"
//               >
//                 <div className="flex w-full justify-between gap-5">
//                   <div
//                     className="h-[60px] w-[60px] 2xl:min-h-[80px] rounded-lg flex 
//                     justify-center items-center 2xl:min-w-[80px]
//                     bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
//                   >
//                     <Image
//                       src={tool?.image || "/placeholder.svg"}
//                       height={50}
//                       width={50}
//                       alt={tool?.image_alt}
//                       className="transition-all w-[40px] h-[40px] 2xl:w-[50px] 2xl:h-[50px] duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
//                     />
//                   </div>
//                   <span className="flex duration-300 justify-center group-hover:-rotate-45 text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
//                     <BsArrowRight className="" />
//                   </span>
//                 </div>
//                 <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
//                   {tool?.title}
//                 </p>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>
//     ) : (
//       <div className="flex gap-5 flex-1 justify-start flex-wrap items-center">
//         {filteredTools?.map((category: any, index: number) => (
//           <div key={index} className="w-full">
//             <div className="flex justify-between bg-blue py-2 rounded-lg text-white px-8 gap-8 items-center mb-6">
//               <div className="font-semibold text-[22px]">{category.category.title}</div>
//               {!showalll && (
//                 <div
//                   className="flex hover:cursor-pointer text-white bg-pink hover:bg-blue hover:bg-white px-3 
//                   py-1 duration-200 rounded-md hover:text-pink text-nowrap items-center text-[16px] text-blue gap-3"
//                   onClick={() => {
//                     setisloading(true);
//                     setshowalll(true);
//                     handleCategoryClick(category.category.title);
//                     window.scrollTo({ top: 0, behavior: "smooth" });
//                   }}
//                 >
//                   View all <GoArrowRight />
//                 </div>
//               )}
//             </div>
//             {showalll ? (
//               <div>
//                 {isloading ? (
//                   <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
//                     <div className="loader"></div>
//                   </div>
//                 ) : (
//                   <div className="flex gap-5 flex-1 justify-start flex-wrap items-center">
//                     {category.tools.map((tool: any, toolIndex: number) => (
//                       <Link
//                         href={`/seo-tools/${tool.slug_link}`}
//                         key={toolIndex}
//                         className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
//                       >
//                         <div
//                           className="bg-lightblue hover:shadow-lg p-5 
//                           group flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
//                           transition-all duration-300 ease-in-out transform hover:scale-105"
//                         >
//                           <div className="flex w-full justify-between gap-5">
//                             <div
//                               className="min-h-[80px] rounded-lg flex 
//                               justify-center items-center min-w-[80px] bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
//                             >
//                               <Image
//                                 src={tool?.image || "/placeholder.svg"}
//                                 height={50}
//                                 width={50}
//                                 alt={tool?.image_alt}
//                                 className="transition-all duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
//                               />
//                             </div>
//                             <span className="flex duration-300 justify-center group-hover:-rotate-45 text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
//                               <BsArrowRight className="" />
//                             </span>
//                           </div>
//                           <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
//                             {tool?.title}
//                           </p>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <div className="">
//                 {isloading ? (
//                   <div className="min-w-full h-[40vh] bg-light flex justify-center items-center">
//                     <div className="loader"></div>
//                   </div>
//                 ) : (
//                   <div className="flex gap-5 flex-1 w-full justify-start flex-wrap items-center">
//                     {category.tools.slice(0, 4).map((tool: any, toolIndex: number) => (
//                       <Link
//                         href={`/seo-tools/${tool.slug_link}`}
//                         key={toolIndex}
//                         className="w-full sm:w-[45%] md:w-[30%] 2xl:w-[23%]"
//                       >
//                         <div
//                           className="bg-lightblue hover:shadow-lg p-5 
//                           group flex flex-col justify-around items-center gap-4 border-slate-200 rounded-md hover:bg-white 
//                           transition-all duration-300 ease-in-out transform hover:scale-105"
//                         >
//                           <div className="flex w-full justify-between gap-5">
//                             <div
//                               className="min-h-[80px] rounded-lg flex 
//                               justify-center items-center min-w-[80px] bg-white group-hover:bg-blue group-hover:scale-110 transition-all duration-300 ease-in-out"
//                             >
//                               <Image
//                                 src={tool?.image || "/placeholder.svg"}
//                                 height={50}
//                                 width={50}
//                                 alt={tool?.image_alt}
//                                 className="transition-all duration-300 ease-in-out group-hover:brightness-0 group-hover:invert"
//                               />
//                             </div>
//                             <span className="flex justify-center duration-300 group-hover:-rotate-45 text-pink bg-white items-center min-w-[45px] h-[45px] text-[28px] rounded-full border border-white group-hover:bg-pink group-hover:text-white">
//                               <BsArrowRight className="" />
//                             </span>
//                           </div>
//                           <p className="text-[18px] group-hover:text-pink text-center font-medium transition-all duration-300 ease-in-out">
//                             {tool?.title}
//                           </p>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     )}
//   </div>
// </div>

//                     <div className='bg-white relative flex justify-between gap-3 xl:w-[77%] mx-auto px-4 w-full my-10'>
//                     {tools_body?.body && <div className='w-full rounded-xl border-slate-100 border h-full py-8 px-6 shadow-lg'>
//                             <div>
//                                 <div className='my-8 md:px-4'>
//                                     <StyledWrapper>
//                                         <div dangerouslySetInnerHTML={{ __html: tools_body?.body || 'body is null' }} />
//                                     </StyledWrapper>
//                                 </div>
//                             </div>
//                         </div>}
//                         <aside>
//                         </aside>
//                     </div>
//                      <div className="bg-white flex justify-between gap-3 xl:w-[79%] mx-auto px-4 w-full my-10">
//             <div className="w-full rounded-xl bg-lightblue border-slate-100 border h-full py-8 px-2 lg:px-6 shadow-lg">
//               <p className="text-homeblack font-bold text-center mb-5">
//                 Best SEO Company - Find Out Tops the List
//               </p>
//               <div className="flex justify-center flex-wrap gap-4">
//                 {locations?.map((country: any) => (
//                   <React.Fragment key={country.id}>
//                     <Link
//                       href={`/${country.slug.replace(/-/g, '/')}`}
//                       className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
//                        bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
//                         text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
//                     >
//                       {country.name}
//                     </Link>
                    
//                     {country.cities?.map((city: any) => {
//                         let path = `/${city.slug.replace(/-/g, "/")}`;

//                         if (path.startsWith("/seo/services/")) {
//                           const parts = path.split("/");
//                           if (parts.length > 4) {
//                             const cityParts = parts.slice(3);
//                             path = `/${parts[1]}/${parts[2]}/${cityParts.join(
//                               "-"
//                             )}/`;
//                           } else {
//                             path = `${path}/`;
//                           }
//                         } else {
//                           path = `${path}/`;
//                         }

//                         // console.log(path);

//                         return (
//                           <Link
//                             key={city.id}
//                             href={path}
//                             className="py-2 lg:py-4 border hover:text-pink border-blue text-[16px] lg:text-[18px]
//                  bg-white flex justify-center hover:border-pink items-center w-fit lg:w-[22%]
//                  text-blue font-bold hover:bg-lightpink px-4 rounded hover:bg-blue-600 transition duration-300"
//                           >
//                             {city.name}
//                           </Link>
//                         );
//                       })}
//                   </React.Fragment>
//                 ))}
//               </div>
//             </div>
//           </div>
                
//                     {tools_body?.tool_faq?.length > 0 && (
//                       <div className="Faq mb-10" id="Faq">
//                         <Faq
//                           props={tools_body.tool_faq}
//                           title={tools_body.faq_title}
//                         />
//                       </div>
//                     )}

//                 </div>
//             }
//         </>
//     );
// }
// export default Tool;
