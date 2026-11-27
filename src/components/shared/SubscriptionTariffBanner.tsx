"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  X,
  Newspaper,
  ShieldCheck,
} from "lucide-react";
import { SupportedLocale } from "@/lib/i18n/config";

interface SubscriptionTariffBannerProps {
  locale: SupportedLocale;
  dismissible?: boolean;
  className?: string;
}

/**
 * Official Saurashtra Trust Subscriber Tariff Component
 * Showcases the ₹500/year Janmabhoomi + Pravasi digital subscription,
 * the ₹1600/year combo plan, and direct WhatsApp helpline (+91 88288 00282).
 */
export function SubscriptionTariffBanner({
  locale,
  dismissible = false,
  className = "",
}: SubscriptionTariffBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const isGu = locale === "gu";

  if (dismissed) return null;

  return (
    <div
      className={`bg-gradient-to-r from-[#01528c] via-[#016BB7] to-[#0b3558] text-white rounded-sm border-2 border-amber-400/40 shadow-sm p-4 sm:p-5 relative overflow-hidden ${className}`}
    >
      {/* Decorative background glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

      {dismissible && (
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-2.5 right-2.5 text-white/70 hover:text-white p-1 rounded-full transition-colors"
          aria-label="Dismiss banner"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left Info Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-amber-400 text-brand-dark font-black text-[11px] px-2 py-0.5 rounded-xs uppercase tracking-wide">
              {isGu ? "વાર્ષિક ડિજિટલ સદસ્યતા ઓફર" : "ANNUAL DIGITAL MEMBERSHIP"}
            </span>
            <span className="text-[11px] font-semibold text-white/80 bg-white/10 px-2 py-0.5 rounded-xs">
              {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ સ્થાપના ૧૯૩૧" : "Saurashtra Trust Estd. 1931"}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-serif font-black text-white leading-tight">
            {isGu
              ? "જન્મભૂમિ (દૈનિક) + જન્મભૂમિ પ્રવાસી ડિજિટલ સંસ્કરણ"
              : "Janmabhoomi (Daily) + Janmabhoomi Pravasi Digital Edition"}
          </h3>

          <p className="text-xs text-white/90 leading-relaxed font-normal">
            {isGu
              ? "સંપૂર્ણ ઈ-પેપર, મધુવન સાપ્તાહિક પૂર્તિ, આર્કાઇવ અને વિશ્વસનીય પત્રકારિતાનું અમર્યાદિત વાચન તમારા મોબાઈલ અને કમ્પ્યુટર પર."
              : "Unlimited digital access to broadsheets, Madhuvan Purti, archives, and independent journalism on mobile and desktop."}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-amber-200/95 font-medium pt-1">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
              {isGu ? "મુખ્ય અખબાર + મધુવન પૂર્તિ" : "Main Broadsheet + Madhuvan Purti"}
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
              {isGu ? "સંપૂર્ણ હાઈ-રેઝોલ્યુશન ઈ-પેપર" : "High-Res Broadsheet Zoom"}
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
              {isGu ? "કોઈ જાહેરાત અવરોધ નહીં" : "Ad-Free Digital Reader"}
            </span>
          </div>
        </div>

        {/* Right Tariff & CTA Card (5 Cols) */}
        <div className="lg:col-span-5 bg-white/10 backdrop-blur-xs border border-white/20 rounded-xs p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-baseline justify-between border-b border-white/15 pb-2.5">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-amber-200 font-bold block">
                {isGu ? "વાર્ષિક લવાજમ (૧ વર્ષ)" : "Annual Plan (1 Year)"}
              </span>
              <span className="text-2xl sm:text-3xl font-serif font-black text-white">
                ₹500{" "}
                <span className="text-xs font-normal text-white/70">
                  {isGu ? "/ વર્ષ" : "/ year"}
                </span>
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-white/70 block">
                {isGu ? "૫ પ્રકાશનોનો કોમ્બો:" : "5-Paper Combo:"}
              </span>
              <span className="text-xs font-bold text-amber-300">
                ₹1,600{" "}
                <span className="text-[10px] font-normal text-white/70">
                  {isGu ? "/ વર્ષ" : "/ yr"}
                </span>
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/${locale}/subscribe`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-brand-dark font-black text-xs py-2 px-3 rounded-xs transition-colors shadow-xs"
              >
                <span>{isGu ? "યોજનાઓ જુઓ અને સબ્સ્ક્રાઇબ કરો" : "View Plans & Subscribe"}</span>
              </Link>

              <a
                href="https://wa.me/918828800282?text=Janmabhoomi%20Pravasi%20Digital%20Subscription%20Enquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3 rounded-xs transition-colors shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/80 pt-0.5">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                {isGu ? "હેલ્પલાઇન: 88288 00282" : "Helpline: +91 88288 00282"}
              </span>
              <span className="text-white/60">
                {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ કાર્યાલય, ફોર્ટ, મુંબઈ" : "Janmabhoomi Bhavan, Fort, Mumbai"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
