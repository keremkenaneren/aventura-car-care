"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { createGsapScope, gsap, MOTION } from "@/lib/animation";
import { INTRO_STORAGE_KEY } from "@/lib/intro";

export function IntroPreloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const skipContextRef = useRef<gsap.Context | null>(null);
  const locale = useLocale();
  const tIntro = useTranslations("Intro");
  const tCommon = useTranslations("Common");

  const markSeenAndClose = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    document.documentElement.removeAttribute("data-intro");
  }, []);

  const handleSkip = useCallback(() => {
    skipContextRef.current?.revert();
    skipContextRef.current = null;
    timelineRef.current?.kill();
    const overlay = overlayRef.current;
    if (!overlay) {
      markSeenAndClose();
      return;
    }

    skipContextRef.current = gsap.context(() => {
      gsap.to(overlay, {
        yPercent: -100,
        duration: 0.35,
        ease: MOTION.easeInOutQuart,
        onComplete: () => {
          markSeenAndClose();
          skipContextRef.current?.revert();
          skipContextRef.current = null;
        },
      });
    }, overlay);
  }, [markSeenAndClose]);

  useLayoutEffect(() => {
    const isPending =
      document.documentElement.getAttribute("data-intro") === "pending";
    if (!isPending) return;

    const overlay = overlayRef.current;
    const line = lineRef.current;
    const wordmark = wordmarkRef.current;
    if (!overlay || !line || !wordmark) {
      markSeenAndClose();
      return;
    }

    const cleanupScope = createGsapScope(overlay, () => {
      const tl = gsap.timeline({
        onComplete: markSeenAndClose,
      });

      timelineRef.current = tl;

      tl.fromTo(
        line,
        { scaleX: 0, transformOrigin: "50% 50%" },
        { scaleX: 1, duration: 0.45, ease: MOTION.easeOutExpo }
      )
        .fromTo(
          wordmark,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.38, ease: MOTION.easeOutExpo },
          0.12
        )
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.55,
            ease: MOTION.easeInOutQuart,
          },
          0.62
        );
    });

    return () => {
      cleanupScope();
      skipContextRef.current?.revert();
      skipContextRef.current = null;
      timelineRef.current = null;
    };
  }, [locale, markSeenAndClose]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        document.documentElement.getAttribute("data-intro") === "pending"
      ) {
        handleSkip();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSkip]);

  return (
    <div
      ref={overlayRef}
      role="region"
      aria-label={tIntro("ariaLabel")}
      className="intro-curtain fixed inset-0 z-[70] flex-col items-center justify-between bg-[#09090b] px-6 py-8 text-[#f5f3ef]"
    >
      <div className="flex w-full justify-end">
        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#f5f3ef]/80 transition-colors hover:border-white/50 hover:text-white editorial-tracking"
        >
          {tIntro("skip")}
        </button>
      </div>

      <div className="flex w-full max-w-md flex-col items-center gap-4 text-center">
        <div
          ref={lineRef}
          className="h-px w-full bg-gradient-to-r from-transparent via-[#d8d1c5] to-transparent"
        />
        <div ref={wordmarkRef} className="space-y-1.5">
          <p className="text-xl font-semibold tracking-[0.34em] text-[#f5f3ef] sm:text-2xl editorial-tracking">
            {tCommon("brandShort")}
          </p>
          <p className="text-[0.6875rem] uppercase tracking-[0.22em] text-[#b5b2aa] editorial-tracking">
            {tIntro("tagline")}
          </p>
        </div>
      </div>

      <div className="h-6" aria-hidden="true" />
    </div>
  );
}
