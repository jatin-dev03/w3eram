This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Use Node.js 24 LTS (`.nvmrc`); Node.js 22.12 or newer is required. Install the
locked dependencies with `npm ci` on both development and deployment machines.

The app uses Next.js 16, React 19, and Tailwind CSS 4. Development and production
builds explicitly use Webpack. The custom Tailwind theme remains in
`tailwind.config.ts`; PostCSS and the DaisyUI/animation plugins use the Tailwind 4
configuration in `src/app/globals.css`.
The narrowly versioned Windows font-manifest repair remains necessary on Next.js
16.4.0; the old homepage client-manifest repair is no longer enabled.

Run `npm run lint`, `npm run typecheck`, and `npm run build` before deployment.
Start the production build with `npm run start -- --port 3101`, then run
`npm run test:upgrade` for route, hydration, image, redirect, and responsive checks.
These tests block tracking and submissions, and mock the unsubscribe endpoint.
The broader performance suite also requires a baseline server (`BASELINE_URL`).

ESLint uses React, Hooks, accessibility, and TypeScript plugins directly because
`eslint-config-next@16.4.0` still depends on vulnerable `braces` through
`fast-glob`. Next-specific lint rules are therefore absent; build, type checks,
and browser regression tests remain separate required checks. Reassess the
Next.js lint plugin when that upstream dependency is fixed. ESLint 9 is retained
for the React/accessibility plugins' supported peer ranges.

Tailwind 4 requires Safari 16.4+, Chrome 111+, and Firefox 128+.
See the [Tailwind upgrade guide](https://tailwindcss.com/docs/upgrade-guide).

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
