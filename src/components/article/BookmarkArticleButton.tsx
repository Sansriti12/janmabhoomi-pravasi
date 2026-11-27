"use client";

import React, { useState } from "react";
import { Bookmark, BookmarkCheck, Check } from "lucide-react";
import { useSavedStories } from "@/lib/context/SavedStoriesContext";
import { SupportedLocale } from "@/lib/i18n/config";

interface BookmarkArticleButtonProps {
  slug: string;
  title: string;
  category: string;
  publishedAt?: string;
  readTime?: number;
  locale: SupportedLocale;
  compact?: boolean;
}

export function BookmarkArticleButton({
  slug,
  title,
  category,
  publishedAt,
  readTime,
  locale,
  compact = false,
}: BookmarkArticleButtonProps) {
  const isGu = locale === "gu";
  const { isSaved, toggleSave } = useSavedStories();
  const [justSaved, setJustSaved] = useState(false);

  const saved = isSaved(slug);

  const handleClick = () => {
    const isNowSaved = toggleSave({
      slug,
      title,
      category,
      publishedAt,
      readTime,
      locale,
    });
    if (isNowSaved) {
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 2000);
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        title={saved ? (isGu ? "વાંચન યાદીમાંથી દૂર કરો" : "Remove from Reading List") : (isGu ? "પછી વાંચવા સાચવો" : "Save for later")}
        aria-label={saved ? "Remove from Reading List" : "Save for later"}
        className={`p-1.5 rounded-md transition-colors cursor-pointer ${
          saved
            ? "text-amber-600 hover:text-amber-700 bg-amber-50"
            : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
        }`}
      >
        {saved ? (
          <BookmarkCheck className="h-4 w-4 fill-amber-500 text-amber-600" />
        ) : (
          <Bookmark className="h-4 w-4" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={saved ? "Saved in Reading List" : "Save story for later"}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-2xs ${
        saved
          ? "bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100"
          : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
      }`}
    >
      {justSaved ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600 animate-in zoom-in-75" />
          <span className="text-emerald-700 font-bold">
            {isGu ? "સાચવી લેવાયું!" : "Saved to List!"}
          </span>
        </>
      ) : saved ? (
        <>
          <BookmarkCheck className="h-3.5 w-3.5 text-amber-600 fill-amber-500" />
          <span>{isGu ? "સાચવેલ વાર્તા" : "Saved Story"}</span>
        </>
      ) : (
        <>
          <Bookmark className="h-3.5 w-3.5 text-slate-500" />
          <span>{isGu ? "વાર્તા સાચવો" : "Save Story"}</span>
        </>
      )}
    </button>
  );
}
