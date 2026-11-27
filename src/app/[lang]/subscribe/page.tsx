import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SubscribePortalClient } from "@/components/subscription/SubscribePortalClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu
      ? "સદસ્યતા અને લવાજમ યોજનાઓ | જન્મભૂમિ પ્રવાસી"
      : "Subscription & Membership Plans | Janmabhoomi Pravasi",
    description: isGu
      ? "જન્મભૂમિ પ્રવાસી ડિજિટલ ઈ-પેપર, મધુવન પૂર્તિ અને પ્રિન્ટ અખબાર માટે સત્તાવાર વાર્ષિક લવાજમ યોજનાઓ."
      : "Official annual subscription plans for Janmabhoomi Pravasi digital e-paper, Madhuvan Purti, and print editions.",
  };
}

export default async function SubscribePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);
  const isGu = locale === "gu";

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10">
      <div className="container-wide">
        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 bg-[#016BB7]/10 text-[#016BB7] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <span>{isGu ? "સત્તાવાર લવાજમ અને સદસ્યતા" : "OFFICIAL CIRCULATION & MEMBERSHIP"}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight font-serif">
            {isGu
              ? "જન્મભૂમિ પ્રવાસી — સદસ્યતા યોજનાઓ"
              : "Janmabhoomi Pravasi — Subscription Plans"}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            {isGu
              ? "ડિજિટલ ઈ-પેપર, મધુવન પૂર્તિ અને ઘરબેઠા પ્રિન્ટ અખબાર માટે સૌરાષ્ટ્ર ટ્રસ્ટ દ્વારા માન્ય વાર્ષિક સદસ્યતા યોજનાઓ પસંદ કરો."
              : "Experience trusted journalism, cultural literature, and full broadsheet pages with official annual plans from Saurashtra Trust (Estd. 1931)."}
          </p>
        </div>

        {/* 3 Tier Pricing Cards with Instant Razorpay Checkout */}
        <div className="mb-12">
          <SubscribePortalClient lang={locale} />
        </div>

        {/* Back to Home CTA */}
        <div className="text-center">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#016BB7] hover:underline"
          >
            <span>{isGu ? "← મુખ્ય પૃષ્ઠ પર પાછા જાઓ" : "← Return to Homepage"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
