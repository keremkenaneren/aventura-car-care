import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const languages = {
    tr: new URL("/", siteUrl).toString(),
    en: new URL("/en", siteUrl).toString(),
    ar: new URL("/ar", siteUrl).toString(),
    "x-default": new URL("/", siteUrl).toString(),
  };

  return Object.values(languages)
    .filter((url, index, urls) => urls.indexOf(url) === index)
    .map((url) => ({
      url,
      changeFrequency: "monthly",
      priority: url === languages.tr ? 1 : 0.8,
      alternates: { languages },
    }));
}
