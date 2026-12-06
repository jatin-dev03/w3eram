'use client';

import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MdOutlineClose } from 'react-icons/md';

interface SeasonalPopupConfig {
  enabled: boolean;
  campaignId: string;
  campaignName: string;
  endDate: string;
  imageSrc: string;
  imageAlt: string;
  ctaHref: string;
  ctaLabel: string;
  displayDelayMs?: number;
  scrollDepthThreshold?: number;
  minScrollPx?: number;
  maxScrollPx?: number;
  targetPaths: string[];
  excludePaths?: string[];
}

const popupConfig: SeasonalPopupConfig = {
  enabled: true,
  campaignId: 'black-friday-2026',
  campaignName: 'Black Friday Sale',
  endDate: '2026-11-30T23:59:59Z',
  imageSrc: '/images/Black Friday Cyber Monday Offer.png',
  imageAlt: 'W3Era Black Friday & Cyber Monday Offer: 20% Off All Digital Marketing Services',
  ctaHref: '/get-a-free-quote',
  ctaLabel: 'Claim Your Discount',
  scrollDepthThreshold: 0.2,
  minScrollPx: 300,
  maxScrollPx: 1200,
  targetPaths: ['*'],
  excludePaths: [
    '/404',
    '/500',
    '/get-a-free-quote*',
  ],
};

const getSessionStorageKey = (campaignId: string = popupConfig.campaignId): string => {
  return `w3era:seasonal-popup:dismissed:${campaignId}`;
};

const isSessionDismissed = (campaignId: string = popupConfig.campaignId): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(getSessionStorageKey(campaignId)) === 'true';
  } catch {
    return false;
  }
};

const markSessionDismissed = (campaignId: string = popupConfig.campaignId): void => {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(getSessionStorageKey(campaignId), 'true');
  } catch {}
};

const isCampaignActive = (): boolean => {
  if (!popupConfig.enabled) {
    return false;
  }
  if (!popupConfig.endDate) {
    return false;
  }
  const expiry = new Date(popupConfig.endDate).getTime();
  if (Number.isNaN(expiry)) {
    return false;
  }
  return Date.now() < expiry;
};

// Verify no other competing promotional, dialog, or exit-intent modal is currently open
const isOtherModalOpen = (): boolean => {
  if (typeof document === 'undefined') return false;
  try {
    // 1. Check specific blog exit-intent modal marker
    const blogExitModal = document.querySelector('[aria-labelledby="blog-exit-popup-title"]');
    if (blogExitModal) {
      const style = window.getComputedStyle(blogExitModal);
      if (style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0') {
        return true;
      }
    }

    // 2. Check Ant Design modals: inspect visible .ant-modal-wrap (ignore hidden ones)
    const antModals = document.querySelectorAll('.ant-modal-wrap');
    for (const wrap of antModals) {
      if (wrap.classList.contains('ant-modal-wrap-hidden')) {
        continue;
      }
      const style = window.getComputedStyle(wrap);
      if (style.display !== 'none' && style.visibility !== 'hidden') {
        return true;
      }
    }

    // 3. Check Ant Design popovers or open call popovers
    const popovers = document.querySelectorAll('.call-popup-overlay, .ant-popover');
    for (const popover of popovers) {
      if (popover.classList.contains('ant-popover-hidden')) {
        continue;
      }
      const style = window.getComputedStyle(popover);
      if (style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0') {
        return true;
      }
    }

    // 4. Check any generic open dialogs/overlays (excluding our own seasonal popup)
    const dialogs = document.querySelectorAll('[role="dialog"], [aria-modal="true"]');
    for (const dialog of dialogs) {
      if (
        dialog.getAttribute('data-seasonal-popup') === 'true' ||
        dialog.getAttribute('aria-label') === `${popupConfig.campaignName}: 20% Off Promotion`
      ) {
        continue;
      }

      // Check hidden attributes, inertness, and closed state
      if (
        dialog.hasAttribute('hidden') ||
        dialog.getAttribute('aria-hidden') === 'true' ||
        dialog.getAttribute('data-state') === 'closed'
      ) {
        continue;
      }

      const style = window.getComputedStyle(dialog);
      if (
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        style.opacity !== '0' &&
        style.pointerEvents !== 'none'
      ) {
        const rect = dialog.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          return true;
        }
      }
    }
  } catch {}
  return false;
};

