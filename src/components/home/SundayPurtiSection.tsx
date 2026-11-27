"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, ArrowRight, Feather } from "lucide-react";
import { NewsArticle, getLocalizedText } from "@/lib/data/types";
import { Locale } from "@/lib/i18n/config";
import { Dictionary } from "@/lib/i18n/dictionaries";

interface SundayPurtiSectionProps {
  articles: NewsArticle[];
  lang: Locale;
  dict: Dictionary;
}

export function SundayPurtiSection({
  articles,
  lang,
  dict,
}: SundayPurtiSectionProps) {
  if (!articles.length) return null;

  const mainPurti = articles[0];
  const otherPurti = articles.slice(1, 4);

  return (
    <section
      aria-labelledby="sunday-purti-heading"
      className="container-wide py-6"
    >
      <div className="rounded-2xl border-2 border-[#016BB7]/30 bg-gradient-to-br from-[#F0F6FA] via-white to-[#E3F0FA] p-5 sm:p-7 shadow-xs">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#016BB7] pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-[#016BB7] text-white shadow-2xs">
              <Feather className="h-5 w-5" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B83232]">
                {lang === "gu" ? "વિશેષ રવિવારીય રંગીન પૂર્તિ" : "SUNDAY COLOR SUPPLEMENT"}
              </span>
              <h2
                id="sunday-purti-heading"
                className="text-xl sm:text-2xl font-black text-[#0B3558] tracking-tight"
              >
                {lang === "gu"
                  ? "જન્મભૂમિ પ્રવાસી — સાહિત્યિક અને પારિવારિક પૂર્તિ"
                  : "Janmabhoomi Pravasi — Sunday Literary & Family Supplement"}
              </h2>
            </div>
          </div>
          <Link
            href={`/${lang}/category/purti`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#016BB7] hover:text-[#015a99] transition-colors"
          >
            <span>{lang === "gu" ? "તમામ પૂર્તિ લેખો જુઓ" : "Explore All Purti Articles"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Purti Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Purti Feature (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#016BB7]/20 p-4 sm:p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <Link
                href={`/${lang}/article/${mainPurti.slug}`}
                className="group block"
              >
                <div className="relative aspect-16/9 w-full overflow-hidden rounded-lg bg-slate-100">
                  <Image
                    src={mainPurti.imageUrl}
                    alt={getLocalizedText(mainPurti.title, lang)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-[#B83232] text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded shadow-2xs">
                    {lang === "gu" ? "મુખ્ય પૂર્તિ લેખ" : "Featured Essay"}
                  </div>
                </div>

                <h3 className="mt-3.5 text-lg sm:text-xl font-extrabold text-[#1F2937] group-hover:text-[#016BB7] leading-snug transition-colors">
                  {getLocalizedText(mainPurti.title, lang)}
                </h3>
              </Link>

              {mainPurti.subtitle && (
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#016BB7]">
                  {getLocalizedText(mainPurti.subtitle, lang)}
                </p>
              )}

              <p className="mt-2 text-xs sm:text-sm text-[#1F2937]/80 leading-relaxed line-clamp-3">
                {getLocalizedText(mainPurti.summary, lang)}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#016BB7]/10 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-500">
                {getLocalizedText(mainPurti.author, lang)}
              </span>
              <Link
                href={`/${lang}/epaper?page=${mainPurti.epaperPageNumber || 4}`}
                className="inline-flex items-center gap-1 font-bold text-[#016BB7] hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>
                  {lang === "gu"
                    ? `પૂર્તિ પાનું ${mainPurti.epaperPageNumber || 4} ઈ-પેપરમાં વાંચો`
                    : `Read Page ${mainPurti.epaperPageNumber || 4} in E-Paper`}
                </span>
              </Link>
            </div>
          </div>

          {/* Sub Purti Stories (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
            {otherPurti.map((article, idx) => {
              const title = getLocalizedText(article.title, lang);
              const summary = getLocalizedText(article.summary, lang);
              const category = getLocalizedText(article.categoryLabel, lang);
              return (
                <article
                  key={article.id}
                  className="bg-white rounded-xl border border-[#016BB7]/15 p-3.5 hover:border-[#016BB7]/40 hover:shadow-2xs transition-all flex gap-3"
                >
                  <Link
                    href={`/${lang}/article/${article.slug}`}
                    className="relative w-24 sm:w-28 shrink-0 aspect-square rounded-md overflow-hidden bg-slate-100"
                  >
                    <Image
                      src={article.imageUrl}
                      alt={title}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#016BB7]">
                        {category}
                      </span>
                      <Link href={`/${lang}/article/${article.slug}`}>
                        <h4 className="text-xs sm:text-sm font-bold text-[#1F2937] hover:text-[#016BB7] line-clamp-2 leading-snug transition-colors mt-0.5">
                          {title}
                        </h4>
                      </Link>
                      <p className="mt-1 text-[11px] text-[#1F2937]/70 line-clamp-2 leading-relaxed">
                        {summary}
                      </p>
                    </div>

                    <div className="mt-1 text-[10px] font-semibold text-[#016BB7] flex items-center gap-1">
                      <span>{lang === "gu" ? "વાંચો" : "Read"}</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
