import { getTranslations } from "next-intl/server";

export async function SkipLink() {
  const t = await getTranslations("Accessibility");

  return (
    <a
      href="#main-content"
      className="fixed start-4 top-3 z-[100] -translate-y-24 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--accent-contrast)] transition-transform duration-200 focus:translate-y-0 min-h-11"
    >
      {t("skipToContent")}
    </a>
  );
}