const normalizePath = (value?: string | null): string => {
  if (!value) return '/';
  const trimmed = value.trim();
  if (!trimmed || trimmed === '/') return '/';
  return trimmed.endsWith('/') ? trimmed.slice(0, -1) || '/' : trimmed;
};

const matchesPattern = (pattern: string, pathname: string): boolean => {
  const trimmedPattern = pattern.trim();
  if (!trimmedPattern) return false;
  if (trimmedPattern === '*') return true;

  if (trimmedPattern.endsWith('*')) {
    const rawPrefix = trimmedPattern.slice(0, -1);
    const normalizedPrefix = normalizePath(rawPrefix);

    if (normalizedPrefix === '/') {
      return true;
    }

    if (rawPrefix.endsWith('/')) {
      return pathname === normalizedPrefix || pathname.startsWith(`${normalizedPrefix}/`);
    }

    return (
      pathname === normalizedPrefix ||
      pathname.startsWith(`${normalizedPrefix}/`) ||
      pathname.startsWith(normalizedPrefix)
    );
  }

  const normalizedPattern = normalizePath(trimmedPattern);
  if (pathname === normalizedPattern) {
    return true;
  }

  if (normalizedPattern !== '/' && pathname.startsWith(`${normalizedPattern}/`)) {
    return true;
  }

  return false;
};

