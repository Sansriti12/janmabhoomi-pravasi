"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Newspaper,
  BookOpen,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  CreditCard,
  Layers,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { RazorpayCheckoutModal, PlanItem } from "@/components/subscription/RazorpayCheckoutModal";

interface SubscribePortalClientProps {
  lang: Locale;
}

export function SubscribePortalClient({ lang }: SubscribePortalClientProps) {
  const isGu = lang === "gu";
  const [selectedPlan, setSelectedPlan] = useState<PlanItem | null>(null);

  const digitalPlan: PlanItem = {
    id: "plan-pravasi-digital-annual",
    nameEn: "Pravasi Digital Broadsheet — Annual",
    nameGu: "પ્રવાસી ડિજિટલ ઈ-પેપર — વાર્ષિક યોજના",
    publicationNameEn: "Janmabhoomi Pravasi",
    publicationNameGu: "જન્મભૂમિ પ્રવાસી",
    priceInr: 500,
    durationDays: 365,
  };

  const allAccessPlan: PlanItem = {
    id: "plan-trust-all-access-annual",
    nameEn: "Saurashtra Trust 5-Title Group Pass",
    nameGu: "સૌરાષ્ટ્ર ટ્રસ્ટ ૫-અખબાર ગ્રુપ પાસ",
    publicationNameEn: "All Saurashtra Trust Publications",
    publicationNameGu: "સમસ્ત સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન",
    priceInr: 1200,
    durationDays: 365,
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Card 1: Digital E-Paper Plan */}
        <div className="bg-white rounded-2xl border-2 border-[#016BB7] p-6 flex flex-col justify-between shadow-lg relative">
          <div className="absolute -top-3.5 right-6 bg-[#B83232] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
            {isGu ? "સૌથી વધુ લોકપ્રિય" : "Most Popular"}
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="p-2.5 rounded-xl bg-[#016BB7]/10 text-[#016BB7]">
                <BookOpen className="h-6 w-6" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-[#016BB7] px-2.5 py-1 rounded-md">
                {isGu ? "ડિજિટલ આવૃત્તિ" : "Digital Edition"}
              </span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 font-serif">
              {isGu ? "ડિજિટલ ઈ-પેપર પ્લાન" : "Digital E-Paper Plan"}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {isGu
                ? "મોબાઈલ, ટેબ્લેટ અને કમ્પ્યુટર પર અમર્યાદિત વાંચન."
                : "Unlimited reading on smartphone, tablet and desktop."}
            </p>

            <div className="mt-5 pb-5 border-b border-gray-100">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-[#016BB7]">₹500</span>
                <span className="text-xs font-semibold text-gray-500">
                  {isGu ? "/ ૧ વર્ષ (૩૬૫ દિવસ)" : "/ 1 Year (365 Days)"}
                </span>
              </div>
              <span className="text-[11px] text-emerald-600 font-semibold block mt-1">
                {isGu ? "માત્ર ₹1.37 પ્રતિ દિવસ" : "Just ₹1.37 per day"}
              </span>
            </div>

            <ul className="mt-5 space-y-3 text-xs text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>{isGu ? "દૈનિક જન્મભૂમિ" : "Daily Janmabhoomi"}</strong> +{" "}
                  <strong>{isGu ? "પ્રવાસી" : "Pravasi"}</strong> {isGu ? "સંપૂર્ણ ઈ-પેપર" : "full e-paper"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "મધુવન સાપ્તાહિક પૂર્તિના તમામ વિશેષ અંકો" : "All weekly Madhuvan Purti editions"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "હાઈ-રેઝોલ્યુશન ઝૂમ અને પાના કટિંગ / શેરિંગ" : "High-res zoom & article clipping/sharing"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "પાછલા ૬ મહિનાનો ડિજિટલ આર્કાઇવ" : "Past 6 months broadsheet archive"}
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-100 space-y-2">
            <button
              type="button"
              onClick={() => setSelectedPlan(digitalPlan)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#B83232] hover:bg-[#992626] text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-all shadow-md cursor-pointer"
            >
              <CreditCard className="h-4 w-4" />
              <span>{isGu ? "ઓનલાઇન સબ્સ્ક્રાઇબ કરો (₹500)" : "Instant Subscribe (₹500)"}</span>
            </button>
            <a
              href="https://wa.me/918828800282?text=Janmabhoomi%20Pravasi%20Digital%20Subscription%20Plan%20500"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-slate-800 text-xs py-1.5 font-medium transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
              <span>{isGu ? "વ્હોટ્સએપ દ્વારા સંપર્ક કરો" : "Inquire via WhatsApp"}</span>
            </a>
          </div>
        </div>

        {/* Card 2: Print Doorstep Delivery */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 flex flex-col justify-between shadow-xs hover:border-[#016BB7] hover:shadow-md transition-all">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="p-2.5 rounded-xl bg-slate-100 text-slate-700">
                <Newspaper className="h-6 w-6" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                {isGu ? "પ્રિન્ટ આવૃત્તિ" : "Print Edition"}
              </span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 font-serif">
              {isGu ? "પ્રિન્ટ હોમ ડિલિવરી" : "Print Home Delivery"}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {isGu
                ? "દર અઠવાડિયે તમારા ઘર કે કાર્યાલયે તાજું અખબાર."
                : "Fresh weekly newspaper delivered to your home or office."}
            </p>

            <div className="mt-5 pb-5 border-b border-gray-100">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-gray-900">₹750</span>
                <span className="text-xs font-semibold text-gray-500">
                  {isGu ? "/ ૧ વર્ષ" : "/ 1 Year"}
                </span>
              </div>
              <span className="text-[11px] text-gray-500 font-semibold block mt-1">
                {isGu ? "મુંબઈ અને ગુજરાત ડિલિવરી" : "Mumbai & Gujarat delivery network"}
              </span>
            </div>

            <ul className="mt-5 space-y-3 text-xs text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "પ્રવાસીનું સંપૂર્ણ પ્રિન્ટ અખબાર દર અઠવાડિયે" : "Full Pravasi broadsheet newspaper delivered weekly"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "મધુવન રંગીન પૂર્તિ પ્રિન્ટ કોપી સાથે" : "Madhuvan color supplement included"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "ડિજિટલ ઈ-પેપરની પૂરક ઍક્સેસ" : "Complimentary digital e-paper access"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "વિશ્વસનીય સ્થાનિક વેન્ડર નેટવર્ક" : "Reliable local newspaper vendor network"}
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-100 space-y-2">
            <a
              href="https://wa.me/918828800282?text=Janmabhoomi%20Pravasi%20Print%20Delivery%20Subscription%20750"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-all shadow-xs"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{isGu ? "પ્રિન્ટ બુકિંગ કરો (WhatsApp)" : "Book Print Delivery"}</span>
            </a>
            <a
              href="tel:+912222870831"
              className="w-full inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-slate-800 text-xs py-1.5 font-medium transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#016BB7]" />
              <span>{isGu ? "કચેરી ફોન: 022 2287 0831" : "Office Desk: 022 2287 0831"}</span>
            </a>
          </div>
        </div>

        {/* Card 3: Trust 5-Publication All-Access Combo */}
        <div className="bg-gradient-to-br from-amber-500/10 via-white to-amber-500/5 rounded-2xl border-2 border-amber-400 p-6 flex flex-col justify-between shadow-sm relative">
          <div className="absolute -top-3.5 right-6 bg-amber-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
            <span>{isGu ? "સર્વોત્તમ મૂલ્ય" : "Best Value"}</span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="p-2.5 rounded-xl bg-amber-100 text-amber-800">
                <Layers className="h-6 w-6" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded-md">
                {isGu ? "ઓલ-ઇન-વન પાસ" : "All-in-One Pass"}
              </span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 font-serif">
              {isGu ? "૫-અખબાર ગ્રુપ પાસ" : "5-Title Group Pass"}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {isGu
                ? "સૌરાષ્ટ્ર ટ્રસ્ટના તમામ ૫ પ્રતિષ્ઠિત પ્રકાશન એક સદસ્યતામાં."
                : "All 5 historic Saurashtra Trust titles in one subscription."}
            </p>

            <div className="mt-5 pb-5 border-b border-amber-200/60">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-amber-900">₹1,200</span>
                <span className="text-xs font-semibold text-gray-500">
                  {isGu ? "/ ૧ વર્ષ" : "/ 1 Year"}
                </span>
              </div>
              <span className="text-[11px] text-amber-700 font-semibold block mt-1">
                {isGu ? "જન્મભૂમિ • પ્રવાસી • વ્યાપાર • ફૂલછાબ • કચ્છમિત્ર" : "Janmabhoomi • Pravasi • Vyapar • Phulchhab • Kutchmitra"}
              </span>
            </div>

            <ul className="mt-5 space-y-3 text-xs text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>{isGu ? "૫ મુખ્ય અખબારો" : "All 5 Newspapers"}</strong> {isGu ? "સંપૂર્ણ ઈ-પેપર એક્સેસ" : "complete e-paper access"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "મધુવન, વ્યાપાર વિશેષાંક અને પંચાંગ સંગ્રહ" : "Madhuvan, Vyapar Financials & Panchang access"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "સમગ્ર પરિવાર માટે મલ્ટી-ડિવાઇસ લોગિન" : "Multi-device login for family"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  {isGu ? "૧ વર્ષનો સંપૂર્ણ ડિજિટલ આર્કાઇવ" : "Full 1-year historic broadsheet archive"}
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-amber-200/60 space-y-2">
            <button
              type="button"
              onClick={() => setSelectedPlan(allAccessPlan)}
              className="w-full inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-all shadow-md cursor-pointer"
            >
              <CreditCard className="h-4 w-4" />
              <span>{isGu ? "ઓલ-એક્સેસ સબ્સ્ક્રાઇબ કરો (₹1,200)" : "Get All-Access (₹1,200)"}</span>
            </button>
            <a
              href="https://wa.me/918828800282?text=Janmabhoomi%20Group%20Pass%20Subscription%201200"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-slate-800 text-xs py-1.5 font-medium transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
              <span>{isGu ? "વ્હોટ્સએપ પૂછપરછ" : "Inquire via WhatsApp"}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Razorpay Checkout Modal */}
      {selectedPlan && (
        <RazorpayCheckoutModal
          plan={selectedPlan}
          lang={lang}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </>
  );
}
