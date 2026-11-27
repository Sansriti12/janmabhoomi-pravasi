import React from "react";
import type { Metadata } from "next";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { MaranPortalClient } from "@/components/maran/MaranPortalClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: isGu
      ? "મરણ નોંધ અને બેસણું | જન્મભૂમિ પ્રવાસી"
      : "Obituaries, Besanu & Prayer Meetings | Janmabhoomi Pravasi",
    description: isGu
      ? "જન્મભૂમિ પ્રવાસી મરણ નોંધ ડેસ્ક: મુંબઈ, ગુજરાત અને દેશ-વિદેશના ગુજરાતી સદ્ગતોને શ્રદ્ધાસુમન, બેસણાં અને પ્રાર્થના સભાની અધિકૃત સૂચનાઓ."
      : "Janmabhoomi Pravasi Obituaries & Remembrance Desk: Condolence meetings, prayer assemblies, and memorials across Mumbai and Gujarat.",
  };
}

export default async function MaranCategoryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";

  return (
    <div className="container-wide py-6 sm:py-10">
      <MaranPortalClient lang={locale} />
    </div>
  );
}
