import { Plus } from "lucide-react";
import { TextReveal } from "@/components/motion/AnimationPrimitives";
import { PhotoArea } from "@/components/ui/PhotoArea";
import { useTranslations } from "next-intl";

const SERVICE_KEYS = ["wash", "correction", "detailing", "ceramic", "ppf"] as const;

const SERVICE_IMAGES = {
  wash: "https://images.unsplash.com/photo-1795165308681-373caf3c3640?auto=format&fit=crop&w=1400&q=85",
  correction: "https://images.unsplash.com/photo-1795165315793-854d5acb90c7?auto=format&fit=crop&w=1400&q=85",
  detailing: "https://images.unsplash.com/photo-1746079074522-2b14240d932c?auto=format&fit=crop&w=1400&q=85",
  ceramic: "https://images.unsplash.com/photo-1761934658038-d0e6792378b1?auto=format&fit=crop&w=1400&q=85",
  ppf: "https://images.unsplash.com/photo-1780586585338-c56fe47b49f4?auto=format&fit=crop&w=1400&q=85",
} as const;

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
              <div className="service-details grid gap-6 pb-7 sm:grid-cols-12 sm:pb-9">
                <PhotoArea
                  src={SERVICE_IMAGES[key]}
                  alt={t(`items.${key}.imageAlt`)}
                  className="service-photo-frame relative min-h-44 overflow-hidden border border-[var(--border-subtle)] sm:min-h-52"
                />
                <div className="service-copy flex flex-col justify-center">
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
