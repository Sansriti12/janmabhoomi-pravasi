import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { getLocalizedText } from "@/lib/data/types";
import { NewsCard } from "@/components/shared/NewsCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const categoryMeta = await newsDataProvider.getCategoryMetadata(slug);

  if (!categoryMeta) {
    return {
      title: "વિભાગ | જન્મભૂમિ પ્રવાસી",
    };
  }

  return {
    title: `${getLocalizedText(categoryMeta.title, locale)} | જન્મભૂમિ પ્રવાસી`,
    description: getLocalizedText(categoryMeta.description, locale),
  };
}

export default async function CategoryListingPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);

  const categoryMeta = await newsDataProvider.getCategoryMetadata(slug);
  if (!categoryMeta) {
    notFound();
  }

  const articles = await newsDataProvider.getArticlesByCategory(
    categoryMeta.slug,
    12
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-brand-primary pb-3.5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
            {locale === "gu" ? "પ્રવાસી વિશેષ વિભાગ" : "PRAVASI SECTION"}
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold font-serif text-brand-dark">
            {getLocalizedText(categoryMeta.title, locale)}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-gray-600">
            {getLocalizedText(categoryMeta.description, locale)}
          </p>
        </div>
      </div>

      {articles.length === 0 ? (
        <div className="bg-white border border-gray-200 p-12 text-center my-8">
          <p className="text-gray-500 font-medium">
            {locale === "gu"
              ? "આ વિભાગમાં હાલ નવા લેખો ઉપલબ્ધ નથી."
              : "No articles are currently available in this section."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              lang={locale}
              readInEpaperLabel={dict.home?.readInEpaper || (locale === "gu" ? "ઈ-પેપરમાં વાંચો" : "Read in E-Paper")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
