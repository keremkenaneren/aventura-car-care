import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { InstagramIcon } from "@/components/ui/Icons";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { Link } from "@/i18n/navigation";
import { BRAND, NAV_SECTIONS } from "@/lib/brand";

const SERVICE_KEYS = ["wash", "correction", "detailing", "ceramic", "ppf"] as const;

export async function Footer() {
  const [tFooter, tNav, tServices, tContact, tCommon] = await Promise.all([
    getTranslations("Footer"),
    getTranslations("Navigation"),
    getTranslations("Services"),
    getTranslations("Contact"),
    getTranslations("Common"),
  ]);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
      <div className="layout-container py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1 lg:col-span-4">
            <div>
              <p className="text-base font-semibold tracking-[0.24em] text-[var(--text-primary)] editorial-tracking">
                {tCommon("brandShort")}
              </p>
              <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-[var(--text-muted)] editorial-tracking">
                {tCommon("brandTagline")}
              </p>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              {tFooter("tagline")}
            </p>
            <div className="pt-2">
              <p className="mb-2.5 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] editorial-tracking">
                {tFooter("preferencesLabel")}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <LanguageSwitcher />
                <ThemeSwitcher showLabel />
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3 md:col-span-1 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] editorial-tracking">
              {tFooter("navigationHeading")}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="space-y-3 md:col-span-1 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] editorial-tracking">
              {tFooter("servicesHeading")}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_KEYS.map((key) => (
                <li key={key}>
                  <Link
                    href="/#services"
                    className="inline-flex min-h-11 min-w-11 items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {tServices(`items.${key}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-3 md:col-span-1 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] editorial-tracking">
              {tFooter("contactHeading")}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span dir="ltr">{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>{tContact("whatsappLabel")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  <span>{BRAND.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </li>
              <li className="border-t border-[var(--border-subtle)] pt-3">
                <a
                  href={BRAND.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 items-start gap-2.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    <span dir="ltr" className="block text-start leading-relaxed">
                      {tContact("address")}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)]">
                      {tContact("mapsLabel")}
                      <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{tFooter("rights", { year })}</p>
          <p className="text-[0.6875rem] tracking-[0.04em] text-[var(--text-muted)]">
            {tFooter("developerCredit")}
          </p>
          <a
            href="#main-content"
            className="footer-top-link inline-flex min-h-11 items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            {tCommon("backToTop")}
          </a>
        </div>
      </div>
    </footer>
  );
}
