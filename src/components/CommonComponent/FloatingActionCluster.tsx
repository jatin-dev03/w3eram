"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  MessageCircle,
  FileText,
  Calendar,
  Phone,
  X,
} from "lucide-react";

export default function FloatingActionCluster() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const popoverWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 250);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isPopoverOpen) return;

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (
        popoverWrapperRef.current &&
        !popoverWrapperRef.current.contains(e.target as Node)
      ) {
        setIsPopoverOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopoverOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPopoverOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Expanded on desktop when not scrolled, or whenever hovered/open
  const showDesktopLabel = !isScrolled || isHovered || isPopoverOpen;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* 1. Top Item: Back to Top (42px frosted-glass circular button) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className={`w-[42px] h-[42px] rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-md hover:shadow-lg text-slate-700 hover:text-[#1090D0] flex items-center justify-center transition-all duration-300 cursor-pointer ${
          isScrolled
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* 2. Middle Item: Talk to Us (46px crimson red pill) + Quick Contact Popover */}
      <div ref={popoverWrapperRef} className="relative flex flex-col items-end">
        {isPopoverOpen && (
          <div
            role="dialog"
            aria-label="Quick Contact Options"
            className="absolute bottom-full mb-3 right-0 w-64 max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-slate-200 shadow-xl p-3 text-slate-900"
          >
            <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  W3Era Team Online
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsPopoverOpen(false)}
                aria-label="Close quick contact menu"
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-1" aria-label="Quick contact actions">
              <Link
                href="/get-a-free-quote/"
                onClick={() => setIsPopoverOpen(false)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-rose-50 hover:text-[#E11D48] transition-colors"
              >
                <FileText className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                <span>Get a Free Proposal</span>
              </Link>
              <Link
                href="/get-a-free-strategy-review/"
                onClick={() => setIsPopoverOpen(false)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-rose-50 hover:text-[#E11D48] transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                <span>Book a Strategy Call</span>
              </Link>
              <a
                href="tel:+917073197281"
                onClick={() => setIsPopoverOpen(false)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-rose-50 hover:text-[#E11D48] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                <span>Call Our Team</span>
              </a>
            </nav>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsPopoverOpen((prev) => !prev)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-expanded={isPopoverOpen}
          aria-label="Talk to us"
          className={`h-[46px] rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 cursor-pointer overflow-hidden ${
            showDesktopLabel
              ? "w-[46px] sm:w-auto sm:px-4 sm:gap-2"
              : "w-[46px] px-0"
          }`}
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span
            className={`hidden sm:inline-block text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
              showDesktopLabel
                ? "max-w-[96px] opacity-100"
                : "max-w-0 opacity-0 overflow-hidden"
            }`}
          >
            Talk to us
          </span>
        </button>
      </div>

      {/* 3. Bottom Item: WhatsApp (50px circular button with self-contained pulse ring) */}
      <a
        href="https://api.whatsapp.com/send?phone=917073197281"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="relative w-[50px] h-[50px] flex items-center justify-center rounded-full"
      >
        <span
          aria-hidden="true"
          className="w3-wa-pulse-ring pointer-events-none absolute inset-0 rounded-full"
        />
        <span className="relative z-10 w-[50px] h-[50px] rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-6 h-6"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
          </svg>
        </span>
      </a>
    </div>
  );
}
