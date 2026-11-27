"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, Calendar, Clock, ArrowRight, CornerDownLeft, Filter } from "lucide-react";
import { SupportedLocale } from "@/lib/i18n/config";
import { NewsArticle } from "@/lib/data/types";
import { getLocalizedText } from "@/lib/data/types";

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: SupportedLocale;
  articles: NewsArticle[];
}

export function QuickSearchModal({ isOpen, onClose, lang, articles }: QuickSearchModalProps) {
  const isGu = lang === "gu";
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
      setSelectedCategory("all");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Global ESC shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Filter categories available in Pravasi
  const categoryFilters = [
    { key: "all", labelEn: "All Topics", labelGu: "તમામ સમાચાર" },
    { key: "madhuvan", labelEn: "Madhuvan Purti", labelGu: "મધુવન પૂર્તિ" },
    { key: "sahitya", labelEn: "Literature & Arts", labelGu: "સાહિત્ય અને કલા" },
    { key: "national", labelEn: "National", labelGu: "રાષ્ટ્રીય" },
    { key: "city", labelEn: "City", labelGu: "મુંબઈ / શહેર" },
    { key: "business", labelEn: "Business", labelGu: "વ્યાપાર" },
    { key: "sports", labelEn: "Sports", labelGu: "રમતગમત" },
  ];

  const q = query.trim().toLowerCase();

  const filtered = articles.filter((article) => {
    // Category match
    if (selectedCategory !== "all") {
      if (selectedCategory === "madhuvan") {
        if (article.category !== "madhuvan" && article.category !== "purti") {
          return false;
        }
      } else if (article.category !== selectedCategory) {
        return false;
      }
    }

    if (!q) return true;

    const titleEn = article.title.en.toLowerCase();
    const titleGu = article.title.gu.toLowerCase();
    const summaryEn = article.summary.en.toLowerCase();
    const summaryGu = article.summary.gu.toLowerCase();
    const authorEn = article.author?.en?.toLowerCase() || "";
    const authorGu = article.author?.gu?.toLowerCase() || "";
    const slug = article.slug.toLowerCase();

    return (
      titleEn.includes(q) ||
      titleGu.includes(q) ||
      summaryEn.includes(q) ||
      summaryGu.includes(q) ||
      authorEn.includes(q) ||
      authorGu.includes(q) ||
      slug.includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 md:p-12 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-10 animate-in zoom-in-95 duration-150 my-auto quick-search-modal">
        {/* Search Header Bar */}
        <div className="relative flex items-center px-4 sm:px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <Search className="h-5 w-5 text-[#016BB7] shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isGu
                ? "જન્મભૂમિ પ્રવાસીમાં લેખો, મધુવન પૂર્તિ, કે સ્તંભકારો શોધો..."
                : "Search articles, Madhuvan Purti, columnists or news dispatches..."
            }
            className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-sm sm:text-base font-medium focus:outline-none"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors mr-2 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-2 py-1 rounded-md text-xs font-bold text-slate-500 bg-white border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Press ESC to close"
          >
            ESC
          </button>
        </div>

        {/* Category Filter Chips */}
        <div className="px-4 sm:px-5 py-2.5 bg-white border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Filter className="h-3 w-3" />
            {isGu ? "ફિલ્ટર:" : "Filter:"}
          </span>
          {categoryFilters.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-[#016BB7] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                {isGu ? cat.labelGu : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4 space-y-2.5">
          {filtered.length > 0 ? (
            filtered.slice(0, 8).map((article) => {
              const title = getLocalizedText(article.title, lang);
              const summary = getLocalizedText(article.summary, lang);
              const categoryLabel = getLocalizedText(article.categoryLabel, lang);
              const pubDate = new Date(article.publishedAt);
              const formattedDate = !isNaN(pubDate.getTime())
                ? new Intl.DateTimeFormat(lang === "gu" ? "gu-IN" : "en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  }).format(pubDate)
                : article.publishedAt;

              return (
                <Link
                  key={article.id}
                  href={`/${lang}/article/${article.slug}`}
                  onClick={onClose}
                  className="group flex items-start gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-xl border border-slate-100 hover:border-[#016BB7]/40 hover:bg-[#F0F6FA]/50 transition-all cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="relative w-16 h-14 sm:w-20 sm:h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <Image
                      src={
                        article.imageUrl ||
                        "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=400&q=80"
                      }
                      alt={title}
                      fill
                      sizes="80px"
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B83232]">
                        {categoryLabel}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar className="h-2.5 w-2.5" />
                        {formattedDate}
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#016BB7] transition-colors line-clamp-1 font-serif">
                      {title}
                    </h4>

                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 font-sans">
                      {summary}
                    </p>
                  </div>

                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#016BB7] group-hover:translate-x-1 transition-all shrink-0 self-center" />
                </Link>
              );
            })
          ) : (
            <div className="py-12 text-center space-y-2">
              <Search className="h-8 w-8 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">
                {isGu ? "કોઈ પરિણામ મળ્યા નથી" : "No matching articles found"}
              </p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {isGu
                  ? "કૃપા કરીને અન્ય કીવર્ડ્સ અથવા કેટેગરી ફિલ્ટર અજમાવો."
                  : "Try searching with different keywords or switch the category filter to 'All Topics'."}
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer Bar */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">
              {filtered.length} {isGu ? "લેખો ઉપલબ્ધ" : "articles found"}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 text-[10px] bg-white border border-slate-200 rounded font-mono shadow-2xs">Ctrl</kbd>
              <kbd className="px-1.5 py-0.5 text-[10px] bg-white border border-slate-200 rounded font-mono shadow-2xs">K</kbd>
              <span className="text-slate-400">{isGu ? "ખોલવા માટે" : "to open"}</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 text-[10px] bg-white border border-slate-200 rounded font-mono shadow-2xs">ESC</kbd>
              <span className="text-slate-400">{isGu ? "બંધ કરવા માટે" : "to close"}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
