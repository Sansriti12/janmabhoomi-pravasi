import React from "react";
import type { Metadata } from "next";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { NewsCard } from "@/components/shared/NewsCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);
  return {
    title: dict.nav?.latest || (locale === "gu" ? "તાજા સમાચાર" : "Latest Stories"),
    description: dict.meta?.siteDescription,
  };
}

export default async function LatestNewsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);
  const articles = await newsDataProvider.getLatestArticles(15);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-brand-primary pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
            {locale === "gu" ? "રવિવારીય સાપ્તાહિક પ્રવાહ" : "WEEKLY NEWS DESK"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-brand-dark mt-1">
            {dict.nav?.latest || (locale === "gu" ? "તાજા સાપ્તાહિક સમાચારો" : "Latest Stories")}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-gray-600">
            {locale === "gu"
              ? "જન્મભૂમિ પ્રવાસી સંપાદકીય ડેસ્ક પરથી સાપ્તાહિક વિશ્લેષણ, સાહિત્યિક લેખ અને વિશેષ અહેવાલો"
              : "Dispatches, literary insights, and editorial features from the Janmabhoomi Pravasi newsroom."}
          </p>
        </div>
      </div>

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
    </div>
  );
}
