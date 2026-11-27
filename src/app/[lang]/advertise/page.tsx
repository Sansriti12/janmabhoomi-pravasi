import React from "react";
import type { Metadata } from "next";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { AdvertisePortalClient } from "@/components/advertise/AdvertisePortalClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  return {
    title:
      locale === "gu"
        ? "જાહેરાત વિભાગ (Advertise With Us) | જન્મભૂમિ પ્રવાસી"
        : "Advertise With Us — Media Kit & Rate Card | Janmabhoomi Pravasi",
    description:
      locale === "gu"
        ? "જન્મભૂમિ પ્રવાસી મુદ્રિત અખબાર, વેબસાઇટ, ઇ-પેપર અને મધુવન પૂર્તિમાં ડિસ્પ્લે, ક્લાસિફાઇડ, જાહેર નોટિસ અને બેસણું જાહેરાત બુક કરો."
        : "Advertise across Janmabhoomi Pravasi print broadsheet, digital portal, E-Paper, and Madhuvan literary supplement.",
  };
}

export default async function AdvertisePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  return <AdvertisePortalClient lang={locale} />;
}
