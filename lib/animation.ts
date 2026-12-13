"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

/**
 * Registers GSAP plugins once on the client side.
 */
export function registerGsap(): typeof gsap {
  if (typeof window !== "undefined" && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }
  return gsap;
}

/**
 * Returns true if the user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Motion tokens tuned for luxury automotive editorial pacing.
 */
export const MOTION = {
  easeOutExpo: "power4.out",
  easeInOutQuart: "power3.inOut",
  easeLinear: "none",
  durationFast: 0.35,
  durationBase: 0.75,
  durationSlow: 1.1,
  staggerDefault: 0.08,
} as const;

export const BREAKPOINTS = {
  desktop: "(min-width: 768px)",
  mobile: "(max-width: 767px)",
} as const;

/**
 * Creates a scoped GSAP context for safe React lifecycle cleanup.
 * Skips animation setup when the user prefers reduced motion unless `runWhenReduced` is true.
 */
export function createGsapScope(
  scope: HTMLElement | null,
  setup: (ctx: gsap.Context, reducedMotion: boolean) => void,
  options: { runWhenReduced?: boolean } = {}
): () => void {
  if (typeof window === "undefined" || !scope) {
    return () => {};
  }

  registerGsap();
  const reduced = prefersReducedMotion();

  if (reduced && !options.runWhenReduced) {
    return () => {};
  }

  const ctx = gsap.context((self) => {
    setup(self, reduced);
  }, scope);

  return () => {
    ctx.revert();
  };
}

export interface ResponsiveScopeHandlers {
  desktop?: () => void;
  mobile?: () => void;
  common?: () => void;
  onReducedMotion?: () => void;
}

/**
 * Creates a GSAP context paired with gsap.matchMedia() so animations automatically
 * apply lighter mobile variants and clean up cleanly on unmount or breakpoint change.
 */
export function createResponsiveGsapScope(
  scope: HTMLElement | null,
  handlers: ResponsiveScopeHandlers
): () => void {
  if (typeof window === "undefined" || !scope) {
    return () => {};
  }

  registerGsap();

  if (prefersReducedMotion()) {
    handlers.onReducedMotion?.();
    return () => {};
  }

  const mm = gsap.matchMedia();
  const ctx = gsap.context(() => {
    handlers.common?.();

    if (handlers.desktop) {
      mm.add(BREAKPOINTS.desktop, () => {
        handlers.desktop?.();
      });
    }

    if (handlers.mobile) {
      mm.add(BREAKPOINTS.mobile, () => {
        handlers.mobile?.();
      });
    }
  }, scope);

  return () => {
    mm.revert();
    ctx.revert();
  };
}

export interface TextRevealOptions {
  delay?: number;
  duration?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
  triggerElement?: HTMLElement | null;
  yOffset?: number;
}

/**
 * Masked editorial text reveal. Uses lighter travel distance on mobile.
 */
export function animateTextReveal(
  targets: gsap.TweenTarget,
  options: TextRevealOptions & { isMobile?: boolean } = {}
): gsap.core.Tween {
  const {
    delay = 0,
    duration = MOTION.durationBase,
    stagger = MOTION.staggerDefault,
    triggerOnScroll = false,
    triggerElement,
    yOffset = 36,
    isMobile = false,
  } = options;

  const y = isMobile ? Math.round(yOffset * 0.5) : yOffset;

  return gsap.from(targets, {
    y,
    opacity: 0,
    duration: isMobile ? Math.min(duration, 0.55) : duration,
    delay,
    stagger,
    ease: MOTION.easeOutExpo,
    clearProps: "transform,opacity",
    ...(triggerOnScroll && triggerElement
      ? {
          scrollTrigger: {
            trigger: triggerElement,
            start: "top 86%",
            once: true,
          },
        }
      : {}),
  });
}

export interface MaskedRevealOptions {
  direction?: "up" | "start" | "end";
  duration?: number;
  delay?: number;
  scaleFrom?: number;
  triggerOnScroll?: boolean;
  isMobile?: boolean;
}

/**
 * Architectural clip-path reveal for media containers and optional inner image scale settle.
 */
export function animateMaskedReveal(
  container: HTMLElement,
  mediaEl?: HTMLElement | null,
  options: MaskedRevealOptions = {}
): gsap.core.Timeline {
  const {
    direction = "up",
    duration = MOTION.durationSlow,
    delay = 0,
    scaleFrom = 1.07,
    triggerOnScroll = true,
    isMobile = false,
  } = options;

  const isRtl =
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("dir") === "rtl";

  let fromClip = "inset(100% 0% 0% 0%)";
  if (direction === "start") {
    fromClip = isRtl ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";
  } else if (direction === "end") {
    fromClip = isRtl ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)";
  }

  const tl = gsap.timeline({
    delay,
    ...(triggerOnScroll
      ? {
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
        }
      : {}),
  });

  if (isMobile) {
    tl.from(container, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: MOTION.easeOutExpo,
      clearProps: "transform,opacity",
    });
  } else {
    tl.fromTo(
      container,
      { clipPath: fromClip },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration,
        ease: MOTION.easeInOutQuart,
        clearProps: "clipPath",
      }
    );

    if (mediaEl) {
      tl.fromTo(
        mediaEl,
        { scale: scaleFrom },
        {
          scale: 1,
          duration: duration * 1.15,
          ease: MOTION.easeOutExpo,
          clearProps: "transform",
        },
        0
      );
    }
  }

  return tl;
}

export interface ParallaxOptions {
  yPercent?: number;
  triggerElement?: HTMLElement | null;
  start?: string;
  end?: string;
  isMobile?: boolean;
}

/**
 * Scrubbed scroll parallax helper with reduced displacement on mobile.
 */
export function animateParallax(
  target: gsap.TweenTarget,
  options: ParallaxOptions = {}
): gsap.core.Tween {
  const {
    yPercent = -12,
    triggerElement,
    start = "top bottom",
    end = "bottom top",
    isMobile = false,
  } = options;

  const adjustedShift = isMobile ? yPercent * 0.35 : yPercent;

  return gsap.to(target, {
    yPercent: adjustedShift,
    ease: MOTION.easeLinear,
    scrollTrigger: {
      trigger: triggerElement ?? (target as gsap.DOMTarget),
      start,
      end,
      scrub: true,
    },
  });
}

export interface PinnedSectionOptions {
  end?: string;
  scrub?: boolean | number;
  onUpdate?: (self: ScrollTrigger) => void;
  isMobile?: boolean;
}

/**
 * Scroll-pinned choreography on desktop; degrades to non-pinned passive flow on mobile
 * so touch scrolling remains native and effortless.
 */
export function createPinnedScrollTrigger(
  trigger: HTMLElement,
  options: PinnedSectionOptions = {}
): ScrollTrigger | null {
  const {
    end = "+=120%",
    scrub = 0.6,
    onUpdate,
    isMobile = false,
  } = options;

  if (isMobile) {
    return ScrollTrigger.create({
      trigger,
      start: "top 80%",
      end: "bottom 20%",
      onUpdate,
    });
  }

  return ScrollTrigger.create({
    trigger,
    start: "top top",
    end,
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
    scrub,
    onUpdate,
  });
}

export { gsap, ScrollTrigger };
