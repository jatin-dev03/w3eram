# DESIGN.md — W3Era Corporate Design System

> **Reconciliation Note:** Where generic design-system generators (e.g., `design-system/w3era/MASTER.md`) suggest placeholder palettes or fonts, **this `DESIGN.md` is authoritative** for W3Era's corporate brand identity.

## Visual Direction
- **Aesthetic:** Crisp corporate authority with high-trust editorial spacing, restrained surface contrast, and clean 1px borders (`#E2E8F0`).
- **Layout Discipline:** Max container `1280px` (`max-w-7xl` / `w3-v2-container`), consistent vertical rhythm (`py-14 lg:py-20`), zero horizontal overflow across `360px`–`1920px`.
- **Card Restraint:** Flat single-level card hierarchy (`rounded-2xl`, `border border-slate-200`, subtle elevation only where interactive); avoid nested cards inside cards.

## Color Palette & WCAG AA Contrast Tokens
- **Primary Brand Blue:** `#1090D0` (large display accents, icons, borders)
- **Accessible Primary Button / Link Blue:** `#0B6FA4` (white text `#FFFFFF`, >= 5.3:1 contrast) and `#045E8B` (light-surface text links, >= 6.8:1 contrast)
- **Sky Accent (Dark Surfaces):** `#32BBFF` (used on `#100E2E` dark backgrounds)
- **Brand Crimson / Action Red:** `#DA103F` (primary conversion CTA buttons with `#FFFFFF` text, >= 5.1:1 contrast), `#EF1649` / `#F7254B` (brand accent highlights)
- **Dark Navy Surface:** `#100E2E` / `#151337` (hero benchmark header, closing CTA section)
- **Neutrals:**
  - Primary Heading / Ink: `#100E2E`, `#0F172A`, `#333333`
  - Body Text: `#334155`, `#475569`, `#535353`
  - Muted UI Label (WCAG AA on white): `#535353` / `#475569` (minimum `text-xs` / `12px` for body/badges)
  - Soft Surfaces: `#FFFFFF`, `#F8FAFC`, `#F1F8FC` (blue tint), `#FEF1F4` (crimson tint)

## Typography
- **Primary Font Family:** `Inter` (`next/font/google` in `src/app/layout.tsx`) with system sans fallback.
- **Scale & Hierarchy:**
  - Hero `h1`: `clamp(2rem, 3.6vw, 3.25rem)`, `font-bold`, tight leading (`1.12`)
  - Section `h2`: `text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight`
  - Body copy: `text-sm sm:text-base leading-relaxed` (`#475569` / `#334155`)
  - Labels & micro-badges: minimum `12px` (`text-xs`), uppercase tracking `tracking-wider`

## Motion & Accessibility
- **Motion:** Honor `prefers-reduced-motion: reduce` across carousels (`AwardsShowcaseV2`), transitions, and interactive tabs. Avoid endless distracting marquees on the homepage.
- **Focus States:** Visible keyboard focus rings (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6FA4] focus-visible:ring-offset-2`).
- **Images:** Meaningful `alt` attributes, explicit aspect ratios, `loading="eager"` on homepage above/mid-fold visual proof cards to guarantee immediate static render.

## Homepage Component Architecture (`src/components/v2/HomeV2View.tsx`)
1. `HeroV2` — Promise + W3Era Verified Growth Benchmark (`17+`, `350+`, `150+`, `100K+`, `4.3/5`)
2. `ClientTrustV2` — Static responsive client logo grid on `/` (no endless marquee on homepage)
3. `AwardsShowcaseV2` — Auto-scrolling Embla awards showcase with centered small dots & reduced-motion support
4. `CaseStudiesV2` — Featured horizontal `Chatto` split + `Brake World` & `250% Growth in Organic Sales`
5. `ServicesShowcaseV2` — Interactive service category explorer
6. `ConnectedStrategyV2` — Unified 3-pillar `G.R.O.W.T.H.` system
7. `WrankerShowcaseV2` — Live `W3Ranker` reporting & free SEO check preview
8. `TestimonialsV2` — Featured Clutch quote + 3 video testimonial cards with metric strips
9. `CompanyAndProcessV2` — Why W3Era + 4-step delivery model
10. `PricingSectionV2` — Transparent monthly packages
11. `BlogsAndFaqV2` — Insights & interactive FAQ accordion
12. `ClosingCtaV2` — Full-bleed `#100E2E` conversion band with instant SEO URL input
