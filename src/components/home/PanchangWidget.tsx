"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sun,
  Moon,
  Compass,
  ArrowRight,
  Clock,
  CalendarDays,
} from "lucide-react";
import { PanchangData, getLocalizedText } from "@/lib/data/types";
import { Locale } from "@/lib/i18n/config";
import { Dictionary } from "@/lib/i18n/dictionaries";

type CityKey = "mumbai" | "delhi" | "ahmedabad" | "surat" | "vadodara";

interface PanchangWidgetProps {
  panchang?: PanchangData;
  initialPanchang?: PanchangData;
  cityPanchangMap?: Record<CityKey, PanchangData>;
  lang: Locale;
  dict: Dictionary;
  showChoghadiya?: boolean;
}

const CITIES: Array<{ key: CityKey; en: string; gu: string }> = [
  { key: "mumbai", en: "Mumbai", gu: "મુંબઈ" },
  { key: "delhi", en: "Delhi", gu: "દિલ્હી" },
  { key: "ahmedabad", en: "Ahmedabad", gu: "અમદાવાદ" },
  { key: "surat", en: "Surat", gu: "સુરત" },
  { key: "vadodara", en: "Vadodra", gu: "વડોદરા" },
];

export function PanchangWidget({
  panchang,
  initialPanchang,
  cityPanchangMap,
  lang,
  dict,
  showChoghadiya = false,
}: PanchangWidgetProps) {
  const [selectedCity, setSelectedCity] = useState<CityKey>("mumbai");
  const [activeChoghadiyaTab, setActiveChoghadiyaTab] = useState<"day" | "night">("day");

  const activeData: PanchangData =
    (cityPanchangMap && cityPanchangMap[selectedCity]) ||
    panchang ||
    initialPanchang!;

  if (!activeData) return null;

  return (
    <section
      aria-labelledby="panchang-heading"
      className="container-wide py-4 sm:py-6 notranslate"
      translate="no"
    >
      <div className="rounded-xl border-2 border-[#016BB7]/30 bg-gradient-to-b from-white to-[#F0F6FA]/50 p-5 sm:p-7 shadow-xs">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b-2 border-[#016BB7]/20">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="h-6 w-1.5 bg-[#016BB7] rounded-full" />
              <Compass className="h-5 w-5 text-[#016BB7]" />
              <h2
                id="panchang-heading"
                className="text-lg sm:text-2xl font-extrabold text-[#1F2937] tracking-tight font-gujarati"
              >
                {lang === "gu"
                  ? "જન્મભૂમિ પ્રવાસી — દૈનિક અને રવિવારીય પંચાંગ"
                  : "Janmabhoomi Pravasi — Sunday & Daily Panchang"}
              </h2>
              <span className="rounded bg-[#016BB7]/10 px-2.5 py-0.5 text-xs font-bold text-[#016BB7]">
                {getLocalizedText(activeData.vikramSamvat, lang)}
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#1F2937]/75">
              {lang === "gu"
                ? "સૌરાષ્ટ્ર ટ્રસ્ટના પ્રમાણભૂત ખગોળશાસ્ત્રીય પંચાંગ આધારિત તિથિ, નક્ષત્ર, સૂર્યોદય-સૂર્યાસ્ત અને શુભ ચોઘડિયા."
                : "Authentic Hindu astronomical transit timings, tithi, nakshatra, and auspicious choghadiya."}
            </p>
          </div>

          {/* City Selector */}
          <div className="flex items-center gap-1.5 self-start md:self-auto bg-[#F0F6FA] p-1 rounded-lg border border-[#016BB7]/20">
            {CITIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setSelectedCity(c.key)}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  selectedCity === c.key
                    ? "bg-[#016BB7] text-white shadow-2xs"
                    : "text-[#1F2937] hover:text-[#016BB7]"
                }`}
              >
                {lang === "gu" ? c.gu : c.en}
              </button>
            ))}
          </div>
        </div>

        {/* Astronomical Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 my-5">
          {/* Tithi */}
          <div className="rounded-lg border border-[#016BB7]/15 bg-white p-3 text-center">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              {lang === "gu" ? "તિથિ" : "Tithi"}
            </span>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#016BB7] line-clamp-1">
              {getLocalizedText(activeData.tithi, lang)}
            </p>
          </div>

          {/* Nakshatra */}
          <div className="rounded-lg border border-[#016BB7]/15 bg-white p-3 text-center">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              {lang === "gu" ? "નક્ષત્ર" : "Nakshatra"}
            </span>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#1F2937] line-clamp-1">
              {getLocalizedText(activeData.nakshatra, lang)}
            </p>
          </div>

          {/* Sunrise */}
          <div className="rounded-lg border border-[#016BB7]/15 bg-white p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-amber-600 uppercase">
              <Sun className="h-3 w-3" />
              <span>{lang === "gu" ? "સૂર્યોદય" : "Sunrise"}</span>
            </div>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#1F2937]">
              {activeData.sunrise}
            </p>
          </div>

          {/* Sunset */}
          <div className="rounded-lg border border-[#016BB7]/15 bg-white p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-orange-600 uppercase">
              <Moon className="h-3 w-3" />
              <span>{lang === "gu" ? "સૂર્યાસ્ત" : "Sunset"}</span>
            </div>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#1F2937]">
              {activeData.sunset}
            </p>
          </div>

          {/* Rahu Kaal */}
          <div className="rounded-lg border border-[#B83232]/20 bg-[#FFF5F5] p-3 text-center">
            <span className="text-[11px] font-bold text-[#B83232] uppercase tracking-wider">
              {lang === "gu" ? "રાહુ કાળ" : "Rahu Kaal"}
            </span>
            <p className="mt-1 text-xs sm:text-sm font-bold text-[#B83232]">
              {activeData.rahuKaal}
            </p>
          </div>

          {/* Karan / Yoga */}
          <div className="rounded-lg border border-[#016BB7]/15 bg-white p-3 text-center">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              {lang === "gu" ? "યોગ • કરણ" : "Yoga / Karan"}
            </span>
            <p className="mt-1 text-xs sm:text-sm font-bold text-[#1F2937] line-clamp-1">
              {getLocalizedText(activeData.yoga, lang)} • {getLocalizedText(activeData.karana, lang)}
            </p>
          </div>
        </div>

        {/* Choghadiya Table */}
        {showChoghadiya && activeData.choghadiya && (
          <div className="mt-4 pt-4 border-t border-[#016BB7]/15">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#016BB7]" />
                <h3 className="text-sm font-bold text-[#1F2937]">
                  {lang === "gu" ? "આજના ચોઘડિયા મુહૂર્ત" : "Today's Choghadiya Timings"}
                </h3>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveChoghadiyaTab("day")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    activeChoghadiyaTab === "day"
                      ? "bg-[#016BB7] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {lang === "gu" ? "દિવસના ચોઘડિયા" : "Day Timings"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveChoghadiyaTab("night")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    activeChoghadiyaTab === "night"
                      ? "bg-[#016BB7] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {lang === "gu" ? "રાત્રિના ચોઘડિયા" : "Night Timings"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
              {activeData.choghadiya[activeChoghadiyaTab].map((ch, idx) => {
                const qualityColor =
                  ch.quality === "good"
                    ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                    : ch.quality === "bad"
                    ? "bg-red-50 border-red-200 text-red-800"
                    : "bg-amber-50 border-amber-200 text-amber-800";
                return (
                  <div
                    key={idx}
                    className={`rounded-md border p-2 text-center text-xs ${qualityColor}`}
                  >
                    <div className="font-bold">{getLocalizedText(ch.name, lang)}</div>
                    <div className="text-[10px] mt-0.5 font-medium">{ch.timing}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Link */}
        <div className="mt-4 pt-3 border-t border-[#016BB7]/15 flex items-center justify-between text-xs text-slate-600">
          <p className="italic">
            {getLocalizedText(activeData.auspiciousNote, lang)}
          </p>
          <Link
            href={`/${lang}/panchang`}
            className="text-[#016BB7] font-bold hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>{lang === "gu" ? "વિસ્તૃત પંચાંગ જુઓ" : "View Full Almanac"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
