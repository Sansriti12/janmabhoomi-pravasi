"use client";

import React, { useState } from "react";
import {
  X,
  CheckCircle2,
  Newspaper,
  BookOpen,
  Send,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { SupportedLocale } from "@/lib/i18n/config";

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: SupportedLocale;
}

export function SubscriptionModal({
  isOpen,
  onClose,
  locale,
}: SubscriptionModalProps) {
  const isGu = locale === "gu";
  const [selectedPlan, setSelectedPlan] = useState<"digital" | "print" | "combo">("digital");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    notes: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscription-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#0b3558] via-[#016BB7] to-[#01528c] text-white p-5 sm:p-6 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 bg-amber-400 text-[#0b3558] font-black text-[10px] uppercase px-2 py-0.5 rounded-xs tracking-wider">
              {isGu ? "સદસ્યતા યોજના" : "MEMBERSHIP PLANS"}
            </span>
            <span className="text-[11px] text-white/80 font-medium">
              {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ સ્થાપના ૧૯૩૧" : "Saurashtra Trust Estd. 1931"}
            </span>
          </div>

          <h2
            id="subscription-modal-title"
            className="text-xl sm:text-2xl font-black text-white tracking-tight"
          >
            {isGu
              ? "જન્મભૂમિ પ્રવાસી — સદસ્યતા અને લવાજમ"
              : "Janmabhoomi Pravasi — Subscription Plans"}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/90">
            {isGu
              ? "ડિજિટલ ઈ-પેપર, પૂર્તિ આર્કાઇવ અને પ્રિન્ટ અખબાર માટે શ્રેષ્ઠ વાર્ષિક યોજનાઓ."
              : "Choose your preferred plan for digital broadsheet e-paper, Purti supplements, and print delivery."}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Plan Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Digital Plan */}
            <button
              type="button"
              onClick={() => setSelectedPlan("digital")}
              className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                selectedPlan === "digital"
                  ? "border-[#016BB7] bg-[#F0F6FA] shadow-xs"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <BookOpen className={`h-5 w-5 ${selectedPlan === "digital" ? "text-[#016BB7]" : "text-slate-400"}`} />
                <span className="text-[10px] font-bold uppercase bg-blue-100 text-[#016BB7] px-2 py-0.5 rounded">
                  {isGu ? "લોકપ્રિય" : "Popular"}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-900">
                {isGu ? "ડિજિટલ ઈ-પેપર" : "Digital E-Paper"}
              </h3>
              <div className="mt-1">
                <span className="text-lg font-black text-[#016BB7]">₹500</span>
                <span className="text-[11px] text-slate-500">{isGu ? " / વર્ષ" : " / yr"}</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600 line-clamp-2">
                {isGu ? "દૈનિક જન્મભૂમિ + પ્રવાસી ઈ-પેપર અને મધુવન પૂર્તિ." : "Daily Janmabhoomi + Pravasi E-Paper & Madhuvan Purti."}
              </p>
            </button>

            {/* Print Delivery Plan */}
            <button
              type="button"
              onClick={() => setSelectedPlan("print")}
              className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                selectedPlan === "print"
                  ? "border-[#016BB7] bg-[#F0F6FA] shadow-xs"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <Newspaper className={`h-5 w-5 ${selectedPlan === "print" ? "text-[#016BB7]" : "text-slate-400"}`} />
                <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                  {isGu ? "ઘેરબેઠા ડિલિવરી" : "Home Delivery"}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-900">
                {isGu ? "પ્રિન્ટ આવૃત્તિ" : "Print Edition"}
              </h3>
              <div className="mt-1">
                <span className="text-lg font-black text-[#016BB7]">₹750</span>
                <span className="text-[11px] text-slate-500">{isGu ? " / વર્ષ" : " / yr"}</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600 line-clamp-2">
                {isGu ? "મુંબઈ અને ગુજરાતમાં સાપ્તાહિક પ્રિન્ટ અખબાર ડિલિવરી." : "Weekly print newspaper delivered in Mumbai & Gujarat."}
              </p>
            </button>

            {/* Combo Plan */}
            <button
              type="button"
              onClick={() => setSelectedPlan("combo")}
              className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                selectedPlan === "combo"
                  ? "border-amber-500 bg-amber-50/50 shadow-xs"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                  {isGu ? "ઓલ-ઇન-વન" : "Best Value"}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-900">
                {isGu ? "ટ્રસ્ટ ૫-પ્રકાશન કોમ્બો" : "Trust 5-Paper Combo"}
              </h3>
              <div className="mt-1">
                <span className="text-lg font-black text-amber-700">₹1,600</span>
                <span className="text-[11px] text-slate-500">{isGu ? " / વર્ષ" : " / yr"}</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600 line-clamp-2">
                {isGu ? "જન્મભૂમિ, પ્રવાસી, વ્યાપાર, કચ્છમિત્ર અને ફૂલછાબ." : "Janmabhoomi, Pravasi, Vyapar, Kutchmitra & Phulchhab."}
              </p>
            </button>
          </div>

          {/* Plan Highlights */}
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              {isGu ? "યોજનામાં શું સામેલ છે:" : "What's Included in this Plan:"}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {isGu ? "સંપૂર્ણ હાઈ-રેઝોલ્યુશન ઈ-પેપર ઝૂમ" : "High-Resolution Broadsheet Zoom"}
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {isGu ? "મધુવન પૂર્તિના તમામ વિશેષ લેખો" : "All Madhuvan Purti Special Articles"}
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {isGu ? "મોબાઈલ, ટેબ્લેટ અને કમ્પ્યુટર સપોર્ટ" : "Mobile, Tablet & Desktop Access"}
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {isGu ? "અખબાર આર્કાઇવ અને જૂના અંકો" : "Historical Editions & Supplement Archives"}
              </span>
            </div>
          </div>

          {/* Quick Enquiry Form / WhatsApp CTA */}
          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
              <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
              <h4 className="text-sm font-bold text-emerald-900">
                {isGu ? "આભાર! તમારી અરજી પ્રાપ્ત થઈ છે." : "Thank You! Enquiry Received."}
              </h4>
              <p className="text-xs text-emerald-700 mt-1">
                {isGu
                  ? "સૌરાષ્ટ્ર ટ્રસ્ટ સર્ક્યુલેશન ટીમ ટૂંક સમયમાં તમારો સંપર્ક કરશે."
                  : "Our Saurashtra Trust circulation desk will contact you shortly to activate your subscription."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder={isGu ? "તમારું પૂરું નામ *" : "Full Name *"}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#016BB7]"
                />
                <input
                  type="tel"
                  required
                  placeholder={isGu ? "મોબાઈલ નંબર *" : "Mobile Number *"}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#016BB7]"
                />
                <input
                  type="text"
                  placeholder={isGu ? "શહેર / ગામ" : "City / Town"}
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#016BB7]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#016BB7] hover:bg-[#015a99] text-white text-xs font-bold py-2.5 px-4 rounded-lg shadow-xs transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{isGu ? "સદસ્યતા પૂછપરછ મોકલો" : "Submit Subscription Request"}</span>
                </button>

                <a
                  href={`https://wa.me/918828800282?text=${encodeURIComponent(
                    `Hello Janmabhoomi Pravasi circulation desk, I would like to subscribe to the ${selectedPlan.toUpperCase()} plan.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-4 rounded-lg transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{isGu ? "WhatsApp પર સંપર્ક કરો" : "Instant WhatsApp"}</span>
                </a>
              </div>
            </form>
          )}

          {/* Footer note */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-200 pt-3">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              {isGu ? "સત્તાવાર હેલ્પલાઇન: 88288 00282" : "Official Helpline: +91 88288 00282"}
            </span>
            <span>{isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ, ફોર્ટ, મુંબઈ" : "Saurashtra Trust, Fort, Mumbai"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
