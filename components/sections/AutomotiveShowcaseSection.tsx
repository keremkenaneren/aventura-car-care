import { ArrowDownLeft, ArrowDownRight } from "lucide-react";
import { MaskedReveal } from "@/components/motion/AnimationPrimitives";
import { useLocale, useTranslations } from "next-intl";

const VEHICLES = [
  { key: "rangeRover", shape: "suv", layout: "range" },
  { key: "mercedesBenz", shape: "sedan", layout: "mercedes" },
  { key: "mercedesAmg", shape: "coupe", layout: "amg" },
  { key: "gClass", shape: "suv", layout: "gclass" },
  { key: "maybach", shape: "sedan", layout: "maybach" },
  { key: "audi", shape: "coupe", layout: "audi" },
  { key: "volkswagen", shape: "hatch", layout: "volkswagen" },
  { key: "skoda", shape: "wagon", layout: "skoda" },
] as const;

function VehicleSilhouette({
  shape,
  id,
}: {
  shape: (typeof VEHICLES)[number]["shape"];
  id: string;
}) {
  const bodyPath = {
    suv: "M105 222 L120 171 Q126 159 149 155 L214 146 L255 107 Q266 96 290 96 L410 96 Q434 98 449 118 L476 156 L520 168 Q535 174 540 192 L544 222 Z",
    sedan:
      "M100 222 L118 183 Q124 171 151 166 L222 157 L274 121 Q288 112 311 111 L407 111 Q430 112 447 132 L474 165 L524 176 Q539 180 544 199 L546 222 Z",
    coupe:
      "M98 222 L117 185 Q124 174 155 167 L249 151 L302 117 Q315 109 335 108 L415 113 Q436 116 451 137 L479 164 L524 177 Q539 182 544 200 L546 222 Z",
    hatch:
      "M105 222 L120 176 Q126 164 151 159 L210 153 L240 112 Q251 99 274 98 L410 98 Q434 100 447 122 L474 160 L522 174 Q538 179 543 198 L545 222 Z",
    wagon:
      "M99 222 L116 181 Q123 169 151 164 L218 155 L266 117 Q280 108 303 108 L426 108 Q443 110 456 132 L481 163 L526 175 Q540 180 545 198 L547 222 Z",
  }[shape];

  return (
    <svg
      viewBox="0 0 640 300"
      className="vehicle-silhouette h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`body-${id}`} x1="0%" x2="90%" y1="0%" y2="100%">
          <stop offset="0" stopColor="var(--text-primary)" stopOpacity=".78" />
          <stop offset=".52" stopColor="var(--text-secondary)" stopOpacity=".32" />
          <stop offset="1" stopColor="var(--text-primary)" stopOpacity=".88" />
        </linearGradient>
      </defs>
      <ellipse cx="321" cy="236" rx="245" ry="15" fill="var(--text-primary)" opacity=".12" />
      <path d={bodyPath} fill={`url(#body-${id})`} />
      <path
        d="M225 153 276 113q10-8 29-8h104q17 1 32 21l17 29-233-2Z"
        fill="var(--bg-primary)"
        opacity=".5"
      />
      <path d="M131 183 515 183" fill="none" stroke="var(--text-primary)" strokeOpacity=".44" />
      <path d="M152 198h46m250 0h62" fill="none" stroke="var(--text-primary)" strokeOpacity=".5" strokeWidth="3" />
      <circle cx="205" cy="221" r="31" fill="var(--bg-primary)" />
      <circle cx="205" cy="221" r="19" fill="var(--text-primary)" opacity=".42" />
      <circle cx="205" cy="221" r="7" fill="var(--bg-primary)" opacity=".8" />
      <circle cx="453" cy="221" r="31" fill="var(--bg-primary)" />
      <circle cx="453" cy="221" r="19" fill="var(--text-primary)" opacity=".42" />
      <circle cx="453" cy="221" r="7" fill="var(--bg-primary)" opacity=".8" />
      <path d="M94 248h463" fill="none" stroke="var(--border-strong)" strokeDasharray="2 8" />
    </svg>
  );
}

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
                0{index + 1} / 08
              </span>
            </div>

            <MaskedReveal className="showcase-artwork absolute inset-0" direction={index % 2 ? "end" : "start"}>
              <div data-reveal-media className={`showcase-art showcase-art--${vehicle.layout}`}>
                <VehicleSilhouette shape={vehicle.shape} id={vehicle.layout} />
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
