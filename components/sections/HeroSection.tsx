"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, MessageCircle, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  animateTextReveal,
  createResponsiveGsapScope,
  gsap,
  MOTION,
} from "@/lib/animation";
import { BRAND } from "@/lib/brand";
import heroPlaceholder from "@/public/images/hero-placeholder.jpg";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  const tHero = useTranslations("Hero");
  const tButtons = useTranslations("Buttons");
  const tNav = useTranslations("Navigation");
  const locale = useLocale();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const mediaWrap = mediaWrapRef.current;
    const content = contentRef.current;
    const eyebrow = eyebrowRef.current;
    const line1 = line1Ref.current;
    const line2 = line2Ref.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;
    const scrollCue = scrollCueRef.current;

    if (
      !section ||
      !mediaWrap ||
      !content ||
      !eyebrow ||
      !line1 ||
      !line2 ||
      !subtitle ||
      !cta
    ) {
      return;
    }

    const introWasPending =
      document.documentElement.getAttribute("data-intro") === "pending";
    const baseDelay = introWasPending ? 0.65 : 0.05;

    return createResponsiveGsapScope(section, {
      desktop: () => {
        // Timed editorial entrance (runs cleanly without blocking initial paint)
        gsap.from(mediaWrap, {
          scale: 1.06,
          duration: MOTION.durationSlow * 1.15,
          delay: baseDelay,
          ease: MOTION.easeOutExpo,
          clearProps: "transform",
        });

        animateTextReveal([eyebrow, line1, line2], {
          delay: baseDelay + 0.06,
          stagger: 0.09,
          yOffset: 44,
          isMobile: false,
        });

        animateTextReveal([subtitle, cta], {
          delay: baseDelay + 0.24,
          stagger: 0.08,
          yOffset: 24,
          isMobile: false,
        });

        if (scrollCue) {
          gsap.from(scrollCue, {
            opacity: 0,
            y: 12,
            duration: 0.6,
            delay: baseDelay + 0.4,
            ease: MOTION.easeOutExpo,
            clearProps: "transform,opacity",
          });
        }

        // Scroll-driven exit transition into the next section
        gsap.to(mediaWrap, {
          yPercent: 14,
          scale: 1.08,
          ease: MOTION.easeLinear,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(content, {
          y: -56,
          opacity: 0.18,
          ease: MOTION.easeLinear,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "85% top",
            scrub: true,
          },
        });
      },
      mobile: () => {
        // Lighter mobile entrance & scroll exit
        animateTextReveal([eyebrow, line1, line2, subtitle, cta], {
          delay: introWasPending ? 0.55 : 0,
          stagger: 0.06,
          yOffset: 18,
          isMobile: true,
        });

        gsap.to(mediaWrap, {
          yPercent: 6,
          ease: MOTION.easeLinear,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(content, {
          opacity: 0.45,
          ease: MOTION.easeLinear,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      },
    });
  }, [locale]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-var(--header-height))] items-end overflow-hidden bg-[var(--bg-primary)] pt-12 pb-20 sm:items-center sm:py-20"
    >
      {/* Background Studio Visual (Replaceable Placeholder — see README.md) */}
      <div
        ref={mediaWrapRef}
        className="pointer-events-none absolute inset-0 -z-20 will-change-transform"
      >
        <Image
          src={heroPlaceholder}
          alt={tHero("imageAlt")}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          quality={85}
          className="object-cover object-[72%_center] sm:object-right rtl:-scale-x-100"
        />
      </div>

      {/* Theme-adaptive & RTL-aware directional readability scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/75 to-[var(--bg-primary)]/20 sm:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden sm:block ltr:bg-gradient-to-r rtl:bg-gradient-to-l from-[var(--bg-primary)] via-[var(--bg-primary)]/84 via-45% to-[var(--bg-primary)]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-[var(--bg-primary)] to-transparent"
      />

      {/* Foreground Content */}
      <div ref={contentRef} className="layout-container relative z-10 w-full">
        <div className="max-w-3xl space-y-6 sm:space-y-8">
          <div ref={eyebrowRef} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-3.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-[var(--text-primary)] backdrop-blur-sm editorial-tracking">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              {tHero("studioBadge")}
            </span>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-secondary)] editorial-tracking">
              {tHero("eyebrow")}
            </p>
          </div>

          <h1 id="hero-heading" className="type-display-hero text-[var(--text-primary)]">
            <span className="block overflow-hidden pb-1">
              <span ref={line1Ref} className="block">
                {tHero("titleLine1")}
              </span>
            </span>
            <span className="block overflow-hidden pb-2 text-[var(--text-secondary)]">
              <span ref={line2Ref} className="block">
                {tHero("titleLine2")}
              </span>
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="max-w-xl text-[var(--text-body-lg)] leading-relaxed text-[var(--text-secondary)]"
          >
            {tHero("subtitle")}
          </p>

          {/* Direct Luxury Concierge CTAs: WhatsApp & Phone */}
          <div ref={ctaRef} className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-contrast)] transition-opacity duration-200 hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>{tNav("ctaWhatsApp")}</span>
            </a>

            <a
              href={BRAND.phoneHref}
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-6 text-sm font-medium text-[var(--text-primary)] backdrop-blur-sm transition-colors duration-200 hover:bg-[var(--surface-hover)]"
            >
              <Phone className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
              <span>{tButtons("callNow")}</span>
              <span
                dir="ltr"
                className="hidden border-s border-[var(--border-subtle)] ps-2.5 text-xs text-[var(--text-secondary)] sm:inline"
              >
                {BRAND.phoneDisplay}
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="mt-10 flex items-center justify-between border-t border-[var(--border-subtle)] pt-5 sm:mt-14">
          <a
            ref={scrollCueRef}
            href="#craft"
            className="group inline-flex min-h-11 items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] editorial-tracking"
          >
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span>{tHero("scrollCue")}</span>
          </a>

          <span
            dir="ltr"
            className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3 py-1 text-xs tracking-[0.16em] text-[var(--text-secondary)] backdrop-blur-sm sm:inline-block"
          >
            {BRAND.instagramHandle}
          </span>
        </div>
      </div>
    </section>
  );
}
