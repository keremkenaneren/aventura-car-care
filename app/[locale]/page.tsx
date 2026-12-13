import { setRequestLocale } from "next-intl/server";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { isAppLocale } from "@/i18n/routing";
import { notFound } from "next/navigation";

const BrandExperienceSection = dynamic(() =>
  import("@/components/sections/BrandExperienceSection").then(
    (module) => module.BrandExperienceSection,
  ),
);
const AutomotiveShowcaseSection = dynamic(() =>
  import("@/components/sections/AutomotiveShowcaseSection").then(
    (module) => module.AutomotiveShowcaseSection,
  ),
);
const ServicesSection = dynamic(() =>
  import("@/components/sections/ServicesSection").then(
    (module) => module.ServicesSection,
  ),
);
const DetailingExperienceSection = dynamic(() =>
  import("@/components/sections/DetailingExperienceSection").then(
    (module) => module.DetailingExperienceSection,
  ),
);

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
