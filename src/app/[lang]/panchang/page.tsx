import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Compass, BookOpen, MapPin } from "lucide-react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { PanchangWidget } from "@/components/home/PanchangWidget";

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
        ? "પંચાંગ અને શુભ ચોઘડિયા — જન્મભૂમિ પ્રવાસી"
        : "Pravasi Panchang & Shubha Choghadiya | Janmabhoomi Pravasi",
    description:
      locale === "gu"
        ? "જન્મભૂમિ પ્રવાસી પંચાંગ: સાપ્તાહિક તિથિ, નક્ષત્ર, સૂર્યોદય, સૂર્યાસ્ત, રાહુકાળ અને દિવસ-રાત્રિના શુભ ચોઘડિયા."
        : "Authentic Gujarati Panchang, Tithi, Nakshatra, and Choghadiya timings for major cities.",
  };
}

export default async function PanchangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(locale);

  const [initialPanchang, cityPanchangMap] = await Promise.all([
    newsDataProvider.getPanchangByCity("mumbai"),
    newsDataProvider.getAllCityPanchang(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="bg-white border-2 border-brand-primary/20 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 bg-brand-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            <Compass className="h-3.5 w-3.5" />
            <span>{locale === "gu" ? "પ્રવાસી સાપ્તાહિક પંચાંગ" : "PRAVASI PANCHANG"}</span>
          </span>
          <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-brand-primary" />
            {locale === "gu" ? "મુંબઈ / અમદાવાદ પ્રમાણિત સમય" : "Mumbai / Ahmedabad Standard Time"}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-dark mb-2">
          {locale === "gu" ? "દૈનિક પંચાંગ અને શુભ ચોઘડિયા દર્શન" : "Daily Panchang & Shubha Choghadiya"}
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
          {locale === "gu"
            ? "જન્મભૂમિ પ્રવાસીનું પરંપરાગત પંચાંગ ગુજરાતી પરિવારો માટે તિથિ, વાર, નક્ષત્ર, યોગ, કરણ તેમજ દિવસ અને રાત્રિના ચોઘડિયાની સચોટ ગણતરી પ્રસ્તુત કરે છે."
            : "Janmabhoomi Pravasi presents authentic astronomical calculations, auspicious muhurats, and day/night choghadiya for Gujarati families worldwide."}
        </p>
      </div>

      {/* Main Interactive Panchang Widget */}
      <PanchangWidget
        panchang={initialPanchang}
        cityPanchangMap={cityPanchangMap}
        lang={locale}
        dict={dict}
        showChoghadiya={true}
      />

      {/* Informational Heritage Box */}
      <div className="bg-amber-50/60 border border-amber-200 p-6">
        <h3 className="font-serif font-bold text-base text-brand-dark mb-2">
          {locale === "gu" ? "શાસ્ત્રોક્ત મહત્વ અને ઉપયોગિતા" : "Significance of Choghadiya & Tithi"}
        </h3>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          {locale === "gu"
            ? "અમૃત, શુભ, લાભ અને ચલ ચોઘડિયા કોઈપણ માંગલિક કાર્ય, યાત્રા-પ્રવાસ કે નવા વ્યાપારના પ્રારંભ માટે શ્રેષ્ઠ ગણાય છે. ઉદ્વેગ, રોગ અને કાળ ચોઘડિયા સામાન્ય રીતે શુભ કાર્યો માટે ત્યાજ્ય માનવામાં આવે છે. સચોટ ગણતરી માટે સ્થાનિક સૂર્યોદય સમય ધ્યાનમાં લેવો આવશ્યક છે."
            : "Amrit, Shubh, Labh, and Chal are traditionally regarded as auspicious Choghadiya periods for initiating new endeavors, travel, and sacred ceremonies, calculated in relation to local sunrise."}
        </p>
        <div className="mt-4 pt-4 border-t border-amber-200 flex items-center justify-between">
          <span className="text-xs font-semibold text-brand-primary">
            {locale === "gu" ? "સૌરાષ્ટ્ર ટ્રસ્ટ જ્યોતિષ ગણતરી ડેસ્ક" : "Saurashtra Trust Astronomical Desk"}
          </span>
          <Link
            href={`/${locale}/epaper`}
            className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{locale === "gu" ? "ઈ-પેપર સંસ્કરણ જુઓ" : "View Print Edition"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
