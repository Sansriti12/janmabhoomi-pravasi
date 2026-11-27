import React from "react";
import type { Metadata } from "next";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  return {
    title: locale === "gu" ? "નિયમો અને શરતો | જન્મભૂમિ પ્રવાસી" : "Terms & Conditions | Janmabhoomi Pravasi",
  };
}

export default async function TermsConditionsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isGu = lang === "gu";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="bg-white border border-gray-200 p-6 sm:p-10 shadow-xs">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-dark border-b-2 border-brand-primary pb-3 mb-6">
          {isGu ? "નિયમો અને શરતો (Terms & Conditions)" : "Terms & Conditions"}
        </h1>
        <div className="prose prose-sm text-gray-700 font-serif leading-relaxed space-y-4">
          <p>
            {isGu
              ? "જન્મભૂમિ પ્રવાસીની વેબસાઇટનો ઉપયોગ કરતા પહેલા કૃપા કરીને આ શરતો ધ્યાનપૂર્વક વાંચો. આ વેબસાઇટ સૌરાષ્ટ્ર ટ્રસ્ટ દ્વારા સંચાલિત છે."
              : "Please read these terms carefully before accessing the Janmabhoomi Pravasi digital publication platforms, operated by the Saurashtra Trust."}
          </p>
          <h3 className="font-bold text-base text-brand-dark">
            {isGu ? "૧. કોપીરાઈટ અને બૌદ્ધિક સંપત્તિ" : "1. Copyright & Intellectual Property"}
          </h3>
          <p>
            {isGu
              ? "આ વેબસાઇટ પર પ્રકાશિત તમામ સાહિત્યિક લેખો, અગ્રલેખો, ફોટોગ્રાફ્સ અને ઈ-પેપર સંસ્કરણો સૌરાષ્ટ્ર ટ્રસ્ટની બૌદ્ધિક સંપત્તિ છે. પરવાનગી વિના તેનું પુનઃપ્રકાશન પ્રતિબંધિત છે."
              : "All literary articles, editorials, photographs, broadsheets, and graphics published on this portal are the intellectual property of Saurashtra Trust."}
          </p>
          <h3 className="font-bold text-base text-brand-dark">
            {isGu ? "૨. અધિકારક્ષેત્ર" : "2. Jurisdiction"}
          </h3>
          <p>
            {isGu
              ? "આ વેબસાઇટ સંબંધિત તમામ કાનૂની વિવાદો મુંબઈ અધિકારક્ષેત્રને આધીન રહેશે."
              : "Any legal disputes arising from use of this website are subject exclusively to the courts of Mumbai jurisdiction."}
          </p>
        </div>
      </div>
    </div>
  );
}
