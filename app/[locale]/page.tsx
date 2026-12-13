import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { BrandExperienceSection } from "@/components/sections/BrandExperienceSection";
import { AutomotiveShowcaseSection } from "@/components/sections/AutomotiveShowcaseSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { DetailingExperienceSection } from "@/components/sections/DetailingExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { isAppLocale } from "@/i18n/routing";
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

  return (
    <div className="divide-y divide-[var(--border-subtle)]">
      <HeroSection />
      <BrandExperienceSection />
      <AutomotiveShowcaseSection />
      <ServicesSection />
      <DetailingExperienceSection />
      <ContactSection />
    </div>
  );
}
