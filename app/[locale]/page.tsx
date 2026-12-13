import { MessageCircle, Phone } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { BrandExperienceSection } from "@/components/sections/BrandExperienceSection";
import { AutomotiveShowcaseSection } from "@/components/sections/AutomotiveShowcaseSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { DetailingExperienceSection } from "@/components/sections/DetailingExperienceSection";
import { InstagramIcon } from "@/components/ui/Icons";
import { isAppLocale } from "@/i18n/routing";
import { BRAND } from "@/lib/brand";
import { notFound } from "next/navigation";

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
  const tContact = await getTranslations("Contact");

  return (
    <div className="divide-y divide-[var(--border-subtle)]">
      <HeroSection />
      <BrandExperienceSection />
      <AutomotiveShowcaseSection />
      <ServicesSection />
      <DetailingExperienceSection />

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
