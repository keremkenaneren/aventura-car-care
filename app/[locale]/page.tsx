import { MessageCircle, Phone } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { InstagramIcon } from "@/components/ui/Icons";
import { isAppLocale } from "@/i18n/routing";
import { BRAND } from "@/lib/brand";
import { notFound } from "next/navigation";

const SERVICE_KEYS = ["ppf", "ceramic", "correction", "interior"] as const;
const PROCESS_KEYS = ["inspection", "preparation", "protection"] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const tButtons = await getTranslations("Buttons");
  const tServices = await getTranslations("Services");
  const tProcess = await getTranslations("Process");
  const tCraft = await getTranslations("Craft");
  const tContact = await getTranslations("Contact");

  return (
    <div className="divide-y divide-[var(--border-subtle)]">
      {/* Phase 3 Cinematic Hero */}
      <HeroSection />

      {/* Services Anchor Shell */}
      <section id="services" className="layout-container py-[var(--space-block)]">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
            {tServices("eyebrow")}
          </p>
          <h2 className="type-display-lg text-[var(--text-primary)]">
            {tServices("heading")}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {tServices("intro")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6">
          {SERVICE_KEYS.map((key) => (
            <article
              key={key}
              className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)] sm:p-8"
            >
              <h3 className="text-lg font-medium text-[var(--text-primary)]">
                {tServices(`items.${key}.title`)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {tServices(`items.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Process Anchor Shell */}
      <section id="process" className="layout-container py-[var(--space-block)]">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
            {tProcess("eyebrow")}
          </p>
          <h2 className="type-display-lg text-[var(--text-primary)]">
            {tProcess("heading")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {PROCESS_KEYS.map((key) => (
            <div
              key={key}
              className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6"
            >
              <h3 className="text-base font-medium text-[var(--text-primary)]">
                {tProcess(`steps.${key}.title`)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {tProcess(`steps.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Craft Anchor Shell */}
      <section id="craft" className="layout-container py-[var(--space-block)]">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
            {tCraft("eyebrow")}
          </p>
          <h2 className="type-display-lg text-[var(--text-primary)]">
            {tCraft("heading")}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {tCraft("body")}
          </p>
        </div>
      </section>

      {/* Contact Anchor Shell */}
      <section id="contact" className="layout-container py-[var(--space-block)]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
              {tContact("eyebrow")}
            </p>
            <h2 className="type-display-lg text-[var(--text-primary)]">
              {tContact("heading")}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {tContact("description")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-6">
            <a
              href={BRAND.phoneHref}
              className="flex flex-col justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <Phone className="h-5 w-5 text-[var(--text-primary)]" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] editorial-tracking">
                  {tContact("phoneLabel")}
                </p>
                <p dir="ltr" className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {BRAND.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <MessageCircle className="h-5 w-5 text-[var(--text-primary)]" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] editorial-tracking">
                  {tContact("whatsappLabel")}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {tButtons("messageWhatsApp")}
                </p>
              </div>
            </a>

            <a
              href={BRAND.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <InstagramIcon className="h-5 w-5 text-[var(--text-primary)]" strokeWidth={1.6} />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] editorial-tracking">
                  {tContact("instagramLabel")}
                </p>
                <p dir="ltr" className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {BRAND.instagramHandle}
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
