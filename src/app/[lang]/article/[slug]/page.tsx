import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Clock,
  MapPin,
  User,
  ArrowLeft,
  Calendar,
  BookOpen,
} from "lucide-react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { getLocalizedText } from "@/lib/data/types";
import { NewsCard } from "@/components/shared/NewsCard";
import { NewsArticleJsonLd } from "@/components/shared/NewsArticleJsonLd";
import { PravasiArticleBodyWithTTS } from "@/components/article/PravasiArticleBodyWithTTS";
import { PravasiAuthorBio } from "@/components/article/PravasiAuthorBio";
import { RelatedPravasiStories } from "@/components/article/RelatedPravasiStories";
import { BookmarkArticleButton } from "@/components/article/BookmarkArticleButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const article = await newsDataProvider.getArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found | જન્મભૂમિ પ્રવાસી" };
  }

  const title = getLocalizedText(article.title, locale);
  const description = getLocalizedText(article.summary, locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
  const articleUrl = `${siteUrl}/${locale}/article/${article.slug}`;

  return {
    title: `${title} | જન્મભૂમિ પ્રવાસી`,
    description,
    alternates: {
      canonical: articleUrl,
      languages: {
        en: `${siteUrl}/en/article/${article.slug}`,
        gu: `${siteUrl}/gu/article/${article.slug}`,
      },
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: articleUrl,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      images: article.imageUrl
        ? [
            {
              url: article.imageUrl,
              width: 1200,
              height: 675,
              alt: title,
            },
          ]
        : [],
      locale: locale === "gu" ? "gu_IN" : "en_GB",
      siteName: "જન્મભૂમિ પ્રવાસી - રવિવારીય સાપ્તાહિક",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: article.imageUrl ? [article.imageUrl] : [],
      site: "@janmabhoomipravasi",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);

  const article = await newsDataProvider.getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
  const articleUrl = `${siteUrl}/${locale}/article/${article.slug}`;

  let relatedArticles = (
    await newsDataProvider.getArticlesByCategory(article.category, 6)
  ).filter((item) => item.id !== article.id);

  // Fallback to latest or purti articles if category has fewer than 3 articles
  if (relatedArticles.length < 3) {
    const fallback = (await newsDataProvider.getLatestArticles(6)).filter(
      (item) => item.id !== article.id && !relatedArticles.some((r) => r.id === item.id)
    );
    relatedArticles = [...relatedArticles, ...fallback].slice(0, 4);
  }

  const title = getLocalizedText(article.title, locale);
  const summary = getLocalizedText(article.summary, locale);
  const categoryLabel = getLocalizedText(article.categoryLabel, locale);
  const authorName = getLocalizedText(article.author, locale);
  const locationName = getLocalizedText(article.location, locale);
  const imageCaption = getLocalizedText(article.imageCaption, locale);
  const teaserParagraphs = article.teaserParagraphs[locale] || article.teaserParagraphs.en || [];

  // Format publication date
  const pubDate = new Date(article.publishedAt);
  const formattedDate = !isNaN(pubDate.getTime())
    ? new Intl.DateTimeFormat(locale === "gu" ? "gu-IN" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(pubDate)
    : article.publishedAt;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Schema.org NewsArticle JSON-LD */}
      <NewsArticleJsonLd article={article} lang={locale} url={articleUrl} />

      {/* Breadcrumb & Navigation */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-gray-600">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-1 font-bold text-brand-primary hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{dict.nav?.home || (locale === "gu" ? "મુખ્ય પૃષ્ઠ" : "Home")}</span>
          </Link>
          <span>/</span>
          <Link
            href={`/${locale}/category/${article.category}`}
            className="font-semibold text-brand-primary hover:underline"
          >
            {categoryLabel}
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Article Column */}
        <article className="lg:col-span-8 bg-white border border-gray-200 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-[#B83232] text-white px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded shadow-2xs">
              {categoryLabel}
            </span>
            {article.epaperPageNumber && (
              <span className="bg-amber-50 border border-amber-300 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                {locale === "gu"
                  ? `રવિવારીય આવૃત્તિ • પાનું ${article.epaperPageNumber}`
                  : `Sunday Edition • Page ${article.epaperPageNumber}`}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-brand-dark leading-tight">
            {title}
          </h1>

          {summary && (
            <p className="mt-3 text-base sm:text-lg font-medium text-brand-primary/90 leading-snug">
              {summary}
            </p>
          )}

          {/* Article Metadata */}
          <div className="mt-4 py-3 border-y border-gray-200 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-600">
            <div className="flex flex-wrap items-center gap-4">
              {authorName && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-gray-800">
                  <User className="h-3.5 w-3.5 text-brand-primary" />
                  {authorName}
                </span>
              )}
              {locationName && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-primary" />
                  {locationName}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-brand-primary" />
                {formattedDate}
              </span>
              {article.readTimeMinutes && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTimeMinutes} {locale === "gu" ? "મિનિટ વાંચન" : "min read"}
                </span>
              )}
            </div>

            {/* Offline Reading List Bookmark CTA */}
            <BookmarkArticleButton
              slug={article.slug}
              title={title}
              category={categoryLabel}
              publishedAt={article.publishedAt}
              readTime={article.readTimeMinutes || 4}
              locale={locale}
            />
          </div>

            {/* Lead Image */}
            {article.imageUrl && (
              <figure className="my-6">
                <div className="relative aspect-video w-full overflow-hidden bg-gray-100 rounded-xl">
                  <Image
                    src={article.imageUrl}
                    alt={imageCaption || title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
                {imageCaption && (
                  <figcaption className="mt-2 text-xs text-gray-500 italic">
                    {imageCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Article Body with TTS Listen Mode, Font Scaler & Reading Theme */}
            <PravasiArticleBodyWithTTS
              article={article}
              locale={locale}
              paragraphs={teaserParagraphs}
            />

            {/* Author / Editorial Desk Bio Box */}
            <PravasiAuthorBio
              authorName={authorName}
              locale={locale}
              category={article.category}
            />
          </article>

          {/* Sidebar: Related Weekly Stories */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-gray-200 p-5 shadow-xs">
              <h2 className="text-base font-bold font-serif text-brand-dark border-b-2 border-brand-primary pb-2 mb-4">
                {locale === "gu" ? "આ વિભાગમાં વધુ વાંચો" : "More in This Section"}
              </h2>
              <div className="space-y-4">
                {relatedArticles.slice(0, 3).map((rel) => (
                  <NewsCard
                    key={rel.id}
                    article={rel}
                    lang={locale}
                    readInEpaperLabel={dict.home?.readInEpaper || (locale === "gu" ? "ઈ-પેપરમાં વાંચો" : "Read in E-Paper")}
                    compact
                  />
                ))}
              </div>
            </div>

            {/* Saurashtra Trust Heritage Box */}
            <div className="bg-amber-50/50 border border-amber-200 p-5 text-xs text-gray-700">
              <h3 className="font-bold text-amber-950 mb-2 font-serif text-sm">
                {locale === "gu" ? "જન્મભૂમિ પ્રવાસી વારસો" : "Janmabhoomi Pravasi Heritage"}
              </h3>
              <p className="leading-relaxed">
                {locale === "gu"
                  ? "૧૯૩૯થી પ્રગટ થતું જન્મભૂમિ પ્રવાસી ગુજરાતી પરિવારોનું માનીતું રવિવારીય સાપ્તાહિક છે. સૌરાષ્ટ્ર ટ્રસ્ટના સ્થાપક અમૃતલાલ શેઠના આદર્શો સાથે તે મુક્ત અને મૂલ્યનિષ્ઠ પત્રકારત્વનું પ્રતીક છે."
                  : "Published since 1939, Janmabhoomi Pravasi is a revered Sunday weekly family newspaper of the Saurashtra Trust, continuing the legacy of ethical public journalism."}
              </p>
            </div>
          </aside>
        </div>

        {/* Dynamic Related Stories Grid */}
        <RelatedPravasiStories
          articles={relatedArticles}
          locale={locale}
          currentCategory={article.category}
        />
      </div>
  );
}
