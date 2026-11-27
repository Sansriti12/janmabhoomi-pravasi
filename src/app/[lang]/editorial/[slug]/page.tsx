import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Feather, Calendar, ArrowLeft, Quote, BookOpen } from "lucide-react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { getLocalizedText } from "@/lib/data/types";
import { ArticleShareBar } from "@/components/shared/ArticleShareBar";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const editorial = await newsDataProvider.getEditorialBySlug(slug);

  if (!editorial) {
    return { title: "અગ્રલેખ | જન્મભૂમિ પ્રવાસી" };
  }

  const title = getLocalizedText(editorial.title, locale);
  const description = getLocalizedText(editorial.excerpt, locale);

  return {
    title: `${title} | અગ્રલેખ - જન્મભૂમિ પ્રવાસી`,
    description,
  };
}

export default async function EditorialDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);
  const isGu = locale === "gu";

  const editorial = await newsDataProvider.getEditorialBySlug(slug);
  if (!editorial) {
    notFound();
  }

  const { previousEditorials = [] } = await newsDataProvider.getEditorials();
  const otherEditorials = previousEditorials.filter((e) => e.slug !== slug);

  const paragraphs = editorial.teaserParagraphs[locale] || editorial.teaserParagraphs.en || [];
  const editorialTitle = getLocalizedText(editorial.title, locale);
  const editorialExcerpt = getLocalizedText(editorial.excerpt, locale);
  const authorName = getLocalizedText(editorial.author, locale);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
  const editorialUrl = `${siteUrl}/${locale}/editorial/${slug}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back to Editorials */}
      <div className="mb-5">
        <Link
          href={`/${locale}/editorial`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isGu ? "તમામ અગ્રલેખો પર પાછા જાઓ" : "Back to Editorials"}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Article */}
        <article className="lg:col-span-8 bg-white border border-gray-200 p-6 sm:p-10 shadow-xs">
          <div className="flex items-center gap-2 text-brand-primary text-xs font-bold uppercase tracking-wider mb-2">
            <Feather className="w-4 h-4" />
            <span>{isGu ? "સંપાદકીય લેખ" : "Editorial Column"}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-brand-dark mb-4 leading-tight">
            {editorialTitle}
          </h1>

          <div className="flex items-center gap-3 text-xs text-gray-500 mb-4 pb-3 border-b border-gray-100">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-brand-primary" />
              {editorial.publishedDate}
            </span>
            <span>•</span>
            <span className="font-semibold text-brand-dark">
              {authorName || (isGu ? "તંત્રીશ્રી, જન્મભૂમિ પ્રવાસી" : "Editor, Janmabhoomi Pravasi")}
            </span>
          </div>

          <div className="my-4">
            <ArticleShareBar title={editorialTitle} url={editorialUrl} lang={locale} />
          </div>

          <div className="bg-blue-50/50 border-l-4 border-brand-primary p-4 my-6 italic text-gray-700 font-serif">
            <Quote className="w-6 h-6 text-brand-primary/40 mb-1" />
            <p className="text-base">{editorialExcerpt}</p>
          </div>

          <div className="prose prose-lg max-w-none text-gray-800 font-serif leading-relaxed space-y-4">
            {paragraphs.map((p: string, idx: number) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
            <span>
              {isGu
                ? "જન્મભૂમિ પ્રવાસી - સૌરાષ્ટ્ર ટ્રસ્ટ (સ્થાપના 1939)"
                : "Janmabhoomi Pravasi - Saurashtra Trust (Estd. 1939)"}
            </span>
            <Link
              href={`/${locale}/epaper`}
              className="font-bold text-brand-primary hover:underline flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {isGu ? "ઈ-પેપરમાં વાંચો" : "Read in E-Paper"}
            </Link>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-gray-200 p-5 shadow-xs">
            <h3 className="text-base font-bold font-serif text-brand-dark border-b-2 border-brand-primary pb-2 mb-4">
              {isGu ? "અન્ય અગ્રલેખો" : "Other Editorials"}
            </h3>
            <div className="divide-y divide-gray-100">
              {otherEditorials.map((item) => {
                const itemTitle = getLocalizedText(item.title, locale);
                const itemExcerpt = getLocalizedText(item.excerpt, locale);

                return (
                  <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                    <span className="text-[11px] text-gray-400 block mb-1">
                      {item.publishedDate}
                    </span>
                    <h4 className="font-bold text-sm text-gray-900 hover:text-brand-primary">
                      <Link href={`/${locale}/editorial/${item.slug}`}>
                        {itemTitle}
                      </Link>
                    </h4>
                    <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                      {itemExcerpt}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
