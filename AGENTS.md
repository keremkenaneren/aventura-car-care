# AGENTS.md: AVENTURA PREMIUM CAR CARE

Shared context for every AI coding agent working on this repo (Antigravity, GitHub Copilot, Codex, Claude). Read this file fully before changing anything.

## 1. Project

A cinematic, premium, highly interactive marketing website for **AVENTURA PREMIUM CAR CARE**, a car care studio in Istanbul. It must NOT look like a typical local car wash site. Think luxury automotive campaign + experimental agency portfolio: oversized editorial typography, asymmetric layouts, full-screen reveals, masked images, parallax, purposeful motion. Every animation must have a purpose.

## 2. Business facts (use exactly, never invent others)

- Brand: AVENTURA PREMIUM CAR CARE
- Address: Olimpiyat Bulvarı, İsak Paşa Caddesi No:7, Başakşehir, İstanbul, Turkey 34494
- Phone: +90 540 009 44 44 (`tel:+905400094444`)
- WhatsApp: https://wa.me/905400094444
- Instagram: https://www.instagram.com/aventuracar/
- Google Maps: https://share.google/sIk8JAAISSseAEWeO
- Services: Premium Car Wash; Paint Correction & Polishing (Pasta Cila); Interior & Exterior Detailing; Ceramic Coating; PPF / TPU 200 Micron Paint Protection Film
- Appointments: phone and WhatsApp ONLY.
- Developer credit in footer (subtle, elegant, not an ad): "Designed & Developed by Kerem Kenan Eren"

## 3. Hard rules

- NO database, NO auth, NO booking system, NO admin panel, NO backend infrastructure.
- Do NOT fabricate testimonials, reviews, ratings, awards, certifications, statistics, customer vehicles or manufacturer partnerships. Never imply official brand partnerships.
- Vehicle brands may appear only as visual showcase content: Range Rover, Mercedes-Benz, Mercedes-AMG, G-Class, Maybach, Audi, Volkswagen, Škoda.
- Images: licensed or clearly marked replaceable placeholders only. Every placeholder must be listed in README under "Images to replace".
- Keep dependencies minimal. Do not install a library without a real reason.
- Do not create unnecessary files. Do not replace working code unnecessarily.
- Do not leave unfinished placeholder components and call the work complete.
- Work on ONE phase at a time. Do not start the next phase.

## 4. Stack

Next.js (App Router), TypeScript (strict), Tailwind CSS, GSAP + ScrollTrigger, Framer Motion (only where appropriate), Lucide React, next-intl. Three.js / R3F only if it clearly improves the experience (prefer 2D cinematic compositions over poor 3D models). Deploy: Vercel. Repo: GitHub.

## 5. Conventions

**i18n**
- Locales: `tr` (default), `en`, `ar`. Every user-visible string lives in the message files for ALL three locales. No hardcoded UI text in components.
- Arabic is RTL: use logical CSS properties (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end`), never left/right for layout. Mirror directional icons and navigation. Use a proper Arabic font.

**Themes**
- Light and dark are separate, intentionally designed palettes, not inversions. Use CSS variable tokens; never hardcode colors in components.
- Respect system preference on first visit, persist choice, no flash of wrong theme.

**Animation**
- Use the shared animation utilities (see section 7); do not write one-off GSAP setup in components when a utility exists.
- Always create animations inside `gsap.context()` (or the shared helper) and revert on unmount and locale change. No duplicated triggers.
- Respect `prefers-reduced-motion` everywhere with a sensible static fallback.
- Mobile gets lighter, dedicated variants. Never break native scrolling (no scroll-jacking on touch).
- Animate `transform` and `opacity`; avoid layout-thrashing properties.

**Components and performance**
- Server components by default; add `"use client"` only where interactivity or GSAP requires it, and keep client islands small.
- `next/image` for all images: correct `sizes`, `priority` ONLY for the hero image, lazy-load everything below the fold.
- Semantic HTML, keyboard accessible, visible focus states, aria-labels on icon-only buttons.
- No horizontal overflow at 360px and up. No console errors, no hydration warnings, no broken links.
- External links: `target="_blank"` with `rel="noopener noreferrer"`.

**Git**
- Commit after every finished phase or sub-phase, for example `phase 4a done`. Small, readable commits.

## 6. Phases and status

| Phase | Scope | Status |
|---|---|---|
| 1 | Architecture and design system | done |
| 2 | Layout, navigation, i18n, theme | done |
| 3 | Cinematic hero and animation system | done |
| 4a | Brand Experience + Automotive Showcase | done |
| 4b | Services section + Detailing Experience | done |
| 5 | Contact, location, footer | done |
| 6 | Responsive optimization and performance | done |
| 7 | Accessibility, SEO, testing, Vercel readiness | done |

Update this table when a phase is finished.

## 7. Project map (fill in / correct after inspecting the repo)

> The first agent to read this file must verify the real paths below and fix them. Do not trust them blindly.

- Animation utilities: `lib/animation.ts`, `components/motion/AnimationPrimitives.tsx`, `hooks/useReducedMotion.ts` (text reveal, masked image reveal, parallax, pinned sections, reduced-motion helper, GSAP register/cleanup helper)
- Design tokens: `app/globals.css` (Tailwind CSS v4 `@theme inline` tokens and CSS variables)
- Messages: `messages/tr.json`, `messages/en.json`, `messages/ar.json`
- Components: `components/layout/`, `components/providers/`, `components/motion/`, `components/sections/`, `components/ui/`
- Phase 4 sections: `components/sections/BrandExperienceSection.tsx`, `AutomotiveShowcaseSection.tsx`, `ServicesSection.tsx`, `DetailingExperienceSection.tsx`
- Hero and preloader: `components/sections/HeroSection.tsx`, `components/sections/IntroPreloader.tsx`, `lib/intro.ts`

## 8. Definition of done for any phase

1. `npm run build` passes; `npm run lint` and TypeScript have no errors.
2. Checked in all 3 locales (including RTL) and both themes.
3. No horizontal overflow on mobile widths; touch interactions work.
4. No console errors or hydration warnings.
5. New placeholder images are listed in the README.
6. Changes committed; status table updated.
7. Final message to the user: what was done, what was NOT done, what the next phase needs. Then stop.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
