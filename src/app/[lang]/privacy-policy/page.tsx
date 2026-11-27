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
    title: locale === "gu" ? "ગોપનીયતા નીતિ | જન્મભૂમિ પ્રવાસી" : "Privacy Policy | Janmabhoomi Pravasi",
  };
}

export default async function PrivacyPolicyPage({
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
          {isGu ? "ગોપનીયતા નીતિ (Privacy Policy)" : "Privacy Policy"}
        </h1>
        <div className="prose prose-sm text-gray-700 font-serif leading-relaxed space-y-4">
          <p>
            {isGu
              ? "સૌરાષ્ટ્ર ટ્રસ્ટ અને જન્મભૂમિ પ્રવાસી અમારા વાચકોની અંગત માહિતીની ગોપનીયતાનું સંપૂર્ણ સન્માન કરે છે. આ ગોપનીયતા નીતિ સમજાવે છે કે જ્યારે તમે જન્મભૂમિ પ્રવાસીની વેબસાઇટ અથવા ડિજિટલ સેવાઓનો ઉપયોગ કરો છો ત્યારે તમારી માહિતી કેવી રીતે એકત્રિત અને સુરક્ષિત કરવામાં આવે છે."
              : "Saurashtra Trust and Janmabhoomi Pravasi respect reader privacy. This policy outlines how information is collected, processed, and safeguarded across our digital newspaper platform."}
          </p>
          <h3 className="font-bold text-base text-brand-dark">
            {isGu ? "૧. માહિતી સંગ્રહ" : "1. Information Collection"}
          </h3>
          <p>
            {isGu
              ? "અમે માત્ર એ જ માહિતી એકત્રિત કરીએ છીએ જે સેવાઓ પૂરી પાડવા માટે જરૂરી હોય, જેમ કે ન્યૂઝલેટર સબ્સ્ક્રિપ્શન, ઈ-પેપર એક્સેસ અને પુરાલેખ સંદર્ભ વિનંતીઓ."
              : "We only collect data necessary to provide subscriptions, archival enquiry handling, and essential digital newspaper access."}
          </p>
          <h3 className="font-bold text-base text-brand-dark">
            {isGu ? "૨. માહિતી સુરક્ષા" : "2. Data Protection"}
          </h3>
          <p>
            {isGu
              ? "તમારી અંગત માહિતી કોઈપણ તૃતીય પક્ષને વ્યાપારી હેતુ માટે વેચવામાં કે ભાડે આપવામાં આવતી નથી."
              : "User information is strictly protected and never sold or rented to third-party commercial brokers."}
          </p>
        </div>
      </div>
    </div>
  );
}
