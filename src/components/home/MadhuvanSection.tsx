"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  ArrowRight,
  Clock,
  Feather,
  Bookmark,
  Newspaper,
  ChevronRight,
} from "lucide-react";
import { NewsArticle, getLocalizedText } from "@/lib/data/types";
import { Locale } from "@/lib/i18n/config";
import { Dictionary } from "@/lib/i18n/dictionaries";

interface MadhuvanSectionProps {
  articles: NewsArticle[];
  lang: Locale;
  dict: Dictionary;
}

const MADHUVAN_PILL_TOPICS = [
  { slug: "rajkiya-pravaho", gu: "રાજકીય પ્રવાહો (કુંદન વ્યાસ)", en: "Political Currents (Kundan Vyas)" },
  { slug: "sahitya-darshan", gu: "સાહિત્ય દર્શન અને વિવેચન", en: "Literary Retrospectives" },
  { slug: "kavya-gosthi", gu: "કાવ્ય ગોષ્ઠિ અને ગઝલ", en: "Poetry & Gazals" },
  { slug: "pustak-parab", gu: "પુસ્તક પરબ અને સમીક્ષા", en: "Book Reviews" },
  { slug: "sanskar-sarvani", gu: "પારિવારિક જીવનમૂલ્યો", en: "Family Values & Life" },
  { slug: "bal-kishor", gu: "બાળ-કિશોર મંચ", en: "Bal-Kishor Youth Forum" },
  { slug: "aarogya", gu: "આરોગ્ય અને જીવનશૈલી", en: "Ayurveda & Wellness" },
];

const DEFAULT_SIDE_ARTICLES: Partial<NewsArticle>[] = [
  {
    id: "madhuvan-kundan-vyas",
    slug: "rajkiya-pravaho-kundan-vyas-column",
    title: {
      gu: "રાજકીય પ્રવાહો: રાષ્ટ્રીય સંઘવાદ અને સહકારી માળખાનું નવીનીકરણ",
      en: "Political Currents: Strengthening Federalism and Cooperative Governance",
    },
    subtitle: {
      gu: "કુંદન વ્યાસનો વિશેષ સાપ્તાહિક સ્તંભ",
      en: "Special Weekly Column by Kundan Vyas",
    },
    summary: {
      gu: "ભારતીય બંધારણીય વ્યવસ્થામાં રાજ્યોની સ્વાયત્તતા અને કેન્દ્ર સાથેના નાણાકીય સંબંધો પર વરિષ્ઠ સંપાદક કુંદન વ્યાસનું તલસ્પર્શી વિશ્લેષણ.",
      en: "Veteran editor Kundan Vyas's analytical deep-dive into state autonomy and federal financial equilibrium.",
    },
    categoryLabel: { gu: "રાજકીય પ્રવાહો", en: "Political Currents" },
    author: { gu: "કુંદન વ્યાસ (સંપાદક)", en: "Kundan Vyas (Editor)" },
    readTimeMinutes: 5,
    imageUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
    epaperPageNumber: 2,
  },
  {
    id: "madhuvan-sahitya-darshan",
    slug: "modern-gujarati-poetry-gazal-tradition",
    title: {
      gu: "ગુજરાતી ગઝલ અને કાવ્યધારા: મરીઝથી રમેશ પારેખ સુધીનો સફર",
      en: "The Gujarati Gazal Tradition: From Mareez to Ramesh Parekh",
    },
    subtitle: {
      gu: "સાહિત્ય દર્શન અને રસવિવેચન",
      en: "Literary Retrospectives & Critique",
    },
    summary: {
      gu: "ગુજરાતી કવિતામાં ભાષાની નાજુકતા અને આધુનિક સંવેદનાઓને ઉજાગર કરતી સાહિત્યિક શ્રેણી.",
      en: "Exploring lyrical nuances, contemporary aesthetics, and eternal motifs in Gujarati literature.",
    },
    categoryLabel: { gu: "સાહિત્ય દર્શન", en: "Literature & Arts" },
    author: { gu: "મધુવન સાહિત્ય મંચ", en: "Madhuvan Literary Desk" },
    readTimeMinutes: 4,
    imageUrl: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
    epaperPageNumber: 3,
  },
  {
    id: "madhuvan-sanskar-sarvani",
    slug: "joint-family-values-modern-life",
    title: {
      gu: "સંસ્કાર સરવાણી: આજના દોડધામભર્યા યુગમાં પારિવારિક સંવાદિતા",
      en: "Family Values in the Modern Era: Inter-Generational Harmony",
    },
    subtitle: {
      gu: "જીવન સંસ્કાર અને સુમેળ",
      en: "Family Values & Well-Being",
    },
    summary: {
      gu: "ત્રણ પેઢીઓ વચ્ચેના સંબંધો, સંસ્કાર અને પારિવારિક મૂલ્યોને જીવંત રાખવાનો વ્યવહારુ માર્ગદર્શક લેખ.",
      en: "Sociological and psychological insights into nurturing deep family bonds across generations.",
    },
    categoryLabel: { gu: "સંસ્કાર સરવાણી", en: "Family & Life" },
    author: { gu: "ડૉ. હર્ષદ ત્રિવેદી", en: "Dr. Harshad Trivedi" },
    readTimeMinutes: 4,
    imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80",
    epaperPageNumber: 4,
  },
];

