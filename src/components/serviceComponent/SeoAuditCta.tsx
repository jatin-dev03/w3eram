"use client";

import Button from "@/components/CommonComponent/button";
import { BASE_URL } from "@/util/api";
import { Input, message } from "antd";
import { X } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Popupform = dynamic(() => import("@/components/serviceComponent/popupform"), {
  ssr: false,
});

export default function SeoAuditCta() {
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [inputError, setInputError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = showForm ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showForm]);

  const handleSeoAuditClick = async () => {
    message.destroy();
    setInputError(false);

    if (!websiteUrl) {
      message.error("Please enter a website URL");
      setInputError(true);
      return;
    }

    try {
      setSubmitting(true);

      const urlPattern =
        /^https?:\/\/(www\.)?[a-z0-9-]+(\.[a-z]{2,63})+(:\d+)?(\/[^\s?#]*)?(\?[^\s#]*)?(#[^\s]*)?$/i;

      if (!urlPattern.test(websiteUrl)) {
        message.error("Please enter a valid website URL (e.g., https://example.com)");
        setInputError(true);
        return;
      }

      const response = await fetch(`${BASE_URL}website-leads/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: websiteUrl }),
      });

      if (response.status === 200) {
        setShowForm(true);
        return;
      }

      const errorData = await response.json();
      message.error(errorData.error || "Failed to analyze website. Please try again.");
    } catch (error) {
      console.error("API Error:", error);
      message.error("An unexpected error occurred. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="w-full flex flex-col md:flex-row gap-3 items-center">
        <div className="w-full md:flex-1">
          <Input
            placeholder="Enter website URL"
            className={`w-full p-3 md:p-3 md:w-88 rounded-lg border ${
              inputError
                ? "border-red-500 focus:border-red-500"
                : "border-gray-300 focus:border-blue"
            } outline-hidden transition text-base`}
            value={websiteUrl}
            onChange={(e) => {
              setWebsiteUrl(e.target.value);
              if (inputError) setInputError(false);
            }}
            size="large"
          />
        </div>
        <div
          onClick={handleSeoAuditClick}
          className="w-full md:w-auto md:mt-3"
          style={{ pointerEvents: submitting ? "none" : "auto" }}
        >
          <Button
            content={
              submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-red-600"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Get Free Website...
                </span>
              ) : (
                "Get Free Website Audit"
              )
            }
            className="w-full md:w-auto whitespace-nowrap"
            disabled={submitting}
            loading={submitting}
          />
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-998 flex items-center justify-center overflow-y-auto">
          <div
            onClick={() => setShowForm(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
          />

          <div className="relative z-20 w-[95%] sm:w-[90%] md:w-[60%] lg:w-[50%] 2xl:w-[30%] rounded-lg border-2 border-white bg-blue transition-all duration-300 ease-out animate-in fade-in zoom-in-95">
            <button
              onClick={() => setShowForm(false)}
              className="absolute right-4 top-4 text-white transition-colors hover:text-gray-300"
              aria-label="Close audit form"
            >
              <X size={20} />
            </button>

            <Popupform
              url="https://wranker.com/"
              initialWebsite={websiteUrl}
            />
          </div>
        </div>
      )}
    </>
  );
}
