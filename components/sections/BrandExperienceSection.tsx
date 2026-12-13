import { TextReveal } from "@/components/motion/AnimationPrimitives";
import { useTranslations } from "next-intl";

export function BrandExperienceSection() {
  const t = useTranslations("Craft");

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-[var(--space-section)]"
    >
      <div className="layout-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
              {t("eyebrow")}
            </p>
            <TextReveal triggerOnScroll>
              <h2 id="craft-heading" className="type-display-xl max-w-5xl text-[var(--text-primary)]">
                {t("heading")}
              </h2>
            </TextReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:col-span-4 lg:justify-self-end">
            {t("body")}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-[var(--border-strong)] sm:grid-cols-3">
          {(["light", "surface", "time"] as const).map((key, index) => (
            <div
              key={key}
              className="relative min-h-40 border-b border-[var(--border-subtle)] py-6 sm:border-b-0 sm:border-e sm:px-6 sm:first:ps-0 sm:last:border-e-0 sm:last:pe-0"
            >
              <span className="text-xs tracking-[0.18em] text-[var(--text-muted)]" dir="ltr">
                0{index + 1}
              </span>
              <p className="mt-8 max-w-xs text-sm font-medium leading-relaxed text-[var(--text-primary)] sm:text-base">
                {t(`notes.${key}`)}
              </p>
              <span
                aria-hidden="true"
                className="absolute end-6 top-8 h-px w-8 bg-[var(--border-strong)] sm:end-8"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
