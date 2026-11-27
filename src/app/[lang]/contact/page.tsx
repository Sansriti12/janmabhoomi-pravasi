import React from "react";
import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, Building } from "lucide-react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  return {
    title: locale === "gu" ? "સંપર્ક | જન્મભૂમિ પ્રવાસી" : "Contact Us | Janmabhoomi Pravasi",
    description: "સૌરાષ્ટ્ર ટ્રસ્ટ - જન્મભૂમિ ભવન, ફોર્ટ, મુંબઈ. જન્મભૂમિ પ્રવાસી સંપાદકીય અને જાહેરાત વિભાગ.",
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isGu = lang === "gu";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-white border border-brand-primary/20 p-6 sm:p-10 shadow-xs">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
          {isGu ? "મુખ્ય કાર્યાલય • સંપર્ક સૂત્ર" : "HEADQUARTERS & CONTACT"}
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-brand-dark mt-2">
          {isGu ? "જન્મભૂમિ પ્રવાસી સંપર્ક" : "Contact Janmabhoomi Pravasi"}
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {isGu
            ? "સૌરાષ્ટ્ર ટ્રસ્ટ, જન્મભૂમિ ભવન, જનમભૂમિ માર્ગ, ફોર્ટ, મુંબઈ - ૪૦૦ ૦૦૧"
            : "Saurashtra Trust, Janmabhoomi Bhavan, Janmabhoomi Marg, Fort, Mumbai - 400 001, Maharashtra, India"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Editorial Desk */}
        <div className="bg-white border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
            <Building className="w-5 h-5 text-brand-primary" />
            <h2 className="font-serif font-bold text-lg text-brand-dark">
              {isGu ? "પ્રવાસી સંપાદકીય ડેસ્ક" : "Pravasi Editorial Desk"}
            </h2>
          </div>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-brand-primary mt-1 shrink-0" />
              <span>
                {isGu
                  ? "જન્મભૂમિ ભવન, ચોથો માળ, ફોર્ટ, મુંબઈ - ૪૦૦ ૦૦૧"
                  : "Janmabhoomi Bhavan, 4th Floor, Fort, Mumbai - 400 001"}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-brand-primary shrink-0" />
              <a href="mailto:pravasi@janmabhoominewspapers.com" className="hover:text-brand-primary hover:underline">
                pravasi@janmabhoominewspapers.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-brand-primary shrink-0" />
              <span>+91 22 2287 0834 / +91 22 2287 0835</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-brand-primary shrink-0" />
              <span>{isGu ? "સોમવાર થી શનિવાર: ૧૦:૦૦ થી ૧૮:૦૦" : "Monday to Saturday: 10:00 AM - 6:00 PM"}</span>
            </div>
          </div>
        </div>

        {/* Circulation & E-Paper Support */}
        <div className="bg-white border border-gray-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
            <Building className="w-5 h-5 text-brand-primary" />
            <h2 className="font-serif font-bold text-lg text-brand-dark">
              {isGu ? "ગ્રાહક સેવા અને ઈ-પેપર સહાય" : "Subscriptions & E-Paper Helpdesk"}
            </h2>
          </div>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-brand-primary mt-1 shrink-0" />
              <span>
                {isGu
                  ? "વિતરણ વિભાગ, ગ્રાઉન્ડ ફ્લોર, જન્મભૂમિ ભવન, મુંબઈ"
                  : "Circulation Desk, Ground Floor, Janmabhoomi Bhavan, Mumbai"}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-brand-primary shrink-0" />
              <a href="mailto:epaper@janmabhoominewspapers.com" className="hover:text-brand-primary hover:underline">
                epaper@janmabhoominewspapers.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-brand-primary shrink-0" />
              <span>+91 22 2287 1756</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
