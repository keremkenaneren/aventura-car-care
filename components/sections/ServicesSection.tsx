import { Plus } from "lucide-react";
import { TextReveal } from "@/components/motion/AnimationPrimitives";
import { useTranslations } from "next-intl";

const SERVICE_KEYS = ["wash", "correction", "detailing", "ceramic", "ppf"] as const;

export function ServicesSection() {
  const t = useTranslations("Services");

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-[var(--space-section)]"
    >
      <div className="layout-container">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
              {t("eyebrow")}
            </p>
            <TextReveal triggerOnScroll>
              <h2 id="services-heading" className="type-display-xl text-[var(--text-primary)]">{t("heading")}</h2>
            </TextReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:col-span-5 lg:justify-self-end">
            {t("intro")}
          </p>
        </div>

        <div className="service-list border-t border-[var(--border-strong)]">
          {SERVICE_KEYS.map((key, index) => (
            <details key={key} className={`service-item service-item--${key} group border-b border-[var(--border-strong)]`}>
              <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 focus-visible:outline-offset-2 sm:grid-cols-[4rem_1fr_auto] sm:py-7">
                <span className="text-xs tracking-[0.16em] text-[var(--text-muted)]" dir="ltr">
                  0{index + 1}
                </span>
                <h3 className="font-display text-2xl font-medium leading-tight text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-1 group-open:translate-x-1 rtl:group-hover:-translate-x-1 rtl:group-open:-translate-x-1 sm:text-4xl">
                  {t(`items.${key}.title`)}
                </h3>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-transform duration-300 group-open:rotate-45">
                  <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </summary>
              <div className="grid gap-6 pb-7 sm:grid-cols-12 sm:pb-9">
                <div className={`service-study service-study--${key} relative min-h-44 overflow-hidden border border-[var(--border-subtle)] sm:col-span-4 sm:min-h-52`}>
                  <span className="service-study-mark" aria-hidden="true" />
                  <span className="absolute bottom-3 start-4 text-[0.625rem] uppercase tracking-[0.18em] text-[var(--text-muted)] editorial-tracking">
                    {t("studyLabel")}
                  </span>
                </div>
                <div className="flex flex-col justify-center sm:col-span-7 sm:col-start-6">
                  <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {t(`items.${key}.description`)}
                  </p>
                  <p className="mt-5 border-s border-[var(--border-strong)] ps-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    {t(`items.${key}.focus`)}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
