import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Feather,
  BookOpen,
  Calendar,
  Quote,
  ArrowRight,
} from "lucide-react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { getLocalizedText } from "@/lib/data/types";
import { ArticleShareBar } from "@/components/shared/ArticleShareBar";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);
  return {
    title: `${dict.nav?.editorial || "અગ્રલેખ"} (સંપાદકીય) | જન્મભૂમિ પ્રવાસી`,
    description: "જન્મભૂમિ પ્રવાસીનું સાપ્તાહિક અગ્રલેખ - સામાજિક, સાંસ્કૃતિક અને રાષ્ટ્રીય પ્રવાહો પર તટસ્થ અને મનનીય દ્રષ્ટિ.",
  };
}

export default async function EditorialPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);
  const isGu = locale === "gu";

  const { todaysEditorial, previousEditorials = [] } =
    await newsDataProvider.getEditorials();

  const editorial = todaysEditorial;
  const paragraphs = editorial
    ? editorial.teaserParagraphs[locale] || editorial.teaserParagraphs.en || []
    : [];

  const editorialTitle = editorial ? getLocalizedText(editorial.title, locale) : "";
  const editorialExcerpt = editorial ? getLocalizedText(editorial.excerpt, locale) : "";
  const authorName = editorial ? getLocalizedText(editorial.author, locale) : "";

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
  const editorialUrl = `${siteUrl}/${locale}/editorial`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Editorial Header */}
      <div className="border-b-4 border-brand-primary pb-4 mb-8">
        <div className="flex items-center gap-2 text-brand-primary text-xs font-bold uppercase tracking-wider mb-1">
          <Feather className="w-4 h-4" />
          <span>{isGu ? "જન્મભૂમિ પ્રવાસી સંપાદકીય મંડળ" : "Pravasi Editorial Board"}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-brand-dark">
          {dict.nav?.editorial || (isGu ? "અગ્રલેખ" : "Editorial")}
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          {isGu
            ? "સાપ્તાહિક ચિંતન: સામાજિક મૂલ્યો, ભાષા, સંસ્કૃતિ અને સમકાલીન રાષ્ટ્રીય વિષયો પર વિચારપ્રેરક દ્રષ્ટિકોણ"
            : "Weekly reflections on culture, social values, and contemporary national affairs."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Editorial */}
        <article className="lg:col-span-8 bg-white border border-gray-200 p-6 sm:p-10 shadow-xs">
          {editorial ? (
            <>
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-3 border-b border-gray-100 pb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                  {editorial.publishedDate}
                </span>
                <span>•</span>
                <span className="font-semibold text-brand-dark">
                  {authorName || (isGu ? "તંત્રીશ્રી, જન્મભૂમિ પ્રવાસી" : "Editor, Janmabhoomi Pravasi")}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-brand-dark mb-4 leading-snug">
                {editorialTitle}
              </h2>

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

              {/* Editorial Badge */}
              <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
                <span>
                  {isGu
                    ? "સૌરાષ્ટ્ર ટ્રસ્ટ સ્થાપિત મૂલ્યો - સત્ય અને લોકકલ્યાણ"
                    : "Saurashtra Trust Founding Principles - Truth and Public Welfare"}
                </span>
                <Link
                  href={`/${locale}/epaper`}
                  className="font-bold text-brand-primary hover:underline flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {isGu ? "ઈ-પેપરમાં અગ્રલેખ પાનું" : "Editorial Page in E-Paper"}
                </Link>
              </div>
            </>
          ) : (
            <p className="text-gray-500 py-8 text-center">
              {isGu ? "હાલ અગ્રલેખ ઉપલબ્ધ નથી." : "No editorial currently available."}
            </p>
          )}
        </article>

        {/* Sidebar: Editorial Archive */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-gray-200 p-5 shadow-xs">
            <h3 className="text-base font-bold font-serif text-brand-dark border-b-2 border-brand-primary pb-2 mb-4">
              {isGu ? "અગાઉના અગ્રલેખો" : "Previous Editorials"}
            </h3>
            <div className="divide-y divide-gray-100">
              {previousEditorials.map((item) => {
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
                    <Link
                      href={`/${locale}/editorial/${item.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-primary hover:text-brand-accent mt-2"
                    >
                      <span>{isGu ? "વાંચો" : "Read"}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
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
