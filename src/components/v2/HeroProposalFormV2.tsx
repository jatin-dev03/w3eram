"use client";

import React, { useId, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Lock, ArrowRight, Loader2 } from "lucide-react";
import { getRecaptchaToken, warmRecaptcha } from "@/util/recaptcha";

const COUNTRY_CODES = [
  { code: "+91", label: "IN +91" },
  { code: "+1", label: "US +1" },
  { code: "+44", label: "UK +44" },
  { code: "+61", label: "AU +61" },
  { code: "+971", label: "AE +971" },
  { code: "+65", label: "SG +65" },
  { code: "+49", label: "DE +49" },
  { code: "+33", label: "FR +33" },
];

interface FieldErrors {
  name?: string;
  email?: string;
  phoneNumber?: string;
  website?: string;
}

export default function HeroProposalFormV2() {
  const router = useRouter();
  const idPrefix = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneCode, setPhoneCode] = useState("+91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const digitsPhone = phoneNumber.replace(/\D/g, "");
    let normalizedWebsite = website.trim();

    if (!trimmedName) {
      nextErrors.name = "Please enter your full name.";
    } else if (!/^[A-Za-z\s.'-]+$/.test(trimmedName)) {
      nextErrors.name = "Please enter a valid name using letters.";
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid work email address.";
    }

    if (digitsPhone.length !== 10) {
      nextErrors.phoneNumber = "Please enter a 10-digit phone number.";
    }

    if (!normalizedWebsite) {
      nextErrors.website = "Please enter your website URL.";
    } else {
      if (!/^https?:\/\//i.test(normalizedWebsite)) {
        normalizedWebsite = `https://${normalizedWebsite}`;
      }
      if (!/^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(normalizedWebsite)) {
        nextErrors.website = "Please enter a valid website URL (e.g. https://example.com).";
      }
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const normalizedWebsite = /^https?:\/\//i.test(website.trim())
      ? website.trim()
      : `https://${website.trim()}`;
    const digitsPhone = phoneNumber.replace(/\D/g, "");
    const fullPhoneNumber = `${phoneCode}${digitsPhone}`;

    setSubmitting(true);
    try {
      const token = await getRecaptchaToken();
      const response = await fetch(
        "https://api.hsforms.com/submissions/v3/integration/submit/20095080/eba66f02-7161-451a-95bd-d4d8a30f0a13",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: [
              { name: "firstname", value: name.trim() },
              { name: "email", value: email.trim() },
              { name: "phone", value: fullPhoneNumber },
              { name: "website", value: normalizedWebsite },
              { name: "recaptcha_token", value: token },
            ],
          }),
        }
      );

      if (response.ok) {
        toast.success("Proposal request submitted successfully!");
        setName("");
        setEmail("");
        setPhoneNumber("");
        setWebsite("");
        router.push("/thank-you");
      } else {
        toast.error("Failed to submit form. Please try again.");
      }
    } catch {
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="hero-proposal-form"
      onFocusCapture={warmRecaptcha}
      onMouseEnter={warmRecaptcha}
      onTouchStartCapture={warmRecaptcha}
      className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_rgba(16,14,46,0.08)] p-6 sm:p-8"
    >
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight">
          Let&apos;s Discuss Your Growth Goals.
        </h2>
        <p className="mt-1 text-sm text-[#535353]">
          Receive a tailored SEO &amp; SEM strategy roadmap for your website.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#535353] mb-1.5"
          >
            Full Name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined}
            className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#333333] placeholder:text-[#595E63] bg-white focus:border-[#1090D0] transition-colors"
          />
          {errors.name && (
            <p id={`${idPrefix}-name-err`} className="mt-1 text-xs font-medium text-[#DA103F]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#535353] mb-1.5"
          >
            Work Email Address
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
            className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#333333] placeholder:text-[#595E63] bg-white focus:border-[#1090D0] transition-colors"
          />
          {errors.email && (
            <p id={`${idPrefix}-email-err`} className="mt-1 text-xs font-medium text-[#DA103F]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#535353] mb-1.5"
          >
            Phone Number
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country dialing code"
              value={phoneCode}
              onChange={(e) => setPhoneCode(e.target.value)}
              className="h-11 px-2.5 rounded-lg border border-slate-300 bg-slate-50 text-sm font-medium text-[#333333] w3-v2-tabular shrink-0"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.label} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id={`${idPrefix}-phone`}
              name="phoneNumber"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value.replace(/[^\d\s-]/g, "").slice(0, 12));
                if (errors.phoneNumber)
                  setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
              }}
              aria-invalid={Boolean(errors.phoneNumber)}
              aria-describedby={errors.phoneNumber ? `${idPrefix}-phone-err` : undefined}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#333333] placeholder:text-[#595E63] bg-white focus:border-[#1090D0] transition-colors w3-v2-tabular"
            />
          </div>
          {errors.phoneNumber && (
            <p id={`${idPrefix}-phone-err`} className="mt-1 text-xs font-medium text-[#DA103F]">
              {errors.phoneNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-website`}
            className="block text-xs font-semibold uppercase tracking-wide text-[#535353] mb-1.5"
          >
            Website URL
          </label>
          <input
            id={`${idPrefix}-website`}
            name="website"
            type="url"
            placeholder="https://yourwebsite.com"
            value={website}
            onChange={(e) => {
              setWebsite(e.target.value);
              if (errors.website) setErrors((prev) => ({ ...prev, website: undefined }));
            }}
            aria-invalid={Boolean(errors.website)}
            aria-describedby={errors.website ? `${idPrefix}-website-err` : undefined}
            className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#333333] placeholder:text-[#595E63] bg-white focus:border-[#1090D0] transition-colors"
          />
          {errors.website && (
            <p id={`${idPrefix}-website-err`} className="mt-1 text-xs font-medium text-[#DA103F]">
              {errors.website}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full h-12 mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] disabled:opacity-65 text-white font-semibold text-base transition-colors cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <span>Get a Free Proposal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-xs text-[#7E8287] pt-1">
          <Lock className="w-3.5 h-3.5 text-[#1090D0] shrink-0" aria-hidden="true" />
          <span>Your information is encrypted and never shared with third parties.</span>
        </p>
      </form>
    </div>
  );
}
