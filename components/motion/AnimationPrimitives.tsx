"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useLocale } from "next-intl";
import {
  animateMaskedReveal,
  animateParallax,
  animateTextReveal,
  createPinnedScrollTrigger,
  createResponsiveGsapScope,
} from "@/lib/animation";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  triggerOnScroll?: boolean;
}

export function TextReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 32,
  triggerOnScroll = true,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();

  useLayoutEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    return createResponsiveGsapScope(container, {
      desktop: () => {
        animateTextReveal(inner, {
          delay,
          yOffset,
          triggerOnScroll,
          triggerElement: container,
          isMobile: false,
        });
      },
      mobile: () => {
        animateTextReveal(inner, {
          delay,
          yOffset,
          triggerOnScroll,
          triggerElement: container,
          isMobile: true,
        });
      },
    });
  }, [delay, locale, triggerOnScroll, yOffset]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

interface MaskedRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "start" | "end";
  delay?: number;
  triggerOnScroll?: boolean;
}

export function MaskedReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  triggerOnScroll = true,
}: MaskedRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const media = container.querySelector<HTMLElement>("[data-reveal-media]");

    return createResponsiveGsapScope(container, {
      desktop: () => {
        animateMaskedReveal(container, media, {
          direction,
          delay,
          triggerOnScroll,
          isMobile: false,
        });
      },
      mobile: () => {
        animateMaskedReveal(container, media, {
          direction,
          delay,
          triggerOnScroll,
          isMobile: true,
        });
      },
    });
  }, [delay, direction, locale, triggerOnScroll]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  yPercent?: number;
}

export function Parallax({
  children,
  className = "",
  yPercent = -10,
}: ParallaxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    return createResponsiveGsapScope(wrapper, {
      desktop: () => {
        animateParallax(inner, {
          yPercent,
          triggerElement: wrapper,
          isMobile: false,
        });
      },
      mobile: () => {
        animateParallax(inner, {
          yPercent,
          triggerElement: wrapper,
          isMobile: true,
        });
      },
    });
  }, [locale, yPercent]);

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

interface PinnedSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  end?: string;
}

export function PinnedSection({
  children,
  className = "",
  id,
  end = "+=110%",
}: PinnedSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const locale = useLocale();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    return createResponsiveGsapScope(section, {
      desktop: () => {
        createPinnedScrollTrigger(section, {
          end,
          isMobile: false,
        });
      },
      mobile: () => {
        createPinnedScrollTrigger(section, {
          end,
          isMobile: true,
        });
      },
    });
  }, [end, locale]);

  return (
    <section ref={sectionRef} id={id} className={className}>
      {children}
    </section>
  );
}
