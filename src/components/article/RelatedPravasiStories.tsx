import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, ArrowRight, BookOpen } from "lucide-react";
import { NewsArticle } from "@/lib/data/types";
import { SupportedLocale } from "@/lib/i18n/config";
import { getLocalizedText } from "@/lib/data/types";

interface RelatedPravasiStoriesProps {
  articles: NewsArticle[];
  locale: SupportedLocale;
  currentCategory: string;
}

export function RelatedPravasiStories({
  articles,
  locale,
  currentCategory,
}: RelatedPravasiStoriesProps) {
  const isGu = locale === "gu";

  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <section className="mt-12 pt-8 border-t-2 border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#B83232]">
            {isGu ? "વાંચન યાત્રા આગળ ધપાવો" : "CONTINUE READING"}
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-serif">
            {isGu
              ? "જન્મભૂમિ પ્રવાસી વિશેષ અહેવાલો અને સાહિત્યિક લેખો"
              : "Related Pravasi Reports & Purti Features"}
          </h3>
        </div>

        <Link
          href={`/${locale}/category/${currentCategory}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#016BB7] hover:text-[#015896] hover:underline transition-colors shrink-0"
        >
          <span>{isGu ? "આ કેટેગરીના તમામ લેખો જુઓ" : "Explore All in This Section"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {articles.slice(0, 4).map((item) => {
          const title = getLocalizedText(item.title, locale);
          const categoryLabel = getLocalizedText(item.categoryLabel, locale);
          const authorName = getLocalizedText(item.author, locale);
          const pubDate = new Date(item.publishedAt);
          const formattedDate = !isNaN(pubDate.getTime())
            ? new Intl.DateTimeFormat(locale === "gu" ? "gu-IN" : "en-GB", {
                day: "numeric",
                month: "short",
              }).format(pubDate)
            : item.publishedAt;

          return (
            <article
              key={item.id}
              className="group flex flex-col justify-between bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-[#016BB7]/60 hover:shadow-md transition-all duration-200"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={
                      item.imageUrl ||
                      "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80"
                    }
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#B83232] text-white uppercase tracking-wider shadow-xs">
                      {categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3.5 space-y-2">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#016BB7] transition-colors line-clamp-2 leading-snug font-serif">
                    <Link href={`/${locale}/article/${item.slug}`}>
                      {title}
                    </Link>
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                    {getLocalizedText(item.summary, locale)}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-3.5 pb-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="truncate max-w-[120px] font-medium text-slate-700">
                  {authorName}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {formattedDate}
                  </span>
                  {item.epaperPageNumber && (
                    <span className="flex items-center gap-0.5 text-amber-700 font-semibold">
                      <BookOpen className="w-3 h-3 text-amber-600" />
                      P.{item.epaperPageNumber}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
