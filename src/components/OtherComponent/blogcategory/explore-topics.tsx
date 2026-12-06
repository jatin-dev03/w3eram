"use client";

import Link from "next/link";
import { BarChart3, Search, DollarSign, ThumbsUp, Cloud, RefreshCw } from "lucide-react";
export default function ExploreTopics({ category }: any) {
  // console.log("Categories are:", category);
  return (
    <div className="py-16 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Explore More Topics</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {category?.map((topic:any) => (
          <Link
            key={topic.name} // Fixed missing key
            href={'/'} // Used correct href
            className="group flex items-start gap-8 p-4 rounded-lg transition-all duration-200 hover:bg-gray-50"
          >
            <div className="relative shrink-0">
              <div className="absolute inset-0 bg-blue text-white rounded-full scale-150 opacity-60" />
              <div className="relative w-12 h-12 flex items-center justify-center bg-blue text-white rounded-full">
                <topic.icon className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform duration-200" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex text-[20px] items-center gap-1 text-blue font-semibold mb-1 group-hover:gap-2 transition-all duration-200">
                {topic.name}
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <p className="text-homegrey text-[18px] leading-relaxed">{topic.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
