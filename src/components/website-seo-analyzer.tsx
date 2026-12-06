"use client"
import { useCallback, useState } from "react"
import React from "react"

import axios from "axios"
import { motion, AnimatePresence } from "framer-motion"
import toast from "react-hot-toast"
import { Lock } from "lucide-react"
import Link from "next/link"
import { GoArrowUpRight } from "react-icons/go"

const WebsiteSEOAnalyzer = ({ url: initialUrl, data }: { url?: string; data?: any }) => {
  const [url, setUrl] = useState(initialUrl || "")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<any>(data || null)

  const submitAnalysis = useCallback(async (targetUrl: string) => {
    if (!targetUrl) {
      toast.error("Please enter a URL to analyze")
      return
    }

    setIsAnalyzing(true)
    try {
      const response = await axios.post("https://dashboard.wranker.com/api/seo-check/", {
        url: targetUrl,
      })
      setResult(response?.data)
    } catch (error: any) {
      toast.error(error.response?.data?.error || "An error occurred while analyzing the URL")
    }
    setIsAnalyzing(false)
  }, [])

  const handleSubmit = (urlToAnalyze?: string) => {
    const targetUrl = urlToAnalyze || url
    if (!targetUrl) {
      toast.error("Please enter a URL to analyze")
      return
    }

    void submitAnalysis(targetUrl)
  }

  React.useEffect(() => {
    setUrl(initialUrl || "")
    setResult(data || null)
  }, [initialUrl, data])

  React.useEffect(() => {
    if (data) {
      setIsAnalyzing(false)
      return
    }

    if (initialUrl) {
      void submitAnalysis(initialUrl)
    }
  }, [initialUrl, data, submitAnalysis])

  const getScoreColor = (score: any) => {
    if (score >= 80) return "#1090D0"
    if (score >= 60) return "#eab308"
    return "#ef4444"
  }

  const renderCard = (title: any, content: any, className = "", isBlurred = false) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl p-6 shadow-lg border border-gray-100 relative ${className} ${
        isBlurred ? "blur-xs pointer-events-none" : ""
      }`}
    >
      <h3 className="text-lg font-bold mb-3 text-gray-800">{title}</h3>
      <div className="text-gray-600">{content}</div>
      {isBlurred && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70 rounded-xl">
          <Lock className="w-8 h-8 text-gray-400" />
        </div>
      )}
    </motion.div>
  )


  const SEOScoreChart = ({ score }: any) => {
    const color = getScoreColor(score)
    const circumference = 2 * Math.PI * 40
    const strokeDasharray = `${(score / 100) * circumference} ${circumference}`
    return (
      <div className="relative w-32 h-32">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            className="text-gray-200"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r="40"
            cx="50"
            cy="50"
          />
          <circle
            strokeWidth="8"
            strokeLinecap="round"
            stroke={color}
            fill="transparent"
            r="40"
            cx="50"
            cy="50"
            style={{
              strokeDasharray,
              strokeDashoffset: 0,
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold" style={{ color }}>
            {score}
          </span>
        </div>
      </div>
    )
  }

  if (isAnalyzing) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          {/* <p className="text-gray-600">Analyzing your website...</p> */}
        </div>
      </div>
    )
  }

  if (!result) {
    return null
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="space-y-6 mt-6"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">SEO Analysis Results</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* SEO Score - Always visible */}
          {renderCard(
            "SEO Score",
            <div className="flex items-center space-x-4">
              <SEOScoreChart score={result.seo_score || 75} />
              <div>
                <p className="font-semibold mb-1 text-gray-800">Overall Score</p>
                <p className="text-sm text-gray-600">SEO health of your page</p>
              </div>
            </div>,
            "md:col-span-2 lg:col-span-3",
          )}

          {/* Title - Always visible */}
          {renderCard(
            "Title Tag",
            <div className="space-y-2">
              <p className="text-xs font-mono bg-gray-100 p-2 rounded text-gray-800">
                {result.title?.content || "Sample Page Title - SEO Optimized"}
              </p>
              <div className="flex items-center gap-2">
                <p className={`text-md ${result.title.optimal_length ? "text-green-500" : "text-red-500"}`}>
                        {result.title.optimal_length ? "Optimal length" : "Not optimal length"}
                      </p>
              </div>
              <p className="text-xs text-gray-500">Length: {result.title?.length || 45} characters</p>
               <p className="text-xs text-gray-500 ">Pixel Width: {result.title.pixel_width}</p>
            </div>,
          )}

          {/* Meta Description - Always visible */}
          {renderCard(
            "Meta Description",
            <div className="space-y-2">
              <p className="text-xs font-mono bg-gray-100 p-2 rounded text-gray-800">
                {result.meta_description?.content ||
                  "This is a sample meta description that provides a brief overview..."}
              </p>
              <div className="flex items-center gap-2">
                <p
                        className={`text-md ${result.meta_description.optimal_length ? "text-green-500" : "text-red-500"}`}
                      >
                        {result.meta_description.optimal_length ? "Optimal length" : "Not optimal length"}
                      </p>
              </div>
              <p className="text-xs text-gray-500">Length: {result.meta_description?.length || 155} characters</p>
              <p className="text-xs text-gray-500">Pixel Width: {result.meta_description.pixel_width}</p>
            </div>,
          )}

          {/* Word Count - Always visible */}
          {renderCard(
            "Word Count",
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{result.word_count || 1247}</p>
              <p className="text-sm text-gray-600">Total words</p>
            </div>,
          )}

          {/* Schema - Always visible */}
          {renderCard(
            "Schema Markup",
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-sm">✓</span>
                <span className="text-sm text-gray-800">Schema detected</span>
              </div>
              <p className="text-xs text-gray-600">{result.schema_message}</p>
            </div>,
          )}

          {/* Keyword Consistency - Last free section */}
          {renderCard(
            "Keyword Consistency",
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {Object.entries(result.keyword_consistency).slice(0, 4).map(([keyword, data]: any) => (
                        <div
                          key={keyword}
                          className="bg-gray-100 hover:scale-100 hover:bg-lightpink transition-all ease-in-out scale-95 p-4 rounded-lg"
                        >
                          <p className="font-semibold text-md mb-2 text-homeblack">{keyword}</p>
                          <p className="text-xs">Frequency: {data.page_frequency}</p>
                          <p className="text-xs">In title: {data.title ? "✓" : "✗"}</p>
                          <p className="text-xs">In meta: {data.meta_description_tag ? "✓" : "✗"}</p>
                          <p className="text-xs">In headings: {data.headings_tags ? "✓" : "✗"}</p>
                        </div>
                      ))}
                    </div>,
            "md:col-span-2",
          )}

          {/* Blurred sections below */}
          {renderCard(
            "Performance Analysis",
            <div className="space-y-2">
              <p className="text-sm">Images without alt: 3</p>
              <p className="text-sm">H1 tag present: Yes</p>
              <p className="text-sm">Header Tags:</p>
              <ul className="text-xs space-y-1">
                <li>H1: 1</li>
                <li>H2: 5</li>
                <li>H3: 8</li>
              </ul>
            </div>,
            "",
            true,
          )}

          {renderCard(
            "Security Analysis",
            <div className="space-y-2">
              <p className="text-sm">SSL Enabled: Yes</p>
              <p className="text-sm">HTTPS Redirect: Yes</p>
              <p className="text-sm">Security headers present</p>
            </div>,
            "",
            true,
          )}

          {renderCard(
            "Technical SEO",
            <div className="space-y-2">
              <p className="text-sm">Canonical Tag: Present</p>
              <p className="text-sm">Robots.txt: Found</p>
              <p className="text-sm">XML Sitemap: Available</p>
              <p className="text-sm">Page Speed: Good</p>
            </div>,
            "",
            true,
          )}

          {renderCard(
            "Mobile Optimization",
            <div className="space-y-2">
              <p className="text-sm">Mobile Friendly: Yes</p>
              <p className="text-sm">Viewport Meta: Present</p>
              <p className="text-sm">Touch Elements: Proper</p>
            </div>,
            "",
            true,
          )}

          {renderCard(
            "Social Media",
            <div className="space-y-2">
              <p className="text-sm">Facebook: Found</p>
              <p className="text-sm">Twitter: Found</p>
              <p className="text-sm">LinkedIn: Not Found</p>
            </div>,
            "",
            true,
          )}

          {renderCard(
            "Analytics",
            <div className="space-y-2">
              <p className="text-sm">Google Analytics: Found</p>
              <p className="text-sm">Google Tag Manager: Found</p>
              <p className="text-sm">Flash Content: None</p>
            </div>,
            "",
            true,
          )}
        </div>

        {/* Sign Up Button */}
        <div className="text-center py-6">
          <div className="bg-linear-to-r/srgb from-pink-50 to-blue-50 rounded-xl p-6 border border-pink-200">
            <Lock className="w-10 h-10 text-pink-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800 mb-2">Unlock Complete SEO Analysis</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Get detailed insights on performance, security, technical SEO, mobile optimization, and more!
            </p>
            <div className="flex justify-center items-center">
            <button
                                                            type="submit"
                                                            className="text-pink text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300"
                                                        >
                                                            <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pink group-hover:rotate-45 group-hover:translate-x-2">
                                                                <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pink" />
                                                            </span>
                                                            <span className="tool-analyzed">
                                                                <Link href="https://wranker.com/seo-tools/website-seo-analyzer/" target="_blank" rel="noopener noreferrer">Sign Up For Detailed Analysis</Link>
                                                            </span>
                                                        </button>
          </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default WebsiteSEOAnalyzer
