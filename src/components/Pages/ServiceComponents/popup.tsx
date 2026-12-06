"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PopUp = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    let timeoutId: number | undefined;
    let idleId: number | undefined;
    const popupDelay = isDesktop ? 5000 : 6000;

    const showWhenIdle = () => {
      timeoutId = window.setTimeout(() => {
        setShowPopup(true);
      }, popupDelay);
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(showWhenIdle, { timeout: 3000 });
    } else {
      showWhenIdle();
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      if (idleId && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, []);

  const popupOverlayClass = showPopup
    ? "opacity-100 pointer-events-auto"
    : "opacity-0 pointer-events-none";

  const popupContentClass = showPopup
    ? "scale-100 opacity-100"
    : "scale-95 opacity-0";

  if (!showPopup) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-9999 transition-opacity duration-300 ${popupOverlayClass}`}
      onClick={() => setShowPopup(false)}
    >
      <div
        className={`relative bg-white rounded-2xl shadow-2xl p-0 overflow-hidden w-full max-w-[680px] transition-all duration-300 ease-out ${popupContentClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute mr-4 -right-3 bg-white shadow-lg w-10 h-10 flex items-center justify-center rounded-full text-gray-800 text-xl hover:rotate-90 hover:bg-gray-100 transition-all"
          onClick={() => setShowPopup(false)}
          aria-label="Close Popup"
        >
          x
        </button>

        <Image
          src="/Exclusive-Marketing.webp"
          alt="Exclusive Marketing Offer"
          width={680}
          height={500}
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default PopUp;
