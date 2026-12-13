"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { Link } from "@/i18n/navigation";
import { BRAND, NAV_SECTIONS } from "@/lib/brand";

const MobileMenu = dynamic(() =>
  import("@/components/layout/MobileMenu").then((module) => module.MobileMenu),
);

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenuLoaded, setMobileMenuLoaded] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const tNav = useTranslations("Navigation");
  const tA11y = useTranslations("Accessibility");
  const tCommon = useTranslations("Common");
  const closeMobileMenu = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 64rem)");
    const closeMenuOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    desktopViewport.addEventListener("change", closeMenuOnDesktop);
    return () => desktopViewport.removeEventListener("change", closeMenuOnDesktop);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md">
        <div className="layout-container flex h-[var(--header-height)] items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link
            href="/"
            className="group flex min-h-11 flex-col justify-center text-start focus-visible:outline-offset-4"
          >
            <span className="text-sm font-semibold tracking-[0.24em] text-[var(--text-primary)] transition-opacity group-hover:opacity-80 sm:text-base editorial-tracking">
              {tCommon("brandShort")}
            </span>
            <span className="text-[0.625rem] uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
              {tCommon("brandTagline")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={tA11y("mainNavigation")}
            className="hidden items-center gap-7 lg:flex lg:gap-9"
          >
            {NAV_SECTIONS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="relative inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
              >
                {tNav(item.key)}
              </Link>
            ))}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <a
              href={BRAND.whatsappHref}
              aria-label={tNav("ctaWhatsApp")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-xs font-medium tracking-wide text-[var(--accent-contrast)] transition-opacity duration-200 hover:opacity-90"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              <span className="hidden xl:inline">{tNav("ctaWhatsApp")}</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeSwitcher />
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => {
                setMobileMenuLoaded(true);
                setMobileOpen(true);
              }}
              aria-label={tA11y("openMenu")}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuLoaded && (
        <MobileMenu
          open={mobileOpen}
          onClose={closeMobileMenu}
          triggerRef={menuTriggerRef}
        />
      )}
    </>
  );
}
