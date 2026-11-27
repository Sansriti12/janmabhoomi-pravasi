import React from "react";
import Link from "next/link";
import { Feather, ChevronRight, Calendar, User, BookOpen } from "lucide-react";
import { NewsArticle, getLocalizedText } from "@/lib/data/types";
import { SupportedLocale } from "@/lib/i18n/config";

interface RajkiyaPravahoSectionProps {
  articles: NewsArticle[];
  locale: SupportedLocale;
}

/**
 * Flagship Weekly Sunday Column Component:
 * "મધુવન - રાજકીય પ્રવાહો" by કુંદન વ્યાસ (Kundan Vyas)
 * A revered Sunday political analysis tradition of Janmabhoomi Pravasi.
 */
export function RajkiyaPravahoSection({
  articles,
  locale,
}: RajkiyaPravahoSectionProps) {
  if (!articles || articles.length === 0) return null;

  const isGu = locale === "gu";
  const leadArticle = articles[0];
  const sideArticles = articles.slice(1);

  return (
    <section className="bg-gradient-to-r from-amber-50/60 via-white to-blue-50/40 border border-brand-primary/20 rounded-sm p-4 sm:p-6 shadow-xs relative overflow-hidden">
      {/* Decorative Traditional Newspaper Column Masthead */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-brand-primary/25 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center shrink-0 shadow-xs">
            <Feather className="w-5 h-5 text-amber-200" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider font-bold bg-[#B83232] text-white px-2 py-0.5 rounded-xs">
                {isGu ? "રવિવારીય વિશેષ કટાર" : "FLAGSHIP SUNDAY COLUMN"}
              </span>
              <span className="text-xs font-bold text-brand-primary">
                {isGu ? "કુંદન વ્યાસ" : "By Kundan Vyas"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-brand-dark tracking-tight mt-0.5">
              {isGu ? "મધુવન — રાજકીય પ્રવાહો" : "Madhuvan — Political Currents"}
            </h2>
          </div>
        </div>

        <Link
          href={`/${locale}/category/rajkiya-pravaho`}
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:text-brand-dark transition-colors self-start sm:self-auto"
        >
          <span>{isGu ? "તમામ રવિવારીય લેખો જુઓ" : "View All Sunday Essays"}</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Feature Column Card (8 Cols) */}
        <div className="lg:col-span-8 bg-white border border-gray-200/90 rounded-sm p-5 sm:p-6 shadow-xs space-y-3.5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 pb-2 border-b border-gray-100">
            <div className="flex items-center gap-1 font-semibold text-brand-primary">
              <User className="w-3.5 h-3.5" />
              <span>{isGu ? "કુંદન વ્યાસ (વરિષ્ઠ સંપાદક)" : "Kundan Vyas (Senior Editor)"}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{leadArticle.publishedAt ? leadArticle.publishedAt.slice(0, 10) : "15 નવેમ્બર 2026"}</span>
            </div>
            <span>•</span>
            <span className="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded text-[10px] font-bold">
              {isGu ? "પ્રવાસી અખબાર પાનું ૪" : "Pravasi Broadsheet Page 4"}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-brand-dark hover:text-brand-primary transition-colors leading-snug">
            <Link href={`/${locale}/article/${leadArticle.slug}`}>
              {getLocalizedText(leadArticle.title, locale)}
            </Link>
          </h3>

          {leadArticle.subtitle && (
            <p className="text-xs sm:text-sm text-gray-600 font-medium italic border-l-2 border-brand-primary/40 pl-3">
              {getLocalizedText(leadArticle.subtitle, locale)}
            </p>
          )}

          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-serif">
            {getLocalizedText(leadArticle.summary, locale) ||
              (leadArticle.teaserParagraphs
                ? getLocalizedText(
                    {
                      en: leadArticle.teaserParagraphs.en?.[0] || "",
                      gu: leadArticle.teaserParagraphs.gu?.[0] || "",
                    },
                    locale
                  )
                : "")}
          </p>

          <div className="pt-2 flex items-center justify-between">
            <Link
              href={`/${locale}/article/${leadArticle.slug}`}
              className="inline-flex items-center gap-1.5 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-xs hover:bg-brand-dark transition-colors shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isGu ? "સંપૂર્ણ ચિંતન વાંચો" : "Read Full Political Essay"}</span>
            </Link>

            <span className="text-[11px] text-gray-500 font-mono">
              {isGu ? "વાંચન સમય: ૬ મિનિટ" : "6 min read"}
            </span>
          </div>
        </div>

        {/* Previous Sunday Essays & Highlights (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white/80 border border-gray-200/90 rounded-sm p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark border-b border-gray-200 pb-2 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
              {isGu ? "અગાઉના રવિવારીય મધુવન લેખો" : "Recent Sunday 'Madhuvan' Columns"}
            </h4>

            <div className="space-y-3.5 divide-y divide-gray-100">
              {sideArticles.map((article) => (
                <div key={article.id} className="pt-3 first:pt-0">
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mb-1">
                    <Calendar className="w-3 h-3" />
                    <span>{article.publishedAt ? article.publishedAt.slice(0, 10) : "રવિવારીય સંસ્કરણ"}</span>
                  </div>
                  <h5 className="text-xs sm:text-sm font-serif font-bold text-brand-dark hover:text-brand-primary transition-colors leading-snug">
                    <Link href={`/${locale}/article/${article.slug}`}>
                      {getLocalizedText(article.title, locale)}
                    </Link>
                  </h5>
                  <p className="text-[11px] text-gray-600 line-clamp-2 mt-1">
                    {getLocalizedText(article.summary, locale)}
                  </p>
                </div>
              ))}

              <div className="pt-3">
                <div className="bg-amber-50/70 border border-amber-200/60 rounded p-2.5 text-[11px] text-amber-900">
                  <span className="font-bold block mb-0.5">
                    {isGu ? "કુંદન વ્યાસ પરિચય:" : "About Kundan Vyas:"}
                  </span>
                  {isGu
                    ? "સૌરાષ્ટ્ર ટ્રસ્ટ અને જન્મભૂમિ જૂથના વરિષ્ઠ સંપાદક તથા પદ્મશ્રી સન્માનિત પત્રકાર, જેમના રવિવારીય રાજકીય વિશ્લેષણો ભારતભરમાં માર્ગદર્શક ગણાય છે."
                    : "Senior Editor of Janmabhoomi Group & Saurashtra Trust, honored with Padma Shri, renowned for authoritative Sunday political perspectives."}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