const SeasonalPopup = () => {
  const pathname = normalizePath(usePathname());
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // In-memory dismissal ref to prevent reopening during current session even before state propagates
  const isSessionDismissedRef = useRef(false);

  // References for modal DOM container, focus management, and focus trapping
  const modalContentRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const isExcluded = useMemo(() => {
    if (!popupConfig.excludePaths || popupConfig.excludePaths.length === 0) {
      return false;
    }
    return popupConfig.excludePaths.some((pattern: string) => matchesPattern(pattern, pathname));
  }, [pathname]);

  const isTargetPath = useMemo(() => {
    if (isExcluded) {
      return false;
    }
    if (popupConfig.targetPaths.includes('*') || popupConfig.targetPaths.length === 0) {
      return true;
    }
    return popupConfig.targetPaths.some((pattern: string) => matchesPattern(pattern, pathname));
  }, [isExcluded, pathname]);

  // Initial client mount and accessibility media query listener
  useEffect(() => {
    if (!isCampaignActive()) return;
    setIsMounted(true);

    if (isSessionDismissed(popupConfig.campaignId)) {
      isSessionDismissedRef.current = true;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      setIsMounted(false);
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Centralized dismissal handler for Close button, Escape key, and Backdrop click
  const handleDismiss = () => {
    isSessionDismissedRef.current = true;
    markSessionDismissed(popupConfig.campaignId);
    setIsOpen(false);
  };

  // User-intent based popup lifecycle
  useEffect(() => {
    // 1. Close any open popup immediately upon route transition
    setIsOpen(false);

    // 2. Early return if not mounted, campaign inactive, or already dismissed in this session
    if (
      !isMounted ||
      !isCampaignActive() ||
      isSessionDismissed(popupConfig.campaignId) ||
      isSessionDismissedRef.current
    ) {
      return;
    }

    // 3. Early return if route is excluded or not a target path
    if (!isTargetPath) {
      return;
    }

    let scrollListenerAttached = false;
    let idleHandle: number | undefined;
    let timeoutFallbackHandle: number | undefined;
    let observer: MutationObserver | null = null;
    let maxWaitTimer: number | undefined;
    let blurListener: (() => void) | null = null;
    let loadListener: (() => void) | null = null;

    const cancelIdle = () => {
      if (typeof window === 'undefined') return;
      const win = window as any;
      if (idleHandle !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleHandle);
        idleHandle = undefined;
      }
      if (timeoutFallbackHandle !== undefined) {
        win.clearTimeout(timeoutFallbackHandle);
        timeoutFallbackHandle = undefined;
      }
    };

    const cleanup = () => {
      if (scrollListenerAttached && typeof window !== 'undefined') {
        window.removeEventListener('scroll', handleScroll);
        scrollListenerAttached = false;
      }
      if (loadListener && typeof window !== 'undefined') {
        window.removeEventListener('load', loadListener);
        loadListener = null;
      }
      cancelIdle();
      if (maxWaitTimer !== undefined && typeof window !== 'undefined') {
        window.clearTimeout(maxWaitTimer);
        maxWaitTimer = undefined;
      }
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (blurListener) {
        blurListener();
        blurListener = null;
      }
    };

    const isFormInputActive = (): boolean => {
      if (typeof document === 'undefined') return false;
      const el = document.activeElement;
      if (!el) return false;
      const tag = el.tagName.toLowerCase();
      return (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        el.getAttribute('contenteditable') === 'true'
      );
    };

    const tryDisplayPopup = () => {
      // Re-verify eligibility and dismissal state before opening
      if (
        !isCampaignActive() ||
        isSessionDismissed(popupConfig.campaignId) ||
        isSessionDismissedRef.current
      ) {
        cleanup();
        return;
      }

      // Ensure not an error or 404 page
      if (typeof document !== 'undefined' && document.querySelector('[data-page-type="error-or-not-found"]')) {
        cleanup();
        return;
      }

      // Do not interrupt user if currently typing in a form field
      if (isFormInputActive()) {
        const activeEl = document.activeElement;
        const onBlur = () => {
          activeEl?.removeEventListener('blur', onBlur);
          blurListener = null;
          scheduleDisplay();
        };
        activeEl?.addEventListener('blur', onBlur);
        blurListener = () => activeEl?.removeEventListener('blur', onBlur);
        return;
      }

      // Competing modal check: defer until any existing active dialog closes
      if (isOtherModalOpen()) {
        if (!observer && typeof document !== 'undefined') {
          observer = new MutationObserver(() => {
            if (!isOtherModalOpen()) {
              cleanup();
              scheduleDisplay();
            }
          });

          observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'data-state'],
          });

          maxWaitTimer = window.setTimeout(() => {
            cleanup();
          }, 30000);
        }
        return;
      }

      cleanup();
      setIsOpen(true);
    };

    const scheduleDisplay = () => {
      cancelIdle();
      if (typeof window === 'undefined') return;
      const win = window as any;
      try {
        if (typeof win.requestIdleCallback === 'function') {
          idleHandle = win.requestIdleCallback(tryDisplayPopup, { timeout: 1500 });
          return;
        }
      } catch {
        // Fall back to setTimeout if requestIdleCallback encounters any environment issue
      }
      timeoutFallbackHandle = win.setTimeout(tryDisplayPopup, 200);
    };

    const handleScroll = () => {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;

      // Handle pages with no scrollable height (unscrollable)
      if (scrollableHeight <= 0) {
        return;
      }

      // Meaningful user scroll threshold: approximately 20% of page depth, with minimum 300px and cap of 1200px.
      // On short pages (where scrollableHeight < minPx), threshold is proportional (e.g. 40%) so it never exceeds available scroll distance.
      const minPx = popupConfig.minScrollPx ?? 300;
      const maxPx = popupConfig.maxScrollPx ?? 1200;
      const ratio = popupConfig.scrollDepthThreshold ?? 0.2;
      const calculatedThreshold = Math.floor(scrollableHeight * ratio);

      const threshold = scrollableHeight <= minPx
        ? Math.max(50, Math.floor(scrollableHeight * Math.max(ratio, 0.4)))
        : Math.min(maxPx, Math.max(minPx, calculatedThreshold));

      if (scrollTop >= threshold) {
        // Meaningful user scroll confirmed: unbind scroll listener immediately
        window.removeEventListener('scroll', handleScroll);
        scrollListenerAttached = false;

        // Schedule display during browser idle time to avoid interfering with scroll frames or interactions
        scheduleDisplay();
      }
    };

    // Attach scroll listener only after window has fully loaded to stay completely off the critical rendering path
    const attachScrollListener = () => {
      if (scrollListenerAttached || typeof window === 'undefined') return;
      window.addEventListener('scroll', handleScroll, { passive: true });
      scrollListenerAttached = true;

      // If user scrolled before listener was attached, evaluate existing scroll position
      const currentScroll = window.scrollY || document.documentElement.scrollTop;
      if (currentScroll > 0) {
        handleScroll();
      }
    };

    if (typeof document !== 'undefined') {
      if (document.readyState === 'complete') {
        attachScrollListener();
      } else {
        const onLoad = () => {
          attachScrollListener();
        };
        loadListener = onLoad;
        window.addEventListener('load', onLoad);
      }
    }

    return cleanup;
  }, [pathname, isMounted, isTargetPath]);

  // Lock scroll when modal is open and restore original value on close
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Keyboard navigation: Escape key dismissal and Focus Trapping
  useEffect(() => {
    if (!isOpen) return;

    // Save previous active element for restoration on close
    previousActiveElementRef.current = document.activeElement as HTMLElement | null;

    // Focus close button when dialog opens
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      // Escape key dismissal
      if (event.key === 'Escape') {
        event.preventDefault();
        handleDismiss();
        return;
      }

      // Focus trap within modal container
      if (event.key === 'Tab' && modalContentRef.current) {
        const focusableElements = modalContentRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);

      // Restore focus to previously focused element when modal closes
      if (previousActiveElementRef.current && document.body.contains(previousActiveElementRef.current)) {
        previousActiveElementRef.current.focus();
      }
    };
  }, [isOpen]);

  // Backdrop click closes popup when clicking outside the modal content card
  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (modalContentRef.current && !modalContentRef.current.contains(event.target as Node)) {
      handleDismiss();
    }
  };

  // CTA navigation closes the popup without marking it as an explicit session dismissal
  const handleCtaClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation();
    setIsOpen(false);

    if (popupConfig.ctaHref.startsWith('http://') || popupConfig.ctaHref.startsWith('https://')) {
      return;
    }

    // For internal Next.js routes, execute clean client-side navigation in the same tab
    event.preventDefault();
    router.push(popupConfig.ctaHref);
  };

  if (!isCampaignActive() || !isMounted || !isTargetPath || !isOpen) {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      data-seasonal-popup="true"
      aria-label={`${popupConfig.campaignName}: 20% Off Promotion`}
      className={`fixed inset-0 top-0 left-0 right-0 bottom-0 z-[999999] flex items-center justify-center bg-black/65 backdrop-blur-sm px-4 py-6 overflow-y-auto w-full h-full min-h-screen cursor-pointer ${prefersReducedMotion ? '' : 'transition-opacity duration-200'}`}
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-[94vw] sm:max-w-xl md:max-w-2xl my-auto flex items-center justify-center pointer-events-none">
        {/* Subtle ambient lighting accent using W3Era brand colors (Navy #100E2E & Blue #1090D0) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 sm:-inset-5 rounded-3xl bg-gradient-to-tr from-[#1090D0]/20 via-[#100E2E]/40 to-[#EF1649]/15 blur-2xl opacity-70"
        />

        {/* Main modal card framing the promotional poster */}
        <div
          ref={modalContentRef}
          className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-[#100E2E] shadow-[0_25px_60px_-15px_rgba(16,144,208,0.2),0_25px_60px_-15px_rgba(16,14,46,0.8)] ring-1 ring-white/20 cursor-default pointer-events-auto"
          onClick={(event) => event.stopPropagation()}
        >
              {/* Accessible close (×) button: at least 44 × 44px touch target */}
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close promotional offer"
                onClick={handleDismiss}
                className="absolute right-2.5 top-2.5 sm:right-4 sm:top-4 z-30 flex h-11 w-11 sm:h-12 sm:w-12 min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#100E2E]/85 text-white/90 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#DA103F] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1090D0] shadow-md border border-white/20 active:scale-95 cursor-pointer"
              >
                <MdOutlineClose className="text-xl sm:text-2xl" />
              </button>

              {/* Clickable promotional poster navigating to campaign destination */}
              <Link
                href={popupConfig.ctaHref}
                onClick={handleCtaClick}
                aria-label={popupConfig.ctaLabel || popupConfig.imageAlt}
                className="group/cta relative block w-full aspect-[3/2] overflow-hidden cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1090D0]"
              >
                <Image
                  src={popupConfig.imageSrc}
                  alt={popupConfig.imageAlt}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 576px, 672px"
                  className="w-full h-full object-contain block select-none pointer-events-none transition-transform duration-200 group-hover/cta:scale-[1.01]"
                />

                {/* Subtle refined border highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-inset ring-white/10"
                />

                {/* Intentional promotional CTA hotspot directly mapping the "CLAIM YOUR DISCOUNT ->" pill button */}
                <span
                  aria-hidden="true"
                  className="absolute left-[38%] top-[78%] w-[54%] h-[14%] rounded-full bg-white/0 group-hover/cta:bg-white/10 transition-colors duration-200 pointer-events-none"
                />
              </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default SeasonalPopup;

export { popupConfig };
export type { SeasonalPopupConfig };
