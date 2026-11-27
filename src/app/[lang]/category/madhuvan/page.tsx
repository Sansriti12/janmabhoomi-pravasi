import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Feather,
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  User,
  Quote,
  Newspaper,
  CheckCircle,
} from "lucide-react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { getLocalizedText } from "@/lib/data/types";
import { NewsCard } from "@/components/shared/NewsCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return {
    title: isGu
      ? "મધુવન — સાહિત્યિક અને પારિવારિક રવિવારીય પૂર્તિ | જન્મભૂમિ પ્રવાસી"
      : "Madhuvan — Sunday Literary & Family Purti | Janmabhoomi Pravasi",
    description: isGu
      ? "જન્મભૂમિ પ્રવાસીની લોકપ્રિય રવિવારીય પૂર્તિ મધુવન: પ્રખ્યાત સ્તંભકારો, સાહિત્ય, સાંસ્કૃતિક ચિંતન અને પારિવારિક વિશેષ લેખો."
      : "Janmabhoomi Pravasi's celebrated Sunday Purti Madhuvan: acclaimed columnists, literature, cultural essays, and family heritage features.",
  };
}

export default async function MadhuvanPurtiPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";
  const dict = getDictionary(locale);

  // Fetch all purti and literary articles
  const purtiArticles = await newsDataProvider.getSundayPurtiArticles();
  const allMadhuvanArticles = await newsDataProvider.getArticlesByCategory("madhuvan", 12);
  const columnArticles = await newsDataProvider.getMadhuvanColumnArticles(4);

  // Combine and deduplicate
  const combined = [
    ...purtiArticles,
    ...allMadhuvanArticles,
    ...columnArticles,
  ].filter((v, i, a) => a.findIndex((t) => t.id === v.id) === i);

  const leadEssay = combined[0];
  const sideEssays = combined.slice(1, 4);
  const restArticles = combined.slice(4);

  // Notable columnists index
  const columnists = [
    {
      name: isGu ? "કુંદન વ્યાસ" : "Kundan Vyas",
      title: isGu ? "રાજકીય પ્રવાહો" : "Rajkiya Pravaho",
      desc: isGu
        ? "રાષ્ટ્રીય અને વૈશ્વિક રાજકીય ઘટનાઓનું ઊંડાણપૂર્વક પૃથક્કરણ અને સંપાદકીય ચિંતન."
        : "Incisive analysis of national politics, governance, and geopolitics.",
      tag: isGu ? "રાજકીય વિશ્લેષણ" : "POLITICAL ANALYSIS",
    },
    {
      name: isGu ? "સાહિત્ય સમીક્ષા મંડળ" : "Literary Review Desk",
      title: isGu ? "પુસ્તક પરિક્રમા" : "Pustak Parikrama",
      desc: isGu
        ? "સમકાલીન અને ક્લાસિક ગુજરાતી કવિતા, નવલકથા અને વિવેચનાત્મક પુસ્તકોનો પરિચય."
        : "Critical reviews of contemporary and classic Gujarati books and poetry.",
      tag: isGu ? "પુસ્તક સમીક્ષા" : "BOOK REVIEWS",
    },
    {
      name: isGu ? "જીવન સંસ્કાર ડેસ્ક" : "Heritage & Family Desk",
      title: isGu ? "પારિવારિક ચિંતન" : "Family & Values",
      desc: isGu
        ? "સંયુક્ત કુટુંબ, સંસ્કાર, સ્વાસ્થ્ય અને બદલાતા સમાજમાં સંબંધોનું જતન."
        : "Intergenerational harmony, wellness, and joint family cultural heritage.",
      tag: isGu ? "જીવનશૈલી" : "LIFESTYLE & VALUES",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* 1. LITERARY HERO MASTHEAD BANNER */}
      <div className="relative rounded-3xl bg-linear-to-r from-[#07243F] via-[#014d84] to-[#016BB7] text-white p-6 sm:p-10 shadow-xl overflow-hidden border border-blue-900/40">
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-amber-300">
            <Feather className="w-3.5 h-3.5" />
            <span>{isGu ? "સાપ્તાહિક રવિવારીય રંગીન પૂર્તિ વિશેષ" : "WEEKLY SUNDAY COLOR PURTI"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-serif tracking-tight leading-tight">
            {isGu ? "મધુવન — સાહિત્યિક & પારિવારિક પૂર્તિ" : "Madhuvan — Literary & Family Purti"}
          </h1>

          <p className="text-sm sm:text-base text-blue-100 font-sans leading-relaxed max-w-2xl">
            {isGu
              ? "૧૯૩૧થી પ્રગટ થતા સૌરાષ્ટ્ર ટ્રસ્ટના વારસા સાથે, મધુવન ગુજરાતી વિચાર, સાહિત્યિક સૌંદર્ય, સંસ્કૃતિ અને પારિવારિક સંસ્કારોનું રવિવારીય સુવર્ણ પૃષ્ઠ છે."
              : "Rooted in Saurashtra Trust's 87-year legacy, Madhuvan is Janmabhoomi Pravasi's hallmark Sunday color broadsheet celebrating literature, culture, and family values."}
          </p>

          {/* Quick Stats / Heritage Pills */}
          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>{isGu ? "દરેક રવિવારે અખબાર સાથે" : "Every Sunday with Broadsheet"}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
              <span>{isGu ? "પ્રતિષ્ઠિત સ્તંભકારો અને લેખો" : "Hallmarked Columnists & Essays"}</span>
            </div>
            <Link
              href={`/${locale}/epaper`}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold transition-all shadow-md ml-auto"
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>{isGu ? "ઇ-પેપરમાં પૂર્તિ વાંચો" : "Read Purti in E-Paper"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. FEATURED ESSAY & HIGHLIGHTS GRID */}
      {leadEssay && (
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B83232]">
                {isGu ? "આ રવિવારનો મુખ્ય લેખ" : "THIS SUNDAY'S LEAD ESSAY"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black font-serif text-slate-900">
                {isGu ? "મધુવન વિશિષ્ટ સંપાદકીય પસંદગી" : "Madhuvan Featured Selections"}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Main Cover Story (7 cols) */}
            <article className="lg:col-span-7 group flex flex-col justify-between">
              <div>
                <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-slate-100 mb-4">
                  <Image
                    src={
                      leadEssay.imageUrl ||
                      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80"
                    }
                    alt={getLocalizedText(leadEssay.title, locale)}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-md text-xs font-black bg-[#B83232] text-white uppercase tracking-wider shadow-sm">
                      {getLocalizedText(leadEssay.categoryLabel, locale)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xl sm:text-2xl font-black font-serif text-slate-900 group-hover:text-[#016BB7] transition-colors leading-snug">
                    <Link href={`/${locale}/article/${leadEssay.slug}`}>
                      {getLocalizedText(leadEssay.title, locale)}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-sans line-clamp-3">
                    {getLocalizedText(leadEssay.summary, locale)}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">
                  {getLocalizedText(leadEssay.author, locale)}
                </span>
                <Link
                  href={`/${locale}/article/${leadEssay.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-[#016BB7] hover:underline"
                >
                  <span>{isGu ? "સંપૂર્ણ લેખ વાંચો" : "Read Full Story"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Right Side Purti Column Briefs (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
                {isGu ? "રવિવારીય વિશેષ કોલમ અને લેખો" : "SUNDAY COLUMNS & ESSAYS"}
              </h4>

              <div className="divide-y divide-slate-100">
                {sideEssays.map((essay) => (
                  <article key={essay.id} className="py-3.5 first:pt-0 group">
                    <div className="flex items-start gap-3">
                      <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                        <Image
                          src={
                            essay.imageUrl ||
                            "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=400&q=80"
                          }
                          alt={getLocalizedText(essay.title, locale)}
                          fill
                          sizes="80px"
                          className="object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <span className="text-[10px] font-bold text-[#B83232] uppercase">
                          {getLocalizedText(essay.categoryLabel, locale)}
                        </span>
                        <h5 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#016BB7] transition-colors line-clamp-2 font-serif leading-snug">
                          <Link href={`/${locale}/article/${essay.slug}`}>
                            {getLocalizedText(essay.title, locale)}
                          </Link>
                        </h5>
                        <p className="text-[11px] text-slate-500 truncate">
                          {getLocalizedText(essay.author, locale)}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. MADHUVAN COLUMNISTS SPOTLIGHT */}
      <section className="space-y-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#016BB7]">
            {isGu ? "વિચાર અને વિશ્લેષણ" : "VOICES & PERSPECTIVES"}
          </span>
          <h3 className="text-xl sm:text-2xl font-black font-serif text-slate-900">
            {isGu ? "મધુવનના નિયમિત સ્તંભકારો અને વિશેષ કોલમ" : "Madhuvan Columnists & Recurring Columns"}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {columnists.map((col, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-[#016BB7]/60 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-[#016BB7] uppercase tracking-wider">
                  {col.tag}
                </span>
                <h4 className="text-base font-bold text-slate-900 font-serif">
                  {col.title}
                </h4>
                <p className="text-xs font-semibold text-[#B83232]">
                  {col.name}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {col.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-500">
                  {isGu ? "પ્રવાસી સાપ્તાહિક પૂર્તિમાં પ્રગટ" : "Published in Sunday Purti"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ALL PURTI ARTICLES ARCHIVE GRID */}
      {restArticles.length > 0 && (
        <section className="space-y-5 pt-4">
          <div className="border-b-2 border-slate-200 pb-3 flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-black font-serif text-slate-900">
              {isGu ? "મધુવન પૂર્તિ સંગ્રહ અને લેખો" : "Madhuvan Purti Article Archive"}
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              {restArticles.length} {isGu ? "લેખો ઉપલબ્ધ" : "articles"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restArticles.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                lang={locale}
                readInEpaperLabel={
                  dict.home?.readInEpaper || (isGu ? "ઈ-પેપરમાં વાંચો" : "Read in E-Paper")
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. BROADSHEET PURTI E-PAPER CALLOUT */}
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 dark-purti-callout">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-200/80 text-amber-900 flex items-center justify-center shrink-0">
            <Newspaper className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-black font-serif text-amber-950 dark-purti-heading">
              {isGu
                ? "મધુવન પૂર્તિ મૂળ રંગીન મુદ્રિત સ્વરૂપે ઇ-પેપર પર વાંચો"
                : "Read the Authentic Madhuvan Color Broadsheet in E-Paper"}
            </h4>
            <p className="text-xs text-amber-900/80 mt-1 max-w-xl dark-purti-subtext">
              {isGu
                ? "મધુવનના તમામ સચિત્ર પાના, વિશેષ ફોટોગ્રાફી અને આકર્ષક લેઆઉટનો ડિજિટલ ઇ-પેપર રીડરમાં ઝૂમ અને હાઇ-ડેફિનેશન સાથે આનંદ માણો."
                : "Enjoy the authentic broadsheet typography, high-resolution photography, and full-page layout in our digital reader."}
            </p>
          </div>
        </div>

        <Link
          href={`/${locale}/epaper`}
          className="shrink-0 px-5 py-3 rounded-xl bg-[#B83232] hover:bg-[#992626] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
        >
          {isGu ? "ઇ-પેપર ખોલો" : "Open Broadsheet E-Paper"}
        </Link>
      </div>
    </div>
  );
}
