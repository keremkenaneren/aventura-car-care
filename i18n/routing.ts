import { defineRouting } from "next-intl/routing";

export const LOCALES = ["tr", "en", "ar"] as const;
export type AppLocale = (typeof LOCALES)[number];

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: "tr",
  localePrefix: "as-needed",
  localeDetection: false,
});

export function isAppLocale(value: string): value is AppLocale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getDirection(locale: AppLocale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
