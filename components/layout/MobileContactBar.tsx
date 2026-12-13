"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { BRAND } from "@/lib/brand";

export function MobileContactBar() {
  const t = useTranslations("Contact");
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    const observedSections = document.querySelectorAll("#contact, footer");
    const intersectingSections = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersectingSections.add(entry.target);
          } else {
            intersectingSections.delete(entry.target);
          }
        });
        setContactInView(intersectingSections.size > 0);
      },
      { threshold: 0 },
    );

    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  if (contactInView) {
    return null;
  }

  return (
    <nav aria-label={t("mobileActionsLabel")} className="mobile-contact-bar md:hidden">
      <a href={BRAND.phoneHref} className="mobile-contact-action">
        <Phone className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        <span>{t("phoneLabel")}</span>
      </a>
      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-contact-action mobile-contact-action--primary"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        <span>{t("whatsappLabel")}</span>
      </a>
    </nav>
  );
}
