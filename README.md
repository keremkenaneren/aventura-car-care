# AVENTURA PREMIUM CAR CARE

Editorial luxury automotive detailing & surface protection website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Framer Motion**, **Lucide React**, and **next-intl**.

## Locales & Themes
- **Locales**: Turkish (`tr`, default at `/`), English (`en` at `/en`), Arabic (`ar` at `/ar`, full RTL layout with `IBM Plex Sans Arabic`).
- **Themes**: Adaptive `dark` and `light` themes via CSS custom properties, respecting `prefers-color-scheme` on first visit and persisting user selection in `localStorage` without flash.

## Development
```bash
npm run dev
npm run typecheck
npm run build
```

## Replaceable Visuals & Media Guidelines

All studio photography should be real, licensed, or studio-owned imagery with **no implied manufacturer partnerships or unauthorized brand badges**.

### Images to replace
- **Hero Visual (`public/images/hero-placeholder.jpg`)**
  - Currently uses an unbranded, debadged placeholder studio coupe image (`16:9` widescreen).
  - Replace `public/images/hero-placeholder.jpg` directly with your final high-resolution studio photograph (recommended minimum `1920×1080`, `16:9` aspect ratio, `.jpg` or `.webp`), or update the static import in `components/sections/HeroSection.tsx`.
  - `HeroSection` uses `next/image` with `priority`, `placeholder="blur"`, and `sizes="100vw"` for optimal LCP and automatic AVIF/WebP delivery. Do **not** add `priority` to below-the-fold images added in later phases.
- **Automotive Showcase (eight vehicle photographs)**
  - The current showcase uses original, logo-free vector silhouette studies, not photographs or customer-vehicle claims. Replace each visual with licensed or studio-owned, debadged imagery for Range Rover, Mercedes-Benz, Mercedes-AMG, G-Class, Maybach, Audi, Volkswagen, and Škoda.
  - Keep the existing visual-study disclaimer unless the images are confirmed studio work; do not imply manufacturer partnerships.
- **Service studies (five photographs)**
  - The current wash, paint correction, interior/exterior detailing, ceramic coating, and PPF panels use abstract CSS surface studies. Replace with one licensed or studio-owned close-up for each service.
- **Detailing experience (one macro photograph)**
  - The current surface composition is an abstract graphic. Replace it with a studio-owned or licensed paint/detailing macro that does not imply a before/after result.

## Animation Architecture
Reusable GSAP + ScrollTrigger utilities live in `lib/animation.ts` and `components/motion/AnimationPrimitives.tsx`:
- `createResponsiveGsapScope`: Wraps `gsap.context()` and `gsap.matchMedia()` for automatic React cleanup and lighter mobile variants (`< 768px`).
- `animateTextReveal` / `<TextReveal>`: Masked text entrance.
- `animateMaskedReveal` / `<MaskedReveal>`: Directional `clip-path` wipe (`RTL`-aware) + media settle.
- `animateParallax` / `<Parallax>`: Scrubbed scroll depth with reduced mobile travel.
- `createPinnedScrollTrigger` / `<PinnedSection>`: Desktop scroll-pinning that degrades cleanly to native scroll on mobile.
- All animations honor `(prefers-reduced-motion: reduce)`.
