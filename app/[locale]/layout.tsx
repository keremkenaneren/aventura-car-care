import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
} from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileContactBar } from "@/components/layout/MobileContactBar";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { IntroPreloader } from "@/components/sections/IntroPreloader";
import { SkipLink } from "@/components/ui/SkipLink";
import {
  getDirection,
  isAppLocale,
  LOCALES,
  type AppLocale,
} from "@/i18n/routing";
import { INTRO_INIT_SCRIPT } from "@/lib/intro";
import { BRAND } from "@/lib/brand";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { getSiteUrl } from "@/lib/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500"],
  variable: "--font-cormorant",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

const OG_LOCALES: Record<AppLocale, string> = {
  tr: "tr_TR",
  en: "en_US",
  ar: "ar_SA",
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) {
    return {};
  }

  const [t, tHero] = await Promise.all([
    getTranslations({ locale, namespace: "Metadata" }),
    getTranslations({ locale, namespace: "Hero" }),
  ]);
  const siteUrl = getSiteUrl();
  const localizedPath = locale === "tr" ? "/" : `/${locale}`;
  const imageAlt = tHero("imageAlt");

  return {
    metadataBase: siteUrl,
    title: {
      default: t("title"),
      template: `%s | ${t("siteName")}`,
    },
    description: t("description"),
    alternates: {
      canonical: localizedPath,
      languages: {
        tr: "/",
        en: "/en",
        ar: "/ar",
        "x-default": "/",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      siteName: t("siteName"),
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((item) => item !== locale).map(
        (item) => OG_LOCALES[item],
      ),
      type: "website",
      url: localizedPath,
      images: [{ url: "/images/hero-placeholder.jpg", alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [{ url: "/images/hero-placeholder.jpg", alt: imageAlt }],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = getDirection(locale);
  const fontClassName =
    locale === "ar"
      ? ibmPlexArabic.variable
      : `${plusJakarta.variable} ${cormorant.variable}`;
  const siteUrl = getSiteUrl();
  const localizedPath = locale === "tr" ? "/" : `/${locale}`;
  const localBusinessJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "@id": new URL("/#business", siteUrl).toString(),
    name: BRAND.fullName,
    url: new URL(localizedPath, siteUrl).toString(),
    image: new URL("/images/hero-placeholder.jpg", siteUrl).toString(),
    telephone: BRAND.phoneDisplay,
    sameAs: [BRAND.instagramHref],
    hasMap: BRAND.mapsHref,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BRAND.phoneDisplay,
      contactType: "customer service",
      url: BRAND.whatsappHref,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Olimpiyat Bulvarı, İsak Paşa Caddesi No:7",
      addressLocality: "Başakşehir",
      addressRegion: "İstanbul",
      postalCode: "34494",
      addressCountry: "TR",
    },
  }).replace(/</g, "\\u003c");

  return (
    <html
      lang={locale}
      dir={dir}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={fontClassName}
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <Script id="intro-init" strategy="beforeInteractive">
          {INTRO_INIT_SCRIPT}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: localBusinessJsonLd }}
        />
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider>
            <SmoothScrollProvider>
              <IntroPreloader />
              <SkipLink />
              <Header />
              <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
                {children}
              </main>
              <Footer />
              <MobileContactBar />
            </SmoothScrollProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
