import { ArrowUpRight } from "lucide-react";
import { MaskedReveal, Parallax, TextReveal } from "@/components/motion/AnimationPrimitives";
import { useTranslations } from "next-intl";

const STEPS = ["inspection", "preparation", "protection"] as const;

export function DetailingExperienceSection() {
  const t = useTranslations("Process");

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-[var(--space-section)]"
    >
      <div className="layout-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
              {t("eyebrow")}
            </p>
            <TextReveal triggerOnScroll>
              <h2 id="process-heading" className="type-display-xl max-w-5xl text-[var(--text-primary)]">{t("heading")}</h2>
            </TextReveal>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)] lg:col-span-4 lg:justify-self-end">
            {t("lead")}
          </p>
        </div>

        <div className="mt-12 grid overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:grid-cols-12">
          <div className="relative min-h-72 overflow-hidden sm:min-h-96 lg:col-span-7">
            <MaskedReveal className="absolute inset-0" direction="up">
              <Parallax className="detail-surface absolute inset-0" yPercent={-8}>
                <div data-reveal-media className="detail-surface-inner">
                  <span className="detail-surface-ring detail-surface-ring--one" />
                  <span className="detail-surface-ring detail-surface-ring--two" />
                  <span className="detail-surface-highlight" />
                  <span className="detail-surface-grid" />
                </div>
              </Parallax>
            </MaskedReveal>
            <p className="absolute bottom-5 start-5 z-10 max-w-56 border-s border-[var(--text-primary)]/50 ps-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:bottom-8 sm:start-8">
              {t("visualLabel")}
            </p>
            <span className="absolute end-5 top-5 z-10 text-xs tracking-[0.18em] text-[var(--text-secondary)] sm:end-8 sm:top-8" dir="ltr">
              A—01
            </span>
          </div>

          <ol className="flex flex-col justify-center divide-y divide-[var(--border-subtle)] lg:col-span-5">
            {STEPS.map((key, index) => (
              <li key={key} className="group grid grid-cols-[3rem_1fr_auto] items-start gap-3 px-5 py-6 sm:px-8 sm:py-8">
                <span className="pt-1 text-xs tracking-[0.16em] text-[var(--text-muted)]" dir="ltr">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
                    {t(`steps.${key}.title`)}
                  </h3>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {t(`steps.${key}.description`)}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
