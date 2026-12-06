"use client";

import type { FormEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Mail, Phone, User, X } from "lucide-react";
import toast from "react-hot-toast";

const SESSION_KEY = "w3era_blog_exit_checklist_popup_shown";
const MIN_TIME_ON_PAGE = 60000;
const EXIT_Y_THRESHOLD = 80;
const HUBSPOT_SUBMIT_URL =
  "https://api.hsforms.com/submissions/v3/integration/submit/20095080/b691979b-50c0-4723-aa5c-7293935b47a7";
const SEO_CHECKLIST_PDF_URL =
  "https://www.w3era.com/media/uploads/2025/01/30/SEO%20Checklist%202025.pdf";

type BlogExitIntentPopupProps = {
  apidata?: {
    category?: string;
    category_slug?: string;
    title?: string;
  };
  disabled?: boolean;
};

const checklistByCategory: Record<string, string> = {
  "local-seo": "Local SEO Audit Checklist",
  "on-page-seo": "Blog Post SEO Checklist",
  seo: "Blog Post SEO Checklist",
  "link-building": "Off-Page SEO Checklist",
  "off-page-seo": "Off-Page SEO Checklist",
};

const pushTrackingEvent = (
  event: string,
  apidata?: BlogExitIntentPopupProps["apidata"],
  checklistName?: string
) => {
  if (typeof window === "undefined") return;

  (window as any).dataLayer?.push({
    event,
    blog_category: apidata?.category,
    blog_category_slug: apidata?.category_slug,
    blog_title: apidata?.title,
    checklist_name: checklistName,
  });
};

