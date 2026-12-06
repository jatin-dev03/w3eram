"use client";

import { useEffect, useRef, useState } from "react";
import { StyledWrapper } from "@/components/Styled";
import { htmlContent } from "@/util/html";
import LearnMoreSidebar from "./LearnMoreSidebar";

type Props = {
  description?: string;
  tags: any[];
};

export default function ContentWithLearnMore({ description, tags }: Props) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [contentHeight, setContentHeight] = useState<number>(0);

  useEffect(() => {
    const node = contentRef.current;
    if (!node) return;

    const updateHeight = () => {
      setContentHeight(node.offsetHeight);
    };

    updateHeight();

    const observer = new ResizeObserver(() => {
      updateHeight();
    });

    observer.observe(node);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [description]);

  if (!description) return null;

  const hasLearnMore = tags && tags.length > 0;

  return (
    <div className="flex flex-col md:flex-row md:items-start xl:w-[95%] 2xl:w-[80%] mx-auto px-6 py-10 lg:py-10">

      <div className="w-full flex-1 min-w-0">
        <StyledWrapper className="w-full">
          <div
            ref={contentRef}
            className="text-[20px] leading-10 contentsection2 bg-white [&_h2]:mb-4"
            id="contentsection1"
            dangerouslySetInnerHTML={htmlContent(description)}
          />
        </StyledWrapper>
      </div>

      {hasLearnMore && (
        <aside
          className="hidden md:block md:w-[280px] lg:w-[320px] xl:w-[340px] shrink-0"
          style={contentHeight ? { height: `${contentHeight}px` } : undefined}
        >
          <div className="h-full">
            <LearnMoreSidebar tags={tags} />
          </div>
        </aside>
      )}

    </div>
  );
}
