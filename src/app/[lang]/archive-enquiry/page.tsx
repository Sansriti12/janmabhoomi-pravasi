import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Archive, BookOpen, Clock, Building2, CheckCircle2 } from "lucide-react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  return {
    title: locale === "gu" ? "પુરાલેખ તપાસ | જન્મભૂમિ પ્રવાસી" : "Archival Research Enquiry | Janmabhoomi Pravasi",
    description: "૧૯૩૯થી પ્રગટ થયેલ જન્મભૂમિ પ્રવાસીના ઐતિહાસિક અંકો અને સાહિત્યિક પૂર્તિઓની સંશોધન તપાસ.",
  };
}

export default async function ArchiveEnquiryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-brand-primary/20 p-6 sm:p-10 shadow-xs">
        <div className="flex items-center gap-2 text-brand-primary text-xs font-bold uppercase tracking-wider mb-2">
          <Archive className="w-4 h-4" />
          <span>{isGu ? "ઐતિહાસિક સંગ્રહ ડેસ્ક • ૧૯૩૯થી આજ સુધી" : "HISTORICAL ARCHIVE DESK • 1939 TO PRESENT"}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-brand-dark">
          {isGu ? "જન્મભૂમિ પ્રવાસી પુરાલેખ તપાસ" : "Janmabhoomi Pravasi Archival Research"}
        </h1>
        <p className="mt-3 text-sm text-gray-700 leading-relaxed font-serif">
          {isGu
            ? "સૌરાષ્ટ્ર ટ્રસ્ટના સંદર્ભ ગ્રંથાલય અને પુરાલેખ વિભાગમાં ૧૯૩૯થી પ્રગટ થયેલા જન્મભૂમિ પ્રવાસીના મૂળ મુદ્રિત અંકો, સાહિત્યિક વિશેષાંકો અને દસ્તાવેજો ઉપલબ્ધ છે. સંશોધકો, વિદ્યાર્થીઓ અને પરિવારો સંશોધન અથવા કાનૂની સંદર્ભ હેતુ માટે અહીં તપાસ મોકલી શકે છે."
            : "The Saurashtra Trust Reference Archives preserve original physical and microfilmed Sunday editions of Janmabhoomi Pravasi dating back to 1939. Academic scholars, historians, and readers may request archival verification."}
        </p>
      </div>

      <div className="bg-white border border-gray-200 p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-serif font-bold text-brand-dark mb-4">
          {isGu ? "સંદર્ભ વિનંતી ફોર્મ" : "Research Enquiry Form"}
        </h2>
        <form className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                {isGu ? "સંપૂર્ણ નામ *" : "Full Name *"}
              </label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-brand-primary outline-none"
                placeholder={isGu ? "તમારું નામ" : "Your Name"}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                {isGu ? "ઈમેલ સરનામું *" : "Email Address *"}
              </label>
              <input
                type="email"
                required
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-brand-primary outline-none"
                placeholder="name@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                {isGu ? "મોબાઈલ નંબર *" : "Mobile Number *"}
              </label>
              <input
                type="tel"
                required
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-brand-primary outline-none"
                placeholder="+91"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                {isGu ? "અંદાજિત વર્ષ / તારીખ" : "Estimated Year / Date"}
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-brand-primary outline-none"
                placeholder={isGu ? "દા.ત. 1952 રવિવારીય અંક" : "e.g. 1952 Sunday Edition"}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
              {isGu ? "તપાસની વિગત (લેખ, શીર્ષક અથવા વિષય) *" : "Enquiry Details (Article, Topic, or Subject) *"}
            </label>
            <textarea
              rows={4}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-brand-primary outline-none"
              placeholder={isGu ? "તપાસ અંગે સંક્ષિપ્ત વિગત લખો..." : "Provide brief details regarding the archival topic..."}
            ></textarea>
          </div>

          <button
            type="button"
            className="bg-brand-primary hover:bg-brand-accent text-white font-bold text-xs uppercase tracking-wider px-6 py-3 transition-colors rounded shadow-xs"
          >
            {isGu ? "તપાસ વિનંતી સબમિટ કરો" : "Submit Archival Enquiry"}
          </button>
        </form>
      </div>
    </div>
  );
}