const BlogExitIntentPopup = ({ apidata, disabled = false }: BlogExitIntentPopupProps) => {
  const [hasMetTimeRequirement, setHasMetTimeRequirement] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasMetTimeRequirementRef = useRef(false);
  const isOpenRef = useRef(false);
  const disabledRef = useRef(disabled);

  const checklistName = useMemo(() => {
    const slug = apidata?.category_slug?.toLowerCase();
    const category = apidata?.category?.toLowerCase().replace(/\s+/g, "-");

    return (
      (slug && checklistByCategory[slug]) ||
      (category && checklistByCategory[category]) ||
      "SEO Audit Checklist"
    );
  }, [apidata?.category, apidata?.category_slug]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.sessionStorage.getItem(SESSION_KEY)) return undefined;

    const timer = window.setTimeout(() => {
      hasMetTimeRequirementRef.current = true;
      setHasMetTimeRequirement(true);
    }, MIN_TIME_ON_PAGE);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    hasMetTimeRequirementRef.current = hasMetTimeRequirement;
  }, [hasMetTimeRequirement]);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    disabledRef.current = disabled;
  }, [disabled]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const showPopup = () => {
      if (!hasMetTimeRequirementRef.current) return;
      if (isOpenRef.current || disabledRef.current) return;
      if (window.sessionStorage.getItem(SESSION_KEY)) return;

      window.sessionStorage.setItem(SESSION_KEY, "true");
      isOpenRef.current = true;
      setIsOpen(true);
      pushTrackingEvent("blog_exit_popup_shown", apidata, checklistName);
    };

    let lastMouseY = window.innerHeight;

    const handlePointerMove = (event: MouseEvent | PointerEvent) => {
      const isMovingUp = event.clientY < lastMouseY;
      lastMouseY = event.clientY;

      if ((isMovingUp && event.clientY <= EXIT_Y_THRESHOLD) || event.clientY <= 12) {
        showPopup();
      }
    };

    const handleTopExit = (event: MouseEvent | PointerEvent) => {
      const isLeavingPage = !event.relatedTarget;

      if (isLeavingPage && event.clientY <= EXIT_Y_THRESHOLD) {
        showPopup();
      }
    };

    document.addEventListener("mousemove", handlePointerMove, { passive: true });
    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleTopExit);
    document.addEventListener("mouseout", handleTopExit);
    document.addEventListener("pointerleave", handleTopExit);
    window.addEventListener("mouseout", handleTopExit);

    return () => {
      document.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleTopExit);
      document.removeEventListener("mouseout", handleTopExit);
      document.removeEventListener("pointerleave", handleTopExit);
      window.removeEventListener("mouseout", handleTopExit);
    };
  }, [apidata, checklistName]);

  useEffect(() => {
    if (!isOpen || typeof document === "undefined") return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const closePopup = () => {
    setIsOpen(false);
  };

  const downloadChecklist = () => {
    const link = document.createElement("a");
    link.href = SEO_CHECKLIST_PDF_URL;
    link.download = "SEO Checklist 2025.pdf";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getResponseMessage = (data: unknown, fallback: string) => {
    if (data && typeof data === "object") {
      const responseData = data as {
        message?: string;
        inlineMessage?: string;
        errors?: Array<{ message?: string }>;
      };

      return responseData.inlineMessage || responseData.message || responseData.errors?.[0]?.message || fallback;
    }

    return fallback;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const firstname = String(formData.get("firstname") || "").trim();
    const lastname = String(formData.get("lastname") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();

    setIsSubmitting(true);

    try {
      const response = await fetch(HUBSPOT_SUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: [
            { name: "firstname", value: firstname },
            { name: "lastname", value: lastname },
            { name: "phone", value: phone },
            { name: "email", value: email },
          ],
          context:
            typeof window === "undefined"
              ? undefined
              : {
                  pageUri: window.location.href,
                  pageName: document.title,
                },
        }),
      });

      const responseData = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(getResponseMessage(responseData, "Failed to submit form. Please try again."));
      }

      toast.success(getResponseMessage(responseData, "Form submitted successfully!"));
      setIsSuccess(true);
      pushTrackingEvent("blog_exit_popup_submitted", apidata, checklistName);
      downloadChecklist();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-9998 flex items-center justify-center bg-black/20 px-4 py-6 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-exit-popup-title"
    >
      <div
        className="relative w-full max-w-[640px] overflow-hidden rounded-lg bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={closePopup}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-homeblack shadow-md transition hover:bg-lightblue"
          aria-label="Close popup"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-blue px-5 py-6 text-white sm:px-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-white/85">
            Free SEO resource
          </p>
          <h2
            id="blog-exit-popup-title"
            className="max-w-[420px] text-[26px] font-bold leading-tight text-white sm:text-[32px]"
          >
            Before you go, get a free SEO checklist for your industry
          </h2>
        </div>

        <div className="px-5 py-6 sm:px-8">
          {isSuccess ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-lightblue text-blue">
                <Download className="h-7 w-7" />
              </div>
              <div>
                <p className="text-[22px] font-bold leading-tight text-homeblack">
                  Thank you. Your checklist is ready.
                </p>
                <p className="mt-2 text-[16px] leading-6 text-homegrey">
                  Your submission was successful. The SEO Checklist 2025 PDF download should start automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadChecklist}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-pink px-5 py-3 text-[16px] font-semibold text-white transition hover:bg-pinkdarker"
              >
                <Download className="h-5 w-5 shrink-0" />
                Download PDF
              </button>
            </div>
          ) : (
            <>
              <p className="mb-5 text-[16px] leading-6 text-homegrey">
                Download the {checklistName} and use it to spot quick SEO opportunities before your next update.
              </p>

              <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
                <label className="block">
                  <span className="mb-2 block text-[15px] font-medium text-homeblack">
                    First Name
                  </span>
                  <span className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 focus-within:border-blue">
                    <User className="h-5 w-5 text-homegrey" />
                    <input
                      type="text"
                      name="firstname"
                      required
                      className="w-full bg-transparent text-[16px] text-homeblack outline-hidden"
                      placeholder="Enter your first name"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-[15px] font-medium text-homeblack">
                    Last Name
                  </span>
                  <span className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 focus-within:border-blue">
                    <User className="h-5 w-5 text-homegrey" />
                    <input
                      type="text"
                      name="lastname"
                      required
                      className="w-full bg-transparent text-[16px] text-homeblack outline-hidden"
                      placeholder="Enter your last name"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-[15px] font-medium text-homeblack">
                    Email Address
                  </span>
                  <span className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 focus-within:border-blue">
                    <Mail className="h-5 w-5 text-homegrey" />
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full bg-transparent text-[16px] text-homeblack outline-hidden"
                      placeholder="Enter your email"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-[15px] font-medium text-homeblack">
                    Phone Number
                  </span>
                  <span className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 focus-within:border-blue">
                    <Phone className="h-5 w-5 text-homegrey" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full bg-transparent text-[16px] text-homeblack outline-hidden"
                      placeholder="Enter your phone number"
                    />
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-pink px-5 py-3 text-[16px] font-semibold text-white transition hover:bg-pinkdarker sm:col-span-2"
                >
                  <Download className="h-5 w-5" />
                  {isSubmitting ? "Submitting..." : "Download Free Checklist"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogExitIntentPopup;
