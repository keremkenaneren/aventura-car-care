import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/motion/AnimationPrimitives";
import { PhotoArea } from "@/components/ui/PhotoArea";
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

        <div className="process-panel mt-12 grid overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:grid-cols-12">
          <PhotoArea
            src="https://images.unsplash.com/photo-1638821724715-a01fd4f0c321?auto=format&fit=crop&w=1800&q=85"
            alt={t("imageAlt")}
            className="detail-photo-frame relative min-h-72 overflow-hidden sm:min-h-96"
          >
            <span className="absolute end-5 top-5 z-10 text-xs tracking-[0.18em] text-white sm:end-8 sm:top-8" dir="ltr">
              A—01
            </span>
          </PhotoArea>

          <ol className="process-list flex flex-col justify-center divide-y divide-[var(--border-subtle)] lg:col-span-12">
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
