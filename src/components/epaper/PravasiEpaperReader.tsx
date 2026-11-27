"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Calendar,
  Layers,
  BookOpen,
  ExternalLink,
} from "lucide-react";
import { EPaperEdition, getLocalizedText } from "@/lib/data/types";
import { SupportedLocale } from "@/lib/i18n/config";
import { SubscriptionTariffBanner } from "@/components/shared/SubscriptionTariffBanner";

interface PravasiEpaperReaderProps {
  editions: EPaperEdition[];
  locale: SupportedLocale;
}

export function PravasiEpaperReader({
  editions,
  locale,
}: PravasiEpaperReaderProps) {
  const [selectedEditionIndex, setSelectedEditionIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);

  const currentEdition = editions[selectedEditionIndex] || editions[0] || null;
  const totalPages = currentEdition?.pageCount || 12;
  const isGu = locale === "gu";

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(180, prev + 20));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(80, prev - 20));
  };

  const handleResetZoom = () => {
    setZoomLevel(100);
  };

  const currentPageInfo = currentEdition?.pages?.[currentPage - 1];
  const pageLabel = currentPageInfo?.label
    ? getLocalizedText(currentPageInfo.label, locale)
    : `${isGu ? "પાનું" : "Page"} ${currentPage}`;

  return (
    <div className="space-y-4">
      {/* Prominent Sunday Dual Editions Switcher Bar */}
      {editions.length > 1 && (
        <div className="bg-white border border-gray-200 rounded-sm p-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 px-2">
            <Layers className="w-4 h-4 text-brand-primary" />
            <span>{isGu ? "રવિવારીય સંસ્કરણ પસંદ કરો:" : "Select Sunday Edition:"}</span>
          </div>

          <div className="flex items-center gap-2">
            {editions.map((ed, idx) => {
              const isActive = selectedEditionIndex === idx;
              const title = getLocalizedText(ed.editionName, locale);
              return (
                <button
                  key={ed.id}
                  onClick={() => {
                    setSelectedEditionIndex(idx);
                    setCurrentPage(1);
                  }}
                  className={`flex-1 sm:flex-initial text-xs font-bold px-3.5 py-1.5 rounded-xs transition-all flex items-center justify-center gap-1.5 ${
                    isActive
                      ? "bg-brand-primary text-white shadow-xs"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                  }`}
                >
                  <span>{title}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive ? "bg-white/20 text-white" : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {ed.pageCount} {isGu ? "પાનાં" : "pages"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Reader Frame */}
      <div className="bg-white border border-gray-200 shadow-md">
        {/* Top Toolbar */}
        <div className="bg-brand-dark text-white p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
          {/* Edition & Date info */}
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-brand-primary" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm sm:text-base">
                  {currentEdition ? getLocalizedText(currentEdition.editionName, locale) : "જન્મભૂમિ પ્રવાસી"}
                </span>
                <span className="bg-brand-primary text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                  {isGu ? "રવિવારીય અખબાર" : "Sunday Broadsheet"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <Calendar className="w-3.5 h-3.5" />
                <span>{currentEdition?.editionDate || "15 નવેમ્બર 2026"}</span>
                <span>•</span>
                <span className="text-amber-400 font-medium">
                  {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ (સ્થાપના 1939)" : "Saurashtra Trust (Estd. 1939)"}
                </span>
              </div>
            </div>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1 bg-gray-800/80 rounded p-1 border border-gray-700">
            <button
              onClick={handleZoomOut}
              aria-label="Zoom Out"
              className="p-1 hover:bg-gray-700 rounded text-gray-200 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs px-2 font-mono text-gray-200">{zoomLevel}%</span>
            <button
              onClick={handleZoomIn}
              aria-label="Zoom In"
              className="p-1 hover:bg-gray-700 rounded text-gray-200 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleResetZoom}
              aria-label="Reset Zoom"
              className="p-1 hover:bg-gray-700 rounded text-gray-200 transition-colors border-l border-gray-700 ml-1 pl-1.5"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Page Navigation Secondary Bar */}
        <div className="bg-gray-100 border-b border-gray-200 px-4 py-2.5 flex items-center justify-between text-xs text-gray-700">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage <= 1}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{isGu ? "અગાઉનું પાનું" : "Previous"}</span>
            </button>

            <span className="font-semibold text-gray-800">
              {isGu ? `પાનું ${currentPage} / ${totalPages}` : `Page ${currentPage} of ${totalPages}`}
            </span>

            <button
              onClick={handleNextPage}
              disabled={currentPage >= totalPages}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <span>{isGu ? "આગળનું પાનું" : "Next"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-xs font-serif font-bold text-brand-dark bg-white px-3 py-1 border border-gray-200 rounded shadow-2xs">
            {pageLabel}
          </div>
        </div>

        {/* Broadsheet Canvas Area */}
        <div className="bg-[#FAF8F3] p-4 sm:p-8 flex items-center justify-center min-h-[560px] overflow-auto">
          <div
            style={{ width: `${zoomLevel}%`, maxWidth: "980px" }}
            className="transition-all duration-200 origin-top bg-white border border-gray-300 shadow-lg p-6 sm:p-8 space-y-6 font-serif"
          >
            {/* Broadsheet Header Stamp */}
            <div className="border-b-4 border-double border-brand-dark pb-3 text-center space-y-1">
              <div className="flex items-center justify-between text-[11px] font-sans text-gray-500 uppercase tracking-widest border-b border-gray-200 pb-1">
                <span>{isGu ? "રજિસ્ટર્ડ નં. ૧૯૩૯" : "REG. NO. 1939"}</span>
                <span>{currentEdition?.editionDate || "15 નવેમ્બર 2026"}</span>
                <span>{isGu ? "કિંમત: ₹ ૫.૦૦" : "PRICE: RS 5.00"}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-brand-dark tracking-tight pt-1">
                {currentEdition ? getLocalizedText(currentEdition.editionName, locale) : "જન્મભૂમિ પ્રવાસી"}
              </h2>
              <p className="text-xs text-gray-600 font-sans">
                {pageLabel} • {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન, ફોર્ટ, મુંબઈ" : "Saurashtra Trust Publication, Fort, Mumbai"}
              </p>
            </div>

            {/* Broadsheet Sample News Columns */}
            <div className="grid grid-cols-12 gap-4 text-xs text-gray-800 leading-relaxed">
              {currentPage === 1 ? (
                <>
                  <div className="col-span-12 sm:col-span-8 space-y-3 border-r-0 sm:border-r border-gray-200 sm:pr-4">
                    <span className="text-[10px] font-sans font-bold bg-[#B83232] text-white px-1.5 py-0.5 rounded-2xs">
                      {isGu ? "મુખ્ય અહેવાલ" : "LEAD STORY"}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-brand-dark leading-snug">
                      {isGu
                        ? "ગુજરાતી સાહિત્ય અને સંસ્કૃતિનો વૈશ્વિક વિસ્તાર: વિશ્વભરના પ્રવાસી ગુજરાતીઓને જોડતી અખંડ સંસ્કાર યાત્રા"
                        : "Global Expansion of Gujarati Literature: Connecting the Diaspora Across UK, USA, Africa, and Mumbai"}
                    </h3>
                    <div className="aspect-16/9 bg-gray-200 relative overflow-hidden">
                      <Image
                        src="/assets/images/epaper-placeholder.jpg"
                        alt="Pravasi Lead Feature"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p>
                      {isGu
                        ? "મુંબઈ / લંડન: વિશ્વભરના વિવિધ દેશોમાં વસતા ગુજરાતી પરિવારો આજે પોતાની સાહિત્યિક અને સાંસ્કૃતિક ધરોહરને નવી પેઢી સુધી પહોંચાડવા માટે એક અભૂતપૂર્વ ચળવળ ચલાવી રહ્યા છે. જન્મભૂમિ પ્રવાસી ૮૭ વર્ષથી આ સાંસ્કૃતિક સેતુનું મુખ્ય કેન્દ્ર રહ્યું છે."
                        : "MUMBAI / LONDON: As Gujarati diaspora communities complete over a century of enterprise across continents, their literary and cultural roots are experiencing a profound digital renaissance."}
                    </p>
                  </div>

                  <div className="col-span-12 sm:col-span-4 space-y-4">
                    <div className="border-b border-gray-200 pb-3">
                      <span className="text-[10px] font-sans font-bold text-brand-primary uppercase">
                        {isGu ? "સંક્ષિપ્ત પ્રવાહ" : "BRIEFS"}
                      </span>
                      <h4 className="font-bold text-sm text-brand-dark mt-1">
                        {isGu
                          ? "સંસદનું શિયાળુ સત્ર: નીતિગત નિર્ણયો અને સહકારી સંસ્થાઓનું ભવિષ્ય"
                          : "Parliament Winter Session: Legislative Roadmap & Statecraft"}
                      </h4>
                      <p className="text-[11px] text-gray-600 mt-1">
                        {isGu
                          ? "કેન્દ્ર અને રાજ્યો વચ્ચે સંઘીય સહકાર અને ખેડૂતોના હિતો પર વિશેષ ચર્ચા."
                          : "Key constitutional matters and socio-economic updates reviewed."}
                      </p>
                    </div>

                    <div className="bg-amber-50 p-3 border border-amber-200 rounded-2xs">
                      <span className="text-[10px] font-bold text-amber-800 block">
                        {isGu ? "આજના અંકમાં:" : "Inside Today's Edition:"}
                      </span>
                      <ul className="text-[11px] space-y-1 text-gray-700 mt-1 list-disc list-inside">
                        <li>{isGu ? "પાનું ૪: મધુવન - રાજકીય પ્રવાહો (કુંદન વ્યાસ)" : "Page 4: Madhuvan (Kundan Vyas)"}</li>
                        <li>{isGu ? "પાનું ૬: વિશ્વ પ્રવાસી અને ડાયસ્પોરા" : "Page 6: Global Pravasi Diaspora"}</li>
                        <li>{isGu ? "પાનું ૧૧: શ્રદ્ધાંજલિ અને બેસણું" : "Page 11: Memorial & Besanu"}</li>
                        <li>{isGu ? "રવિવારીય પૂર્તિ: સાહિત્ય દર્શન અને કાવ્ય ગોષ્ઠિ" : "Sunday Purti: Literature & Poetry"}</li>
                      </ul>
                    </div>
                  </div>
                </>
              ) : currentPage === 4 ? (
                /* Page 4 - Madhuvan & Editorial Showcase */
                <div className="col-span-12 space-y-4">
                  <div className="bg-amber-50/80 border-2 border-brand-primary/30 p-4 rounded-sm">
                    <span className="text-[10px] uppercase font-bold bg-[#B83232] text-white px-2 py-0.5 rounded-2xs">
                      {isGu ? "વિશેષ રવિવારીય કટાર" : "FLAGSHIP SUNDAY COLUMN"}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-brand-dark mt-1">
                      {isGu ? "મધુવન — રાજકીય પ્રવાહો : કુંદન વ્યાસ" : "Madhuvan — Political Currents : Kundan Vyas"}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-700 mt-2 leading-relaxed font-serif">
                      {isGu
                        ? "સંસદના શિયાળુ સત્રના એંધાણ અને ભારતીય લોકશાહીના સંઘીય માળખાનું બદલાતું સંતુલન. લોકશાહી માત્ર ચૂંટણી જીતવા પૂરતી સીમિત નથી, પરંતુ સંસદીય પરંપરાઓ અને વિપક્ષી અવાજોના આદરમાં તેની ખરી સાર્થકતા છે."
                        : "Parliamentary Winter Session and the Evolving Equilibrium of Indian Democratic Federalism by Senior Editor Kundan Vyas."}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 border border-gray-200">
                    <h4 className="font-bold text-sm text-brand-dark">
                      {isGu ? "જન્મભૂમિ પ્રવાસી સાપ્તાહિક અગ્રલેખ" : "Janmabhoomi Pravasi Sunday Editorial"}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1">
                      {isGu
                        ? "રવિવારીય શાંતિમાં સમાજનું આત્મનિરીક્ષણ અને મૂલ્યનિષ્ઠ સાંસ્કૃતિક જાગૃતિ. સૌરાષ્ટ્ર ટ્રસ્ટના સ્થાપક આદર્શો મુજબ પત્રકારિતા એ સમાજની નૈતિક ચેતનાને જાગૃત રાખવાનો પવિત્ર સંકલ્પ છે."
                        : "Sunday Editorial: Society's Need for Introspection, Cultural Grounding, and Mutual Respect."}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="col-span-12 text-center py-16">
                  <Layers className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <h4 className="font-serif font-bold text-lg text-gray-800">
                    {pageLabel}
                  </h4>
                  <p className="text-xs text-gray-600 max-w-md mx-auto mt-1">
                    {currentPageInfo?.previewDescription
                      ? getLocalizedText(currentPageInfo.previewDescription, locale)
                      : isGu
                      ? "સંપૂર્ણ હાઈ-રિઝોલ્યુશન મુદ્રિત પ્રતિકૃતિ લોડ થઈ રહી છે."
                      : "High resolution broadsheet replica page."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Page Thumbnails Bar */}
        <div className="bg-gray-100 border-t border-gray-200 p-3 overflow-x-auto">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isSelected = currentPage === pageNum;
              const pInfo = currentEdition?.pages?.[idx];
              const pShort = pInfo?.label ? getLocalizedText(pInfo.label, locale).split("—")[1] : "";
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`shrink-0 w-24 py-2 px-1 text-center border text-xs transition-colors rounded-xs ${
                    isSelected
                      ? "border-brand-primary bg-white font-bold text-brand-primary shadow-xs"
                      : "border-gray-300 bg-gray-50 text-gray-700 hover:bg-white"
                  }`}
                >
                  <div className="text-[10px] text-gray-500">
                    {isGu ? "પાનું" : "Page"} {pageNum}
                  </div>
                  {pShort && (
                    <div className="text-[9px] text-gray-600 truncate mt-0.5" title={pShort}>
                      {pShort}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modern Subscriber Tariff & Helpline Notice Banner */}
      <SubscriptionTariffBanner locale={locale} />
    </div>
  );
}
