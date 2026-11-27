"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Bookmark,
  X,
  Trash2,
  BookOpen,
  ArrowRight,
  Clock,
} from "lucide-react";
import { useSavedStories } from "@/lib/context/SavedStoriesContext";
import { Locale } from "@/lib/i18n/config";

interface SavedStoriesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Locale;
}

export function SavedStoriesDrawer({ isOpen, onClose, lang }: SavedStoriesDrawerProps) {
  const isGu = lang === "gu";
  const { savedStories, removeStory, clearAll, count } = useSavedStories();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Panel */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={isGu ? "મારી વાંચન યાદી" : "My Reading List"}
        className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-in slide-in-from-right duration-200"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-[#016BB7]/10 p-2 text-[#016BB7]">
              <Bookmark className="h-5 w-5 fill-[#016BB7]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 font-serif">
                {isGu ? "મારી વાંચન યાદી" : "Saved Reading List"}
              </h2>
              <p className="text-xs text-slate-500">
                {count > 0
                  ? isGu
                    ? `${count} વાર્તાઓ ઑફલાઇન સંગ્રહિત છે`
                    : `${count} stories saved for offline reading`
                  : isGu
                  ? "કોઈ સંગ્રહિત વાર્તા નથી"
                  : "No saved stories yet"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stories List Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {count === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-700">
                {isGu ? "તમારી યાદી ખાલી છે" : "Your Reading List is Empty"}
              </h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                {isGu
                  ? "કોઈપણ લેખ વાંચતી વખતે 'વાર્તા સાચવો' બટન પર ક્લિક કરો જેથી તમે તેને ગમે ત્યારે ફરી વાંચી શકો."
                  : "Tap 'Save Story' on any article to keep it here for reading during your commute or offline."}
              </p>
            </div>
          ) : (
            savedStories.map((item) => (
              <div
                key={item.slug}
                className="group relative bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:border-[#016BB7]/50 hover:shadow-xs transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B83232] bg-red-50 border border-red-200 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeStory(item.slug)}
                    title={isGu ? "દૂર કરો" : "Remove"}
                    className="text-slate-300 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <Link
                  href={`/${lang}/article/${item.slug}`}
                  onClick={onClose}
                  className="block mt-2 font-bold text-sm text-slate-900 group-hover:text-[#016BB7] transition-colors leading-snug line-clamp-2"
                >
                  {item.title}
                </Link>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-100 pt-2">
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <Clock className="h-3 w-3" />
                    <span>{item.readTime || 4} {isGu ? "મિનિટ" : "min"}</span>
                  </div>
                  <Link
                    href={`/${lang}/article/${item.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#016BB7] hover:underline"
                  >
                    <span>{isGu ? "વાંચો" : "Read Story"}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {count > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{isGu ? "યાદી સાફ કરો" : "Clear All"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#016BB7] text-white text-xs font-bold hover:bg-[#015a99] transition-colors cursor-pointer"
            >
              {isGu ? "વાંચન ચાલુ રાખો" : "Close"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
