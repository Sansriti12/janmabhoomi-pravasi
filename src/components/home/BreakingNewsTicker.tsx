"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NewsArticle, getLocalizedText } from "@/lib/data/types";
import { Locale } from "@/lib/i18n/config";

interface BreakingNewsTickerProps {
  articles: NewsArticle[];
  lang: Locale;
  label?: string;
}

export function BreakingNewsTicker({
  articles,
  lang,
  label = "તાજા પ્રવાહો",
}: BreakingNewsTickerProps) {
  const [isPaused, setIsPaused] = useState(false);

  if (!articles.length) return null;

  const tickerItems = [...articles, ...articles];

  return (
    <section
      aria-label={label}
      className="w-full border-b border-[#016BB7]/15 bg-white shadow-2xs"
    >
      <div className="container-wide py-2 flex items-center gap-3 overflow-hidden">
        {/* Red Live Indicator Badge */}
        <div className="shrink-0 inline-flex items-center gap-2 rounded bg-[#B83232] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
          <span>{label}</span>
        </div>

        {/* Scrolling Marquee */}
        <div
          className="relative flex-1 overflow-hidden"
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            className="animate-ticker flex items-center gap-8 text-sm"
            style={{ animationPlayState: isPaused ? "paused" : undefined }}
          >
            {tickerItems.map((article, idx) => (
              <Link
                key={`${article.id}-${idx}`}
                href={`/${lang}/article/${article.slug}`}
                className="inline-flex items-center gap-2.5 text-[#1F2937] hover:text-[#016BB7] font-medium whitespace-nowrap transition-colors"
              >
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#F0F6FA] border border-[#016BB7]/20 text-[#016BB7]">
                  {getLocalizedText(article.categoryLabel, lang)}
                </span>
                <span>{getLocalizedText(article.title, lang)}</span>
                <span className="text-[#016BB7] font-bold">•</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
