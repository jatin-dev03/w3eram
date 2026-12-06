"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const TRACKING_PARAMS = [
  "_gl",
  "_gcl_au",
  "gclid",
  "fbclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

const TrackingParamsCleaner = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const currentParams = new URLSearchParams(searchParams.toString());
    const originalQuery = currentParams.toString();

    TRACKING_PARAMS.forEach((key) => {
      currentParams.delete(key);
    });

    const cleanedQuery = currentParams.toString();

    if (cleanedQuery === originalQuery) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const nextUrl = `${pathname}${cleanedQuery ? `?${cleanedQuery}` : ""}${window.location.hash}`;
      window.history.replaceState({}, "", nextUrl);
    }, 1200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [pathname, searchParams]);

  return null;
};

export default TrackingParamsCleaner;
