import React from "react";
import Link from "next/link";
import Button from "@/components/CommonComponent/button";
import Image from "next/image";

// Fallback icons if API icon is missing
const ICON_MAPPING: Record<string, string> = {
  "Website SEO Audit": "/portfolio/seo-new.png",
  "Keyword Suggestions": "/portfolio/seo_suggestion.png",
  "Competitor Benchmarking": "/portfolio/competitor.png",
  "SEO Content Score": "/portfolio/keyword.png",
  "Technical Fix Tracker": "/portfolio/techinical.png",
  "UI/UX + Speed Suggestions": "/portfolio/webiste.png",
};

const W3eraSEOTools = ({ props }: any) => {
  const data = props;

  if (!data || !data.card) return null;

  return (
    <div className="w-full bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
            W3era{" "}
            <span className="text-pink">
              {data.title?.replace("W3era ", "") || ""}
            </span>
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          {/* <p className="text-xl md:text-2xl font-semibold text-gray-700">
            Powering Data-Driven SEO Decisions
          </p> */}
        </div>

        <div className="max-w-4xl mx-auto mb-16 text-center">
          <div
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: data.description || "" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {data.card.map((item: any, index: number) => {
            const iconSrc =
              item.icon?.trim() ||
              ICON_MAPPING[item.title as keyof typeof ICON_MAPPING] ||
              "/portfolio/default-icon.png";

            return (
              <div
                key={item.id || index}
                className="rounded-xl p-6 border-lightblue bg-white border-2 hover:shadow-lg transition-shadow duration-300 md:block flex justify-center items-center flex-col"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Image
                    src={iconSrc}
                    alt={item.icon_alt || item.title}
                    width={48}
                    height={48}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {item.title}
                </h3>
                <div
                  className="text-gray-600 md:text-start text-center"
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <div className="bg-blue-50 rounded-xl p-8 mb-8 max-w-4xl mx-auto">
            <p className="text-gray-600 mb-6">
              Used internally and by clients to make SEO measurable, faster, and
              more predictable.
            </p>
            <div className="flex justify-center items-center">
              <Button href="https://wranker.com/" target="_blank" rel="noopener noreferrer" content={"Try Our SEO Tools Now"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default W3eraSEOTools;
