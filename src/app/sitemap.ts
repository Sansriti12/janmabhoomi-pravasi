import type { MetadataRoute } from "next";
import { newsDataProvider } from "@/lib/data/provider";
import { i18nConfig } from "@/lib/i18n/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";

  const categories = [
    "madhuvan",
    "sahitya",
    "national",
    "city",
    "business",
    "sports",
    "entertainment",
    "maran",
    "culture",
  ];

  const articles = await newsDataProvider.getLatestArticles(50);
  const staticSections = [
    "",
    "/latest",
    "/subscribe",
    "/epaper",
    "/advertise",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of i18nConfig.locales) {
    const otherLocale = locale === "en" ? "gu" : "en";

    // Static Sections
    for (const section of staticSections) {
      entries.push({
        url: `${baseUrl}/${locale}${section}`,
        lastModified: new Date(),
        changeFrequency: section === "" || section === "/latest" ? "hourly" : "weekly",
        priority: section === "" ? 1.0 : 0.8,
        alternates: {
          languages: {
            [otherLocale]: `${baseUrl}/${otherLocale}${section}`,
          },
        },
      });
    }

    // Categories
    for (const cat of categories) {
      entries.push({
        url: `${baseUrl}/${locale}/category/${cat}`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.7,
        alternates: {
          languages: {
            [otherLocale]: `${baseUrl}/${otherLocale}/category/${cat}`,
          },
        },
      });
    }

    // Articles
    for (const article of articles) {
      entries.push({
        url: `${baseUrl}/${locale}/article/${article.slug}`,
        lastModified: new Date(article.publishedAt || Date.now()),
        changeFrequency: "weekly",
        priority: 0.6,
        alternates: {
          languages: {
            [otherLocale]: `${baseUrl}/${otherLocale}/article/${article.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