export function MadhuvanSection({
  articles,
  lang,
  dict,
}: MadhuvanSectionProps) {
  if (!articles.length) return null;

  const isGu = lang === "gu";
  const mainPurti = articles[0] || (DEFAULT_SIDE_ARTICLES[0] as NewsArticle);
  const rawSide = articles.slice(1, 4);
  const sideArticles = (
    rawSide.length >= 3
      ? rawSide
      : [...rawSide, ...DEFAULT_SIDE_ARTICLES.slice(rawSide.length, 3)]
  ) as NewsArticle[];

  return (
    <section
      aria-labelledby="madhuvan-section-heading"
      className="container-wide py-3 sm:py-5"
    >
      <div className="rounded-2xl border-2 border-[#016BB7]/30 bg-white shadow-md overflow-hidden">
        {/* ========================================================================= */}
        {/* 1. DISTINCTIVE EDITORIAL MASTHEAD BANNER FOR MADHUVAN                     */}
        {/* ========================================================================= */}
        <div className="bg-gradient-to-r from-[#07243F] via-[#0B3558] to-[#01528c] text-white p-5 sm:p-6 relative overflow-hidden">
          {/* Subtle background ornamentation */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/20 pb-4">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-amber-400 text-[#07243F] shadow-sm shrink-0">
                <Feather className="h-6 w-6 text-[#B83232]" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-300/30 px-2.5 py-0.5 rounded-xs">
                    {isGu ? "સાપ્તાહિક સાહિત્યિક પૂર્તિ વિશેષ" : "WEEKLY LITERARY & FAMILY PURTI"}
                  </span>
                  <span className="text-[11px] text-white/70 font-medium hidden sm:inline">
                    {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ સ્થાપના ૧૯૩૧" : "Saurashtra Trust Estd. 1931"}
                  </span>
                </div>
                <h2
                  id="madhuvan-section-heading"
                  className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1 font-gujarati"
                >
                  {isGu ? "મધુવન — સાપ્તાહિક પૂર્તિ" : "Madhuvan — Literary & Family Purti"}
                </h2>
              </div>
            </div>

            {/* Right Header CTAs */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Link
                href={`/${lang}/category/madhuvan`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-3.5 py-2 transition-colors border border-white/25"
              >
                <span>{isGu ? "તમામ મધુવન લેખો" : "All Madhuvan Articles"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/${lang}/epaper?edition=madhuvan`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#B83232] hover:bg-[#9e2525] text-white font-bold text-xs sm:text-sm px-3.5 py-2 transition-colors shadow-xs"
              >
                <BookOpen className="h-4 w-4" />
                <span>{isGu ? "ઈ-પેપર પૂર્તિ" : "E-Paper Purti"}</span>
              </Link>
            </div>
          </div>

          <p className="mt-3 text-xs sm:text-sm text-white/90 leading-relaxed max-w-3xl font-normal">
            {isGu
              ? "૮૭ વર્ષથી ગુજરાતી પરિવારોના હૃદયમાં સ્થાન ધરાવતી જન્મભૂમિ પ્રવાસીની લોકપ્રિય સાપ્તાહિક પૂર્તિ 'મધુવન' — કુંદન વ્યાસના રાજકીય પ્રવાહો, સાહિત્ય દર્શન, કાવ્ય ગોષ્ઠિ, સંસ્કાર સરવાણી અને વૈચારિક લેખો."
              : "Curated weekly by Janmabhoomi Pravasi: Kundan Vyas's flagship political columns, critical literary essays, poetry, family values, book reviews, and cultural heritage."}
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 2. MODERN MAGAZINE-STYLE EDITORIAL GRID                                   */}
        {/* ========================================================================= */}
        <div className="p-5 sm:p-7 bg-[#FAF8F5]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* MAIN COVER FEATURE (7 COLS) */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:border-[#016BB7]/40 transition-all group">
              <div>
                <Link
                  href={`/${lang}/article/${mainPurti.slug}`}
                  className="block relative aspect-16/9 w-full overflow-hidden rounded-xl bg-slate-100 shadow-2xs mb-4"
                >
                  <Image
                    src={mainPurti.imageUrl || "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=80"}
                    alt={getLocalizedText(mainPurti.title, lang)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute top-3 left-3 bg-[#B83232] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded shadow-xs">
                    {isGu ? "મુખ્ય પૂર્તિ વિશેષ" : "FLAGSHIP COVER ESSAY"}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded flex items-center gap-1.5 shadow-xs">
                    <Clock className="h-3 w-3 text-amber-300" />
                    <span>{mainPurti.readTimeMinutes || 4} {isGu ? "મિનિટ વાચન" : "min read"}</span>
                  </div>
                </Link>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold text-[#016BB7] uppercase tracking-wider">
                    {getLocalizedText(mainPurti.categoryLabel, lang)}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {getLocalizedText(mainPurti.author, lang)}
                  </span>
                </div>

                <Link href={`/${lang}/article/${mainPurti.slug}`}>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-[#016BB7] leading-snug transition-colors font-gujarati">
                    {getLocalizedText(mainPurti.title, lang)}
                  </h3>
                </Link>

                {mainPurti.subtitle && (
                  <p className="mt-2 text-xs sm:text-sm font-semibold text-[#016BB7] leading-relaxed">
                    {getLocalizedText(mainPurti.subtitle, lang)}
                  </p>
                )}

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {getLocalizedText(mainPurti.summary, lang)}
                </p>
              </div>

              {/* Action Footer */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <Link
                  href={`/${lang}/article/${mainPurti.slug}`}
                  className="inline-flex items-center gap-1.5 font-bold text-[#016BB7] hover:text-[#015a99] group/btn"
                >
                  <span>{isGu ? "સંપૂર્ણ લેખ વાંચો" : "Read Full Article"}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                </Link>

                <Link
                  href={`/${lang}/epaper?page=${mainPurti.epaperPageNumber || 1}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-[#016BB7] bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#016BB7]" />
                  <span>
                    {isGu
                      ? `મધુવન પાનું ${mainPurti.epaperPageNumber || 1} ઈ-પેપરમાં જુઓ`
                      : `View in E-Paper (Page ${mainPurti.epaperPageNumber || 1})`}
                  </span>
                </Link>
              </div>
            </div>

            {/* CURATED FEATURED COLUMNS STACK (5 COLS) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
              {sideArticles.map((article, idx) => {
                const title = getLocalizedText(article.title, lang);
                const summary = getLocalizedText(article.summary, lang);
                const category = getLocalizedText(article.categoryLabel, lang);
                const author = getLocalizedText(article.author, lang);
                const isKundanVyas = author?.includes("કુંદન") || title?.includes("કુંદન");

                return (
                  <article
                    key={article.id || idx}
                    className="bg-white rounded-xl border border-slate-200 p-4 hover:border-[#016BB7] hover:shadow-xs transition-all flex flex-col justify-between group"
                  >
                    <div className="flex gap-3.5">
                      <Link
                        href={`/${lang}/article/${article.slug}`}
                        className="relative w-24 sm:w-28 shrink-0 aspect-square rounded-lg overflow-hidden bg-slate-100 shadow-2xs"
                      >
                        <Image
                          src={article.imageUrl || "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80"}
                          alt={title}
                          fill
                          sizes="112px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </Link>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-2xs ${
                              isKundanVyas
                                ? "bg-red-100 text-[#B83232]"
                                : "bg-blue-50 text-[#016BB7]"
                            }`}
                          >
                            {category}
                          </span>
                        </div>

                        <Link href={`/${lang}/article/${article.slug}`}>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#016BB7] line-clamp-2 leading-snug transition-colors">
                            {title}
                          </h4>
                        </Link>

                        <p className="mt-1 text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          {summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                      <span>{author}</span>
                      <Link
                        href={`/${lang}/article/${article.slug}`}
                        className="inline-flex items-center gap-1 font-bold text-[#016BB7] hover:underline"
                      >
                        <span>{isGu ? "વાંચો" : "Read"}</span>
                        <ChevronRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* 3. MADHUVAN DESK PILL TABS BAR                                           */}
          {/* ========================================================================= */}
          <div className="mt-6 pt-5 border-t border-slate-200">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {isGu ? "મધુવન પૂર્તિના મુખ્ય સ્તંભો અને વિભાગો:" : "Key Madhuvan Supplements & Columns:"}
              </span>
              <Link
                href={`/${lang}/category/madhuvan`}
                className="text-xs font-bold text-[#016BB7] hover:underline inline-flex items-center gap-1"
              >
                <span>{isGu ? "બધા વિભાગો જુઓ" : "View All Sections"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {MADHUVAN_PILL_TOPICS.map((topic) => (
                <Link
                  key={topic.slug}
                  href={`/${lang}/category/madhuvan`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white hover:bg-[#016BB7] text-slate-700 hover:text-white border border-slate-200 hover:border-[#016BB7] shadow-2xs transition-all"
                >
                  {isGu ? topic.gu : topic.en}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
