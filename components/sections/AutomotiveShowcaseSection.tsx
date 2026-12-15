import { ArrowDownLeft, ArrowDownRight } from "lucide-react";
import Image from "next/image";
import { MaskedReveal } from "@/components/motion/AnimationPrimitives";
import { useLocale, useTranslations } from "next-intl";

const VEHICLES = [
  { key: "vehicle01", image: "/images/showcase/vehicle-01.webp", layout: "range", tone: "photo" },
  { key: "vehicle02", image: "/images/showcase/vehicle-02.webp", layout: "mercedes", tone: "photo" },
  { key: "vehicle03", image: "/images/showcase/vehicle-03.webp", layout: "amg", tone: "photo" },
  { key: "vehicle04", image: "/images/showcase/vehicle-04.webp", layout: "gclass", tone: "photo" },
  { key: "vehicle05", image: "/images/showcase/vehicle-05.webp", layout: "maybach", tone: "line-light" },
  { key: "vehicle06", image: "/images/showcase/vehicle-06.webp", layout: "audi", tone: "line-dark" },
  { key: "vehicle07", image: "/images/showcase/vehicle-07.webp", layout: "volkswagen", tone: "photo" },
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
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
            {t("eyebrow")}
          </p>
          <h2 id="showcase-heading" className="type-display-xl text-[var(--text-primary)]">{t("heading")}</h2>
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
        className="showcase-rail flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[var(--space-gutter)] pb-5 sm:gap-6"
        tabIndex={0}
      >
        {VEHICLES.map((vehicle, index) => (
          <article
            key={vehicle.key}
            className={`showcase-panel showcase-panel--${vehicle.layout} relative flex shrink-0 snap-start flex-col justify-between overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]`}
          >
            <div className="relative z-10 flex items-start justify-between p-5 sm:p-8">
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] editorial-tracking" dir="ltr">
                {t("visualLabel")}
              </span>
              <span className="shrink-0 whitespace-nowrap font-display text-sm text-[var(--text-muted)]" dir="ltr">
                {String(index + 1).padStart(2, "0")} / {String(VEHICLES.length).padStart(2, "0")}
              </span>
            </div>

            <MaskedReveal className="showcase-artwork absolute inset-0" direction={index % 2 ? "end" : "start"}>
              <div data-reveal-media className={`showcase-art showcase-art--${vehicle.layout}`}>
                <Image
                  src={vehicle.image}
                  alt={t(`models.${vehicle.key}.imageAlt`)}
                  fill
                  sizes="(max-width: 767px) 86vw, 82vw"
                  quality={85}
                  className={`showcase-photo showcase-photo--${vehicle.tone}`}
                />
                <span className="showcase-art-glow" aria-hidden="true" />
              </div>
            </MaskedReveal>

            <div className="relative z-10 flex items-end justify-between gap-5 p-5 sm:p-8">
              <div>
                <p className="mb-1 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
                  {t(`models.${vehicle.key}.category`)}
                </p>
                <h3 className="font-display text-3xl font-medium leading-none text-[var(--text-primary)] sm:text-5xl">
                  {t(`models.${vehicle.key}.name`)}
                </h3>
              </div>
              <span className="max-w-40 text-end text-xs leading-relaxed text-[var(--text-secondary)]">
                {t(`models.${vehicle.key}.line`)}
              </span>
            </div>
          </article>
        ))}
      </div>
      {/* eslint-enable jsx-a11y/no-noninteractive-tabindex */}
    </section>
  );
}
