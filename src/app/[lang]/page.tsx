import React from "react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { BreakingNewsTicker } from "@/components/home/BreakingNewsTicker";
import { LeadStoryHero } from "@/components/home/LeadStoryHero";
import { CategoryCarousel, CategoryCardItem } from "@/components/home/CategoryCarousel";
import { SubscriptionTariffBanner } from "@/components/shared/SubscriptionTariffBanner";
import { HomepageAppDownloadSection } from "@/components/shared/AppDownloadComponents";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);

  // Fetch all homepage sections through the Pravasi Data Provider
  const [
    breakingNews,
    heroData,
    purtiArticles,
    sahityaArticles,
    nationalArticles,
    cityArticles,
    businessArticles,
    sportsArticles,
    entertainmentArticles,
    maranArticles,
  ] = await Promise.all([
    newsDataProvider.getBreakingNews(),
    newsDataProvider.getHomepageHeroData(),
    newsDataProvider.getSundayPurtiArticles(),
    newsDataProvider.getArticlesByCategory("sahitya", 4),
    newsDataProvider.getArticlesByCategory("national", 4),
    newsDataProvider.getArticlesByCategory("city", 4),
    newsDataProvider.getArticlesByCategory("business", 4),
    newsDataProvider.getArticlesByCategory("sports", 4),
    newsDataProvider.getArticlesByCategory("entertainment", 4),
    newsDataProvider.getArticlesByCategory("maran", 4),
  ]);

  const leadStories = [heroData.leadStory, ...heroData.subLeadStories];

  // The 8 Active Category Desks for the rotating quick-cards carousel (mirrors Janmabhoomi)
  const categoryCarouselItems: CategoryCardItem[] = [
    {
      slug: "madhuvan",
      name: { en: "Madhuvan Purti", gu: "મધુવન પૂર્તિ" },
      ctaText: { en: "Explore Madhuvan", gu: "મધુવન પૂર્તિ જુઓ" },
      href: `/${locale}/category/madhuvan`,
      article: purtiArticles[0],
    },
    {
      slug: "sahitya",
      name: { en: "Literature & Arts", gu: "સાહિત્ય અને કલા" },
      ctaText: { en: "Explore Literature", gu: "સાહિત્ય લેખો જુઓ" },
      href: `/${locale}/category/sahitya`,
      article: sahityaArticles[0],
    },
    {
      slug: "national",
      name: { en: "National", gu: "રાષ્ટ્રીય" },
      ctaText: { en: "Explore National News", gu: "રાષ્ટ્રીય સમાચાર જુઓ" },
      href: `/${locale}/category/national`,
      article: nationalArticles[0],
    },
    {
      slug: "city",
      name: { en: "City & Community", gu: "શહેર અને સમાજ" },
      ctaText: { en: "Explore City News", gu: "શહેર સમાચાર જુઓ" },
      href: `/${locale}/category/city`,
      article: cityArticles[0],
    },
    {
      slug: "business",
      name: { en: "Business & Markets", gu: "વ્યાપાર અને બજાર" },
      ctaText: { en: "Explore Business News", gu: "વ્યાપાર સમાચાર જુઓ" },
      href: `/${locale}/category/business`,
      article: businessArticles[0],
    },
    {
      slug: "sports",
      name: { en: "Sports", gu: "રમતગમત" },
      ctaText: { en: "Explore Sports News", gu: "રમતગમત સમાચાર જુઓ" },
      href: `/${locale}/category/sports`,
      article: sportsArticles[0],
    },
    {
      slug: "entertainment",
      name: { en: "Entertainment & Arts", gu: "મનોરંજન અને કલા" },
      ctaText: { en: "Explore Entertainment", gu: "મનોરંજન સમાચાર જુઓ" },
      href: `/${locale}/category/entertainment`,
      article: entertainmentArticles[0],
    },
    {
      slug: "maran",
      name: { en: "Obituaries (Maran)", gu: "મરણ નોંધ" },
      ctaText: { en: "Explore Obituaries", gu: "મરણ નોંધ જુઓ" },
      href: `/${locale}/category/maran`,
      article: maranArticles[0],
    },
  ];

  return (
    <div className="space-y-4">
      {/* SECTION 1 – Breaking News Ticker (Full Width) */}
      <BreakingNewsTicker
        articles={breakingNews}
        lang={locale}
        label={dict.home?.breakingNews || (locale === "gu" ? "બ્રેકિંગ ન્યૂઝ" : "Breaking News")}
      />

      {/* SECTION 2 – Main Lead Story Carousel & Headlines Panel */}
      <LeadStoryHero
        leadStories={leadStories}
        headlineBriefs={heroData.headlineBriefs}
        lang={locale}
        dict={dict}
      />

      {/* SECTION 2B – High-Intent Mobile App Download Banner */}
      <HomepageAppDownloadSection lang={locale} />

      {/* SECTION 3 – Our News Coverage: Quick Category Cards with Direct CTAs */}
      <CategoryCarousel
        categories={categoryCarouselItems}
        lang={locale}
        dict={dict}
      />

      {/* SECTION 5 – Official Saurashtra Trust Subscription Tariff & Plans */}
      <div className="container-wide pb-4">
        <SubscriptionTariffBanner locale={locale} />
      </div>
    </div>
  );
}
