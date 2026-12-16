import { ArrowDownLeft, ArrowDownRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

const carsData = [
  { key: "bmw3" },
  { key: "mercedesC" },
  { key: "audiA6" },
  { key: "bmw5" },
  { key: "mercedesE" },
  { key: "bmwX5" },
  { key: "mercedesGLC" },
  { key: "volvoXC90" },
] as const;

export function AutomotiveShowcaseSection() {
  const t = useTranslations("Showcase");
  const locale = useLocale();
  const Arrow = locale === "ar" ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="overflow-hidden py-[var(--space-section)]"
    >
      <div className="layout-container mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="editorial-tracking mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {t("eyebrow")}
          </p>
          <h2 id="showcase-heading" className="type-display-xl text-[var(--text-primary)]">
            {t("heading")}
          </h2>
        </div>
        <p className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)] sm:pb-2">
          <Arrow className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          {t("instruction")}
        </p>
      </div>

      {/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- keyboard focus enables native rail scrolling */}
      <div
        role="region"
        aria-label={t("railLabel")}
        className="showcase-rail flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain px-[var(--space-gutter)] pb-5 sm:gap-6"
        tabIndex={0}
      >
        {carsData.map((car, index) => (
          <article
            key={car.key}
            className="showcase-panel group flex shrink-0 snap-start flex-col border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-[var(--text-primary)] transition-[border-color,box-shadow,background-color] duration-500 hover:border-[var(--border-strong)] hover:shadow-[0_1rem_3rem_var(--surface-hover)] sm:p-9 lg:p-11"
          >
            <div className="mb-10 flex items-start justify-between gap-4 sm:mb-14">
              <span className="editorial-tracking text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] sm:text-xs">
                {t(`cars.${car.key}.segment`)}
              </span>
              <span className="shrink-0 font-display text-sm tabular-nums text-[var(--text-muted)]" dir="ltr">
                {String(index + 1).padStart(2, "0")} / {String(carsData.length).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mb-7 font-display text-4xl font-medium leading-[1.05] tracking-tight text-[var(--text-primary)] sm:mb-9 sm:text-5xl lg:text-6xl">
              {t(`cars.${car.key}.name`)}
            </h3>

            <div className="mb-7 border-b border-[var(--border-strong)] transition-colors duration-500 group-hover:border-[var(--accent)] sm:mb-9" />

            <ul className="mt-auto grid gap-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:gap-5 sm:text-base">
              {(["item1", "item2", "item3"] as const).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-[0.65em] size-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <span>{t(`cars.${car.key}.care.${item}`)}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {/* eslint-enable jsx-a11y/no-noninteractive-tabindex */}
    </section>
  );
}
