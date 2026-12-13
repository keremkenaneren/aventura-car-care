import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { InstagramIcon } from "@/components/ui/Icons";
import { BRAND } from "@/lib/brand";

const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export function ContactSection() {
  const t = useTranslations("Contact");
  const tButtons = useTranslations("Buttons");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-[var(--space-section)]"
    >
      <div aria-hidden="true" className="contact-orbit contact-orbit--one" />
      <div aria-hidden="true" className="contact-orbit contact-orbit--two" />

      <div className="layout-container relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
              {t("eyebrow")}
            </p>
            <h2 id="contact-heading" className="type-display-xl max-w-4xl text-[var(--text-primary)]">
              {t("heading")}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t("description")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <a
              href={BRAND.phoneHref}
              className="contact-action contact-action--primary group flex min-h-24 items-center justify-between gap-5 rounded-[var(--radius-md)] bg-[var(--accent)] px-6 py-5 text-[var(--accent-contrast)] sm:px-7"
            >
              <span className="flex items-center gap-4">
                <Phone className="h-5 w-5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>
                  <span className="block text-xs opacity-70">{t("phoneLabel")}</span>
                  <span dir="ltr" className="mt-1 block text-lg font-medium tracking-wide">
                    {BRAND.phoneDisplay}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" aria-hidden="true" />
            </a>

            <a
              href={BRAND.whatsappHref}
              {...externalLinkProps}
              className="contact-action group flex min-h-24 items-center justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-primary)] px-6 py-5 text-[var(--text-primary)] sm:px-7"
            >
              <span className="flex items-center gap-4">
                <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>
                  <span className="block text-xs text-[var(--text-muted)]">{t("whatsappLabel")}</span>
                  <span className="mt-1 block text-lg font-medium">{tButtons("messageWhatsApp")}</span>
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid border-t border-[var(--border-strong)] pt-7 sm:grid-cols-2 sm:gap-10 lg:mt-16 lg:grid-cols-12">
          <div className="flex items-start gap-4 lg:col-span-7">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-muted)] editorial-tracking">
                {t("addressLabel")}
              </p>
              <address dir="ltr" className="mt-2 max-w-2xl text-start not-italic text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                {t("address")}
              </address>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-0 lg:col-span-5 lg:justify-end">
            <a
              href={BRAND.mapsHref}
              {...externalLinkProps}
              className="contact-text-link inline-flex min-h-11 items-center gap-2 text-sm text-[var(--text-primary)]"
            >
              {t("mapsLabel")}
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
            <a
              href={BRAND.instagramHref}
              {...externalLinkProps}
              className="contact-text-link inline-flex min-h-11 items-center gap-2 text-sm text-[var(--text-secondary)]"
            >
              <InstagramIcon className="h-4 w-4" strokeWidth={1.6} />
              <span dir="ltr">{BRAND.instagramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
