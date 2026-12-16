# AVENTURA PREMIUM CAR CARE

Editorial luxury automotive detailing & surface protection website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Framer Motion**, **Lucide React**, and **next-intl**.

## Locales & Themes
- **Locales**: Turkish (`tr`, default at `/`), English (`en` at `/en`), Arabic (`ar` at `/ar`, full RTL layout with `IBM Plex Sans Arabic`).
- **Themes**: Adaptive `dark` and `light` themes via CSS custom properties, respecting `prefers-color-scheme` on first visit and persisting user selection in `localStorage` without flash.

## Development
```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Deployment

Deploy this repository to Vercel using the default **Next.js** framework preset. Before the production deployment, set `NEXT_PUBLIC_SITE_URL` in the Vercel project's Production environment to the canonical HTTPS origin assigned to AVENTURA (for example, `https://your-domain.example` after replacing it with the real domain). The value is used for canonical/hreflang metadata, Open Graph URLs, JSON-LD, `sitemap.xml`, and `robots.txt`. Vercel preview builds fall back to their deployment URL; local development falls back to `http://localhost:3000`.

No other environment variables or backend services are required. For a local setup, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` only when testing against a specific local or public origin.

## Replaceable Visuals & Media Guidelines

All studio photography should be real, licensed, or studio-owned imagery with **no implied manufacturer partnerships or unauthorized brand badges**.

### Images to replace
- `public/images/hero-placeholder.jpg`: replace the hero's debadged coupe placeholder with an AVENTURA-owned or licensed studio photograph.

The hero image is the only remaining replaceable image. Service and process photos are remote Unsplash images, loaded with `next/image`, given localized alt text, and shown in monochrome in both themes. If a remote photo fails, its photo frame is removed and the remaining content expands into the available space.

### Unsplash photo sources
- [Foam car wash](https://unsplash.com/photos/black-car-being-washed-with-water-c9QxkSh-L0g)
- [Paint polishing](https://unsplash.com/photos/person-polishing-black-car-paint-QBUZNh6KxUI)
- [Interior seat cleaning](https://unsplash.com/photos/a-man-cleans-a-car-seat-inside-the-vehicle-diTehTl5O-c)
- [Ceramic coated paint and microfiber](https://unsplash.com/photos/a-microfiber-cloth-rests-on-a-shiny-blue-car-qy20XW0tSlw)
- [Hydrophobic paint surface](https://unsplash.com/photos/water-droplets-on-a-metallic-gray-car-hood-tbHzrVqZzbA)
- [Water droplets on car body](https://unsplash.com/photos/a-close-up-of-a-car-with-water-droplets-on-it-yu0U49oj03U)

## Animation Architecture
Reusable GSAP + ScrollTrigger utilities live in `lib/animation.ts` and `components/motion/AnimationPrimitives.tsx`:
- `createResponsiveGsapScope`: Wraps `gsap.context()` and `gsap.matchMedia()` for automatic React cleanup and lighter mobile variants (`< 768px`).
- `animateTextReveal` / `<TextReveal>`: Masked text entrance.
- `animateMaskedReveal` / `<MaskedReveal>`: Directional `clip-path` wipe (`RTL`-aware) + media settle.
- `animateParallax` / `<Parallax>`: Scrubbed scroll depth with reduced mobile travel.
- `createPinnedScrollTrigger` / `<PinnedSection>`: Desktop scroll-pinning that degrades cleanly to native scroll on mobile.
- All animations honor `(prefers-reduced-motion: reduce)`.
