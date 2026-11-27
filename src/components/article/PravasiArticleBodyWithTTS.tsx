"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Volume2,
  Square as StopIcon,
  Play,
  BookOpen,
  ArrowRight,
  Sun,
  Coffee,
  Moon,
  Type,
  Lock,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { SupportedLocale } from "@/lib/i18n/config";
import { speakText, stopSpeaking } from "@/lib/utils/speechHelper";
import { useReaderComfort, ReaderTheme } from "@/lib/context/ReaderComfortContext";
import { useSubscriberAuth } from "@/lib/context/SubscriberAuthContext";
import { getLocalizedText } from "@/lib/data/types";

interface PravasiArticleBodyWithTTSProps {
  article: any;
  locale: SupportedLocale;
  paragraphs: string[];
}

export function PravasiArticleBodyWithTTS({
  article,
  locale,
  paragraphs,
}: PravasiArticleBodyWithTTSProps) {
  const isGu = locale === "gu";
  const { theme, setTheme, fontStep, decreaseFont, resetFont, increaseFont } = useReaderComfort();
  const { isAuthenticated, activeSubscriptions, openAuthModal } = useSubscriberAuth();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => {
      stopSpeaking();
    };
  }, [article?.slug]);

  const hasAccess = mounted && (isAuthenticated || activeSubscriptions.length > 0);

  const articleSummary = getLocalizedText(article.summary, locale);
  const titleText = getLocalizedText(article.title, locale);

  const allParagraphs =
    paragraphs.length > 0
      ? paragraphs
      : articleSummary
      ? [articleSummary]
      : [];

  const handleToggleAudio = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    stopSpeaking();

    const parts = [titleText];
    if (articleSummary && !allParagraphs.some((p) => p.includes(articleSummary.slice(0, 30)))) {
      parts.push(articleSummary);
    }
    parts.push(...allParagraphs);

    const fullText = parts.filter(Boolean).join(". ");
    const hasGujaratiScript = /[\u0A80-\u0AFF]/.test(fullText);

    const started = speakText(fullText, {
      lang: hasGujaratiScript ? "gu" : isGu ? "gu" : "en",
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });

    if (started) {
      setIsSpeaking(true);
    }
  };

  const themes: Array<{ key: ReaderTheme; label: string; icon: React.ReactNode }> = [
    { key: "light", label: isGu ? "લાઇટ" : "Light", icon: <Sun className="h-3 w-3" /> },
    { key: "sepia", label: isGu ? "સેપિયા" : "Sepia", icon: <Coffee className="h-3 w-3" /> },
    { key: "dark", label: isGu ? "ડાર્ક" : "Dark", icon: <Moon className="h-3 w-3" /> },
  ];

  return (
    <div className="space-y-6">
      {/* ========================================================================= */}
      {/* 1. ARTICLE READER COMFORT & TTS TOOLBAR (Priority 1)                      */}
      {/* ========================================================================= */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Left: Audio Listen TTS Player */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleAudio}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer ${
                isSpeaking
                  ? "bg-rose-600 text-white animate-pulse"
                  : "bg-[#B83232] text-white hover:bg-[#992626]"
              }`}
              title={isGu ? "લેખ સાંભળો" : "Listen to article"}
            >
              {isSpeaking ? (
                <>
                  <StopIcon className="h-3.5 w-3.5 fill-current" />
                  <span>{isGu ? "વાંચન બંધ કરો" : "Stop Audio"}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{isGu ? "લેખ સાંભળો (TTS)" : "Listen to Article"}</span>
                </>
              )}
            </button>

            <div className="hidden md:flex flex-col">
              <span className="text-xs font-bold text-slate-800">
                {isGu ? "ઓડિયો લિસન મોડ" : "Audio Listen Mode"}
              </span>
              <span className="text-[11px] text-slate-500">
                {isGu ? "ગુજરાતી વોઇસ પ્લેબેક" : "High-fidelity text-to-speech"}
              </span>
            </div>
          </div>

          {/* Right: Font Resizer & Theme Switcher */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            {/* Font Resizing Controls (A- / A / A+) */}
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={decreaseFont}
                disabled={fontStep <= 0}
                className="px-2 py-1 text-xs font-bold rounded hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-slate-700"
                title={isGu ? "ફોન્ટ કદ નાનું કરો (A-)" : "Decrease font size (A-)"}
              >
                A-
              </button>
              <button
                type="button"
                onClick={resetFont}
                className="px-2 py-1 text-xs font-bold rounded hover:bg-slate-100 transition-colors text-slate-700 border-x border-slate-100"
                title={isGu ? "સામાન્ય ફોન્ટ કદ (A)" : "Reset font size (A)"}
              >
                A
              </button>
              <button
                type="button"
                onClick={increaseFont}
                disabled={fontStep >= 3}
                className="px-2 py-1 text-xs font-bold rounded hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-slate-700"
                title={isGu ? "ફોન્ટ કદ મોટું કરો (A+)" : "Increase font size (A+)"}
              >
                A+
              </button>
            </div>

            {/* Reading Theme Switcher (Light / Sepia / Dark) */}
            <div className="flex items-center gap-0.5 bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
              {themes.map((t) => {
                const active = theme === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTheme(t.key)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? t.key === "dark"
                          ? "bg-slate-900 text-amber-300 shadow-xs"
                          : t.key === "sepia"
                          ? "bg-[#FAF5ED] text-[#78350f] shadow-xs"
                          : "bg-[#B83232] text-white shadow-xs"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                    title={t.label}
                  >
                    {t.icon}
                    <span className="hidden lg:inline text-[11px]">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. ARTICLE BODY CONTENT (Dynamically Scaled via Reader Comfort)            */}
      {/* ========================================================================= */}
      <div className="prose max-w-none text-slate-800 font-serif leading-relaxed space-y-4 reader-scalable">
        {allParagraphs.map((paragraph, index) => (
          <p key={index} className="reader-text leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* 3. SUNDAY / WEEKLY BROADSHEET E-PAPER BANNER                              */}
      {/* ========================================================================= */}
      <div className="mt-8 p-5 bg-red-50/60 border border-[#B83232]/30 rounded-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <BookOpen className="w-6 h-6 text-[#B83232] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-base font-gujarati">
                {isGu
                  ? "સંપૂર્ણ અખબાર અને પૂર્તિ ઇ-પેપર સ્વરૂપે વાંચો"
                  : "Read the Complete Edition in Pravasi E-Paper"}
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                {isGu
                  ? `જન્મભૂમિ પ્રવાસીની મૂળ મુદ્રિત આવૃત્તિ, કોલમ અને સચિત્ર પૂર્તિઓ ડિજિટલ ઈ-પેપર પર ઉપલબ્ધ છે.`
                  : "Access the authentic broadsheet print layout, interactive hotspots, and zoom features on our digital E-paper platform."}
              </p>
            </div>
          </div>
          <Link
            href={`/${locale}/epaper${article.epaperPageNumber ? `?page=${article.epaperPageNumber}` : ""}`}
            className="shrink-0 bg-[#B83232] hover:bg-[#992626] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors shadow-xs"
          >
            {isGu ? "ઈ-પેપર ખોલો" : "Open E-Paper"}
          </Link>
        </div>
      </div>
    </div>
  );
}
