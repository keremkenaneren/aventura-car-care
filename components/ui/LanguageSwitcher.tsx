"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { LOCALES, type AppLocale } from "@/i18n/routing";

const LOCALE_LABELS: Record<AppLocale, { short: string; native: string }> = {
  tr: { short: "TR", native: "Türkçe" },
  en: { short: "EN", native: "English" },
  ar: { short: "AR", native: "العربية" },
};

interface LanguageSwitcherProps {
  onSelect?: () => void;
}

export function LanguageSwitcher({ onSelect }: LanguageSwitcherProps) {
  const currentLocale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const t = useTranslations("Accessibility");

  const handleLocaleChange = (nextLocale: AppLocale) => {
    if (nextLocale === currentLocale) {
      onSelect?.();
      return;
    }

    startTransition(() => {
      const search = typeof window !== "undefined" ? window.location.search : "";
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      router.replace(`${pathname}${search}${hash}`, { locale: nextLocale });
      onSelect?.();
    });
  };

  return (
    <div
      role="group"
      aria-label={t("languageSwitcher")}
      className="inline-flex h-10 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1"
    >
      {LOCALES.map((locale) => {
        const active = locale === currentLocale;
        const meta = LOCALE_LABELS[locale];
        return (
          <button
            key={locale}
            type="button"
            disabled={isPending}
            onClick={() => handleLocaleChange(locale)}
            aria-current={active ? "true" : undefined}
            aria-label={meta.native}
            lang={locale}
            className={`relative inline-flex h-8 min-w-[2.25rem] items-center justify-center rounded-full px-2.5 text-xs font-medium tracking-wider transition-colors duration-200 ${
              active
                ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {meta.short}
          </button>
        );
      })}
    </div>
  );
}
