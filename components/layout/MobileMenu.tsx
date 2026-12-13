"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { InstagramIcon } from "@/components/ui/Icons";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Link } from "@/i18n/navigation";
import { getDirection, type AppLocale } from "@/i18n/routing";
import { BRAND, NAV_SECTIONS } from "@/lib/brand";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({ open, onClose, triggerRef }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const locale = useLocale() as AppLocale;
  const isRtl = getDirection(locale) === "rtl";
  const prefersReduced = useReducedMotion();
  const tNav = useTranslations("Navigation");
  const tA11y = useTranslations("Accessibility");
  const tCommon = useTranslations("Common");
  const tContact = useTranslations("Contact");

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const dialog = dialogRef.current;
      const focusableElements = dialog
        ? Array.from(
            dialog.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((element) => element.getClientRects().length > 0)
        : [];
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const focusIsOutsideDialog = !dialog?.contains(document.activeElement);

      if (
        event.shiftKey &&
        (document.activeElement === firstElement || focusIsOutsideDialog)
      ) {
        event.preventDefault();
        lastElement?.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement || focusIsOutsideDialog)
      ) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    closeButtonRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (triggerRef.current?.getClientRects().length) {
        triggerRef.current.focus();
      }
    };
  }, [onClose, open, triggerRef]);

  const slideOffset = isRtl ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          id="mobile-menu-dialog"
          role="dialog"
          aria-modal="true"
          aria-label={tA11y("mobileNavigation")}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: slideOffset }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: slideOffset }}
          transition={{
            duration: prefersReduced ? 0 : 0.36,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-[var(--bg-primary)] px-6 pb-8 pt-5 lg:hidden"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <Link
              href="/"
              onClick={onClose}
              className="flex min-h-11 flex-col justify-center text-start"
            >
              <span className="text-base font-semibold tracking-[0.22em] text-[var(--text-primary)] editorial-tracking">
                {tCommon("brandShort")}
              </span>
              <span className="text-[0.6875rem] uppercase tracking-[0.18em] text-[var(--text-muted)] editorial-tracking">
                {tCommon("brandTagline")}
              </span>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={tA11y("closeMenu")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          {/* Primary Navigation Links */}
          <nav aria-label={tA11y("mainNavigation")} className="my-auto py-8">
            <ul className="flex flex-col divide-y divide-[var(--border-subtle)]">
              {NAV_SECTIONS.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReduced ? 0 : 0.08 + idx * 0.05,
                    duration: prefersReduced ? 0 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex min-h-[3.75rem] items-center justify-between py-3 text-2xl font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--text-secondary)]"
                  >
                    <span>{tNav(item.key)}</span>
                    <ArrowUpRight
                      className="h-5 w-5 text-[var(--text-muted)] rtl:-scale-x-100"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Preferences + Direct Contact */}
          <div className="space-y-6 border-t border-[var(--border-subtle)] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <LanguageSwitcher onSelect={onClose} />
              <ThemeSwitcher showLabel />
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[3rem] items-center justify-center gap-2.5 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>{tNav("ctaWhatsApp")}</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex min-h-[2.875rem] items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span dir="ltr">{BRAND.phoneDisplay}</span>
                </a>

                <a
                  href={BRAND.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.875rem] items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{tContact("instagramLabel")}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
