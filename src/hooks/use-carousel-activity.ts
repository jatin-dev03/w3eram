"use client";

import { useEffect, useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import type { AutoplayType } from "embla-carousel-autoplay";

// Keep the complete carousel HTML available to crawlers and assistive technology.
// Only its measurements and event handlers wait until the section is nearby.
export function useCarouselReady() {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!element || ready) return;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, ready]);

  return { setElement, ready };
}

export function useCarouselActivity(api: EmblaCarouselType | undefined, enabled = true) {
  useEffect(() => {
    if (!api || !enabled) return;
    const element = api.rootNode();
    let inView = false;
    let stoppedByInteraction = false;
    let disposed = false;
    const autoplay = () => api.plugins().autoplay as AutoplayType | undefined;

    let autoplayUnlocked = false;
    const sync = () => {
      if (disposed) return;
      const plugin = autoplay();
      if (!plugin) return;
      const focusInside = plugin.options.stopOnFocusIn !== false &&
        element.contains(document.activeElement);
      const shouldPlay = autoplayUnlocked && inView && !document.hidden && !stoppedByInteraction && !focusInside;
      element.dataset.carouselVisible = String(inView && !document.hidden);
      if (shouldPlay && api.scrollSnapList().length > 1) {
        if (!plugin.isPlaying()) plugin.play();
      } else {
        plugin.stop();
      }
    };
    const deferSync = () => queueMicrotask(sync);
    const onPointerDown = () => {
      if (autoplay()?.options.stopOnInteraction !== false) stoppedByInteraction = true;
    };
    const onFocusIn = () => {
      const plugin = autoplay();
      if (plugin?.options.stopOnFocusIn !== false && plugin?.options.stopOnInteraction !== false) {
        stoppedByInteraction = true;
      }
      sync();
    };

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          sync();
        })
      : null;
    if (observer) observer.observe(element);
    else inView = true;

    document.addEventListener("visibilitychange", sync);
    element.addEventListener("focusin", onFocusIn);
    element.addEventListener("focusout", deferSync);
    api.on("pointerDown", onPointerDown);
    api.on("reInit", sync);
    // The plugin may restart after a drag/focus event; apply the visibility guard
    // after its current event finishes, without overriding intentional user stops.
    api.on("autoplay:play", deferSync);
    // Defer autoplay start past initial hydration & TBT window while keeping manual controls immediate.
    const unlockTimer = window.setTimeout(() => {
      autoplayUnlocked = true;
      sync();
    }, 1800);
    sync();
    return () => {
      disposed = true;
      window.clearTimeout(unlockTimer);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      element.removeEventListener("focusin", onFocusIn);
      element.removeEventListener("focusout", deferSync);
      api.off("pointerDown", onPointerDown);
      api.off("reInit", sync);
      api.off("autoplay:play", deferSync);
      autoplay()?.stop();
      delete element.dataset.carouselVisible;
    };
  }, [api, enabled]);
}
