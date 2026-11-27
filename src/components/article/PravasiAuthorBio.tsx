import React from "react";
import Link from "next/link";
import Image from "next/image";
import { User, Feather, Newspaper, Award, ChevronRight } from "lucide-react";
import { SupportedLocale } from "@/lib/i18n/config";

interface PravasiAuthorBioProps {
  authorName: string;
  locale: SupportedLocale;
  category?: string;
}

export function PravasiAuthorBio({ authorName, locale, category }: PravasiAuthorBioProps) {
  const isGu = locale === "gu";

  // Check if it's a known columnist or general bureau
  const isKundanVyas = authorName.toLowerCase().includes("kundan") || authorName.includes("કુંદન");
  const isPurtiWriter = category === "madhuvan" || category === "sahitya";

  const displayName = authorName || (isGu ? "જન્મભૂમિ પ્રવાસી ડેસ્ક" : "Janmabhoomi Pravasi Bureau");

  const roleText = isKundanVyas
    ? isGu
      ? "અગ્રણી પત્રકાર, પદ્મભૂષણ સન્માનિત વરિષ્ઠ સંપાદક અને સ્તંભકાર"
      : "Senior Political Commentator, Padma Bhushan Honouree & Columnist"
    : isPurtiWriter
    ? isGu
      ? "સાહિત્યિક યોગદાનકર્તા અને વિશેષ સમીક્ષક — સૌરાષ્ટ્ર ટ્રસ્ટ"
      : "Literary Feature Contributor & Critic — Saurashtra Trust"
    : isGu
    ? "સંપાદકીય ડેસ્ક — જન્મભૂમિ પ્રવાસી, મુંબઈ"
    : "Editorial Desk — Janmabhoomi Pravasi, Mumbai";

  const bioText = isKundanVyas
    ? isGu
      ? "દાયકાઓથી રાષ્ટ્રીય અને આંતરરાષ્ટ્રીય રાજકારણ પર ઊંડાણપૂર્વક વિશ્લેષણ પૂરું પાડતા કુંદન વ્યાસની સાપ્તાહિક કોલમ જન્મભૂમિ પ્રવાસીના વાચકોમાં વિશેષ આદર ધરાવે છે."
      : "Providing incisive national and geopolitical analysis for decades, Kundan Vyas's weekly broadsheet dispatches remain a hallmark of Saurashtra Trust's credible journalism."
    : isGu
    ? "૧૯૩૧માં સ્થપાયેલ સૌરાષ્ટ્ર ટ્રસ્ટની દીર્ઘ પરંપરા અનુસાર, જન્મભૂમિ પ્રવાસીનું સંપાદકીય મંડળ પારિવારિક મૂલ્યો, સાહિત્યિક ગુણવત્તા અને સત્યનિષ્ઠ પત્રકારત્વનું જતન કરે છે."
    : "Continuing the 87-year legacy of Saurashtra Trust (est. 1931), Janmabhoomi Pravasi's newsroom is dedicated to principled public journalism, cultural heritage, and literature.";

  return (
    <div className="my-8 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs transition-all">
      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
        {/* Avatar / Emblem */}
        <div className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-linear-to-br from-[#016BB7] to-[#014d84] text-white flex items-center justify-center shadow-sm border-2 border-white">
          {isKundanVyas ? (
            <Award className="w-7 h-7 text-amber-300" />
          ) : isPurtiWriter ? (
            <Feather className="w-7 h-7 text-amber-200" />
          ) : (
            <Newspaper className="w-7 h-7 text-white" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#B83232] block">
                {isGu ? "લેખક / સંપાદકીય વિશેષ" : "AUTHOR & EDITORIAL DESK"}
              </span>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 font-serif">
                {displayName}
              </h4>
            </div>

            <Link
              href={`/${locale}/category/${category || "madhuvan"}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#016BB7] hover:text-[#015896] hover:underline transition-colors"
            >
              <span>{isGu ? "આ લેખકના વધુ લેખો" : "More by this desk"}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p className="text-xs font-semibold text-slate-700">{roleText}</p>

          <p className="text-xs text-slate-600 leading-relaxed font-sans pt-1 border-t border-slate-200/70">
            {bioText}
          </p>
        </div>
      </div>
    </div>
  );
}
