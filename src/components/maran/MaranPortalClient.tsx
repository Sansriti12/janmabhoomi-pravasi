"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Calendar,
  Clock,
  RotateCcw,
  PlusCircle,
  Phone,
  Mail,
  HeartHandshake,
  CheckCircle2,
  X,
  ExternalLink,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";

export interface MaranNoticeItem {
  id: string;
  name: { en: string; gu: string };
  surname: { en: string; gu: string };
  gaam: { en: string; gu: string };
  city: { en: string; gu: string };
  locality: string;
  age: number;
  date: string;
  dateLabel: { en: string; gu: string };
  noticeType: "besanu" | "prarthana" | "shraddhanjali";
  venue: { en: string; gu: string };
  time: { en: string; gu: string };
  familyContact?: string;
  tributeSnippet?: { en: string; gu: string };
}

const DEFAULT_MARAN_NOTICES: MaranNoticeItem[] = [
  {
    id: "maran-01",
    name: { en: "Shri Kantilal Harjivan Parekh", gu: "શ્રી કાંતિલાલ હરજીવન પારેખ" },
    surname: { en: "Parekh", gu: "પારેખ" },
    gaam: { en: "Bhavnagar (Sihor)", gu: "ભાવનગર (સિહોર)" },
    city: { en: "Mumbai", gu: "મુંબઈ" },
    locality: "Ghatkopar",
    age: 82,
    date: "2026-11-25",
    dateLabel: { en: "25 Nov 2026", gu: "૨૫ નવેમ્બર ૨૦૨૬" },
    noticeType: "besanu",
    venue: {
      en: "Zaverben Popatlal Hall, Near Station, Ghatkopar (East)",
      gu: "ઝવેરબેન પોપટલાલ હોલ, સ્ટેશન પાસે, ઘાટકોપર (પૂર્વ)",
    },
    time: { en: "4:00 PM – 6:00 PM", gu: "સાંજે ૪:૦૦ થી ૬:૦૦" },
    familyContact: "+91 98201 44550",
    tributeSnippet: {
      en: "Deeply mourned by Parekh family, friends, and Sihor community members.",
      gu: "સમસ્ત પારેખ પરિવાર અને સિહોર દસા સોરઠિયા વણિક જ્ઞાતિ દ્વારા ગહન શોક.",
    },
  },
  {
    id: "maran-02",
    name: { en: "Smt. Nirmalaben Mansukhlal Shah", gu: "શ્રીમતી નિર્મળાબેન મનસુખલાલ શાહ" },
    surname: { en: "Shah", gu: "શાહ" },
    gaam: { en: "Morbi", gu: "મોરબી" },
    city: { en: "Mumbai", gu: "મુંબઈ" },
    locality: "Borivali",
    age: 78,
    date: "2026-11-25",
    dateLabel: { en: "25 Nov 2026", gu: "૨૫ નવેમ્બર ૨૦૨૬" },
    noticeType: "prarthana",
    venue: {
      en: "Saurashtra Patel Samaj Hall, Shimpoli Road, Borivali (West)",
      gu: "સૌરાષ્ટ્ર પટેલ સમાજ હોલ, શિમ્પોલી રોડ, બોરીવલી (પશ્ચિમ)",
    },
    time: { en: "5:00 PM – 6:30 PM", gu: "સાંજે ૫:૦૦ થી ૬:૩૦" },
    familyContact: "+91 98210 88200",
    tributeSnippet: {
      en: "May her pious soul attain eternal peace. Prayers by Shah family.",
      gu: "પરમકૃપાળુ પરમાત્મા તેમના પવિત્ર આત્માને ચિર શાંતિ અર્પે એવી શાહ પરિવારની પ્રાર્થના.",
    },
  },
  {
    id: "maran-03",
    name: { en: "Shri Devjibhai Karshanbhai Patel", gu: "શ્રી દેવજીભાઈ કરશનભાઈ પટેલ" },
    surname: { en: "Patel", gu: "પટેલ" },
    gaam: { en: "Rajkot (Gondal)", gu: "રાજકોટ (ગોંડલ)" },
    city: { en: "Mumbai", gu: "મુંબઈ" },
    locality: "Mulund",
    age: 86,
    date: "2026-11-24",
    dateLabel: { en: "24 Nov 2026", gu: "૨૪ નવેમ્બર ૨૦૨૬" },
    noticeType: "besanu",
    venue: {
      en: "Kalidas Natyagruh Annex Hall, P.K. Road, Mulund (West)",
      gu: "કાલિદાસ નાટ્યગૃહ એનેક્સ હોલ, પી.કે. રોડ, મુલુંડ (પશ્ચિમ)",
    },
    time: { en: "4:30 PM – 6:00 PM", gu: "સાંજે ૪:૩૦ થી ૬:૦૦" },
    familyContact: "+91 98190 22310",
    tributeSnippet: {
      en: "Remembered with love and veneration by children and grandchildren.",
      gu: "સ્નેહીજનો અને પરિજનો દ્વારા સદાય શ્રદ્ધાપૂર્વક સ્મરણ.",
    },
  },
  {
    id: "maran-04",
    name: { en: "Shri Chhotalal Velji Mehta", gu: "શ્રી છોટાલાલ વેલજી મહેતા" },
    surname: { en: "Mehta", gu: "મહેતા" },
    gaam: { en: "Bhuj (Mandvi, Kutch)", gu: "ભુજ (માંડવી, કચ્છ)" },
    city: { en: "Mumbai", gu: "મુંબઈ" },
    locality: "Matunga",
    age: 84,
    date: "2026-11-24",
    dateLabel: { en: "24 Nov 2026", gu: "૨૪ નવેમ્બર ૨૦૨૬" },
    noticeType: "shraddhanjali",
    venue: {
      en: "Kutchhi Visa Oswal Hall, Lakhamshi Napoo Road, Matunga (CR)",
      gu: "કચ્છી વીસા ઓસવાળ હોલ, લાખાંશી નપુ રોડ, માટુંગા (સેન્ટ્રલ)",
    },
    time: { en: "3:30 PM – 5:30 PM", gu: "બપોરે ૩:૩૦ થી ૫:૩૦" },
    familyContact: "+91 98205 11980",
    tributeSnippet: {
      en: "An inspiring pillar of honesty and service to Kutchhi society.",
      gu: "કચ્છી સમાજ અને સંસ્થાઓમાં આજીવન સેવા અને સાદગીના પ્રતીક.",
    },
  },
  {
    id: "maran-05",
    name: { en: "Smt. Pushpaben Rasiklal Desai", gu: "શ્રીમતી પુષ્પાબેન રસિકલાલ દેસાઈ" },
    surname: { en: "Desai", gu: "દેસાઈ" },
    gaam: { en: "Surat (Navsari)", gu: "સુરત (નવસારી)" },
    city: { en: "Mumbai", gu: "મુંબઈ" },
    locality: "Vile Parle",
    age: 75,
    date: "2026-11-23",
    dateLabel: { en: "23 Nov 2026", gu: "૨૩ નવેમ્બર ૨૦૨૬" },
    noticeType: "besanu",
    venue: {
      en: "Bhaidas Sabhagriha Lawn, Bhaktivedanta Swami Marg, Vile Parle (West)",
      gu: "ભાઈદાસ સભાગૃહ લૉન, ભક્તિવેદાંત માર્ગ, વિલેપાર્લે (પશ્ચિમ)",
    },
    time: { en: "5:00 PM – 7:00 PM", gu: "સાંજે ૫:૦૦ થી ૭:૦૦" },
    familyContact: "+91 98200 66340",
    tributeSnippet: {
      en: "Fondly remembered by Desai family and relatives across Mumbai & Gujarat.",
      gu: "મુંબઈ અને ગુજરાતભરના સ્નેહીજનો દ્વારા અશ્રુભીની શ્રદ્ધાંજલિ.",
    },
  },
  {
    id: "maran-06",
    name: { en: "Shri Harshadray Manilal Doshi", gu: "શ્રી હર્ષદરાય મણીલાલ દોશી" },
    surname: { en: "Doshi", gu: "દોશી" },
    gaam: { en: "Surendranagar (Wadhwan)", gu: "સુરેન્દ્રનગર (વઢવાણ)" },
    city: { en: "Mumbai", gu: "મુંબઈ" },
    locality: "Kandivali",
    age: 80,
    date: "2026-11-23",
    dateLabel: { en: "23 Nov 2026", gu: "૨૩ નવેમ્બર ૨૦૨૬" },
    noticeType: "prarthana",
    venue: {
      en: "Derasar Upashray Hall, Mathuradas Road, Kandivali (West)",
      gu: "દેરાસર ઉપાશ્રય હોલ, મથુરાદાસ રોડ, કાંદિવલી (પશ્ચિમ)",
    },
    time: { en: "4:00 PM – 5:30 PM", gu: "સાંજે ૪:૦૦ થી ૫:૩૦" },
    familyContact: "+91 98214 33210",
    tributeSnippet: {
      en: "Devoted Jain scholar and kind-hearted elder of the community.",
      gu: "જૈન ધર્માનુરાગી અને સમસ્ત સમાજના આદરણીય વડીલ.",
    },
  },
];

const LOCALITY_OPTIONS = [
  { value: "all", labelEn: "All Suburbs & Cities", labelGu: "તમામ વિસ્તારો અને શહેરો" },
  { value: "Ghatkopar", labelEn: "Ghatkopar", labelGu: "ઘાટકોપર" },
  { value: "Borivali", labelEn: "Borivali", labelGu: "બોરીવલી" },
  { value: "Mulund", labelEn: "Mulund", labelGu: "મુલુંડ" },
  { value: "Matunga", labelEn: "Matunga", labelGu: "માટુંગા" },
  { value: "Vile Parle", labelEn: "Vile Parle", labelGu: "વિલેપાર્લે" },
  { value: "Kandivali", labelEn: "Kandivali", labelGu: "કાંદિવલી" },
];

export function MaranPortalClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | "besanu" | "prarthana" | "shraddhanjali">("all");
  const [selectedLocality, setSelectedLocality] = useState("all");
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Form State
  const [deceasedName, setDeceasedName] = useState("");
  const [familyContact, setFamilyContact] = useState("");
  const [nativeVillage, setNativeVillage] = useState("");
  const [ceremonyDate, setCeremonyDate] = useState("");
  const [ceremonyVenue, setCeremonyVenue] = useState("");
  const [noticeTypeInput, setNoticeTypeInput] = useState("besanu");

  const filteredNotices = useMemo(() => {
    return DEFAULT_MARAN_NOTICES.filter((item) => {
      // Type filter
      if (selectedType !== "all" && item.noticeType !== selectedType) {
        return false;
      }
      // Locality filter
      if (selectedLocality !== "all" && item.locality !== selectedLocality) {
        return false;
      }
      // Search query
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const nameMatch =
        item.name.en.toLowerCase().includes(q) ||
        item.name.gu.toLowerCase().includes(q) ||
        item.surname.en.toLowerCase().includes(q) ||
        item.surname.gu.toLowerCase().includes(q);
      const gaamMatch =
        item.gaam.en.toLowerCase().includes(q) ||
        item.gaam.gu.toLowerCase().includes(q);
      const venueMatch =
        item.venue.en.toLowerCase().includes(q) ||
        item.venue.gu.toLowerCase().includes(q);

      return nameMatch || gaamMatch || venueMatch;
    });
  }, [searchQuery, selectedType, selectedLocality]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedType("all");
    setSelectedLocality("all");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setIsSubmitModalOpen(false);
      setDeceasedName("");
      setFamilyContact("");
      setNativeVillage("");
      setCeremonyVenue("");
      setCeremonyDate("");
    }, 2500);
  };

  return (
    <div className="space-y-8">
      {/* 1. SOLEMN HERITAGE MASTHEAD */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0B3558] text-white p-6 sm:p-10 shadow-md">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/5 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xs px-3.5 py-1 text-xs font-semibold text-amber-200">
              <span>ૐ શાંતિ</span>
              <span className="text-white/40">•</span>
              <span>{isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ શ્રદ્ધાંજલિ ડેસ્ક" : "Saurashtra Trust Remembrance Desk"}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-serif text-white">
              {isGu ? "મરણ નોંધ, બેસણું અને પ્રાર્થના સભા" : "Obituaries, Besanu & Prayer Meetings"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {isGu
                ? "જન્મભૂમિ પ્રવાસીનું વિશ્વસનીય પારિવારિક મંચ. મુંબઈ, ગુજરાત અને દેશ-વિદેશમાં વસતા ગુજરાતી સમાજના સદ્ગતોને શ્રદ્ધાસુમન અને બેસણાં-પ્રાર્થના સભાની સત્તાવાર માહિતી."
                : "Official Saurashtra Trust community remembrance platform. Real-time updates for family condolence meetings, prayer assemblies, and memorials across Mumbai & Gujarat."}
            </p>
          </div>

          {/* Action: Submit Notice CTA */}
          <div className="shrink-0 flex flex-col sm:flex-row items-stretch md:items-center gap-3">
            <button
              type="button"
              onClick={() => setIsSubmitModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B83232] hover:bg-[#992626] text-white px-4 py-3 text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" />
              <span>{isGu ? "બેસણું / મરણ નોંધ આપો" : "Publish a Remembrance Notice"}</span>
            </button>
            <a
              href="tel:+912222870831"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 px-3.5 py-3 text-xs sm:text-sm font-semibold transition-colors"
            >
              <Phone className="h-4 w-4 text-amber-300" />
              <span>+91 22 2287 0831</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. SEARCH & FILTER TOOLBAR */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isGu
                  ? "નામ, અટક અથવા વતન / ગામ દ્વારા શોધો (દા.ત. પારેખ, સિહોર, બોરીવલી)..."
                  : "Search by deceased name, surname, or ancestral village (e.g. Parekh, Sihor)..."
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#016BB7] focus:ring-1 focus:ring-[#016BB7]"
            />
          </div>

          {/* Type Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs sm:text-sm bg-white font-medium text-slate-700 focus:outline-hidden focus:border-[#016BB7]"
            >
              <option value="all">{isGu ? "તમામ નોંધો (All Categories)" : "All Categories"}</option>
              <option value="besanu">{isGu ? "બેસણું (Besanu)" : "Besanu / Condolence Meeting"}</option>
              <option value="prarthana">{isGu ? "પ્રાર્થના સભા (Prarthana Sabha)" : "Prarthana Sabha"}</option>
              <option value="shraddhanjali">{isGu ? "શ્રદ્ધાંજલિ (Shraddhanjali)" : "Memorial & Tribute"}</option>
            </select>
          </div>

          {/* Suburb / City Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedLocality}
              onChange={(e) => setSelectedLocality(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-xs sm:text-sm bg-white font-medium text-slate-700 focus:outline-hidden focus:border-[#016BB7]"
            >
              {LOCALITY_OPTIONS.map((loc) => (
                <option key={loc.value} value={loc.value}>
                  {isGu ? loc.labelGu : loc.labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters & Counter */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
          <div>
            {isGu ? "કુલ નોંધો ઉપલબ્ધ: " : "Notices Found: "}
            <strong className="text-slate-800 font-bold">{filteredNotices.length}</strong>
          </div>
          {(searchQuery || selectedType !== "all" || selectedLocality !== "all") && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-[#B83232] hover:underline font-semibold cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{isGu ? "ફિલ્ટર રીસેટ કરો" : "Reset Filters"}</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. OBITUARY NOTICES CARD GRID */}
      {filteredNotices.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center space-y-3">
          <HeartHandshake className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="text-base font-bold text-slate-700">
            {isGu ? "કોઈ મેળ ખાતી મરણ નોંધ મળી નથી" : "No Matching Notices Found"}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {isGu
              ? "તમારા શોધ માપદંડ બદલો અથવા તમામ વિસ્તારો પસંદ કરીને પુનઃ પ્રયાસ કરો."
              : "Try adjusting your search keywords or resetting the locality filters."}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{isGu ? "તમામ નોંધો જુઓ" : "Show All Notices"}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNotices.map((notice) => {
            const isBesanu = notice.noticeType === "besanu";
            const isPrarthana = notice.noticeType === "prarthana";
            const badgeBg = isBesanu
              ? "bg-slate-100 text-slate-700 border-slate-300"
              : isPrarthana
              ? "bg-blue-50 text-blue-700 border-blue-200"
              : "bg-amber-50 text-amber-800 border-amber-200";

            const badgeText = isBesanu
              ? isGu ? "બેસણું" : "Besanu"
              : isPrarthana
              ? isGu ? "પ્રાર્થના સભા" : "Prarthana Sabha"
              : isGu ? "શ્રદ્ધાંજલિ" : "Shraddhanjali";

            return (
              <div
                key={notice.id}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#016BB7]/40 hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-3.5">
                  {/* Top Bar: Badge & Date */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-bold border ${badgeBg}`}
                    >
                      {badgeText}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {isGu ? notice.dateLabel.gu : notice.dateLabel.en}
                    </span>
                  </div>

                  {/* Deceased Name & Age */}
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0B3558] transition-colors font-serif leading-snug">
                      {isGu ? notice.name.gu : notice.name.en}
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-slate-500 pt-0.5">
                      <span>{isGu ? `ઉંમર: ${notice.age} વર્ષ` : `Age: ${notice.age} yrs`}</span>
                      <span>•</span>
                      <span className="font-medium text-slate-700">
                        {isGu ? `વતન: ${notice.gaam.gu}` : `Native: ${notice.gaam.en}`}
                      </span>
                    </div>
                  </div>

                  {/* Tribute quote */}
                  {notice.tributeSnippet && (
                    <p className="text-xs text-slate-600 italic bg-slate-50 border-l-2 border-slate-300 pl-2.5 py-1">
                      {isGu ? notice.tributeSnippet.gu : notice.tributeSnippet.en}
                    </p>
                  )}

                  {/* Venue & Time details */}
                  <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">
                        {isGu ? notice.venue.gu : notice.venue.en}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-700">
                        {isGu ? notice.time.gu : notice.time.en}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  {notice.familyContact ? (
                    <a
                      href={`tel:${notice.familyContact.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#016BB7] font-medium"
                    >
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      <span>{notice.familyContact}</span>
                    </a>
                  ) : (
                    <span className="text-slate-400">{isGu ? "પરિવાર સંપર્ક" : "Family Contact"}</span>
                  )}

                  <span className="text-[11px] font-bold text-[#016BB7] bg-blue-50 px-2 py-0.5 rounded">
                    {notice.locality}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. EDITORIAL NOTICE ASSISTANCE BANNER */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-sm font-bold text-slate-800">
            {isGu ? "અખબાર અને ડિજિટલ મરણ નોંધ સહાયતા ડેસ્ક" : "Print Broadsheet & Digital Obituary Desk"}
          </h3>
          <p className="text-xs text-slate-600 max-w-xl">
            {isGu
              ? "જન્મભૂમિ, જન્મભૂમિ પ્રવાસી અને ફૂલછાબમાં મરણ નોંધ, સ્મરણાંજલિ અથવા બેસણાંની જાહેરાત પ્રકાશિત કરવા માટે અમારા કચેરી પ્રતિનિધિનો સીધો સંપર્ક કરો."
              : "For publishing obituaries, memorials, or condolences across Janmabhoomi, Pravasi, and Phulchhab print broadsheets and digital portals."}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={`/${lang}/advertise?slot=classified_combo`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-3.5 py-2 text-xs font-bold transition-colors"
          >
            <span>{isGu ? "ક્લાસિફાઇડ દર જુઓ" : "View Ad Rates"}</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
          <a
            href="mailto:pravasi@janmabhoominewspapers.com"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 px-3.5 py-2 text-xs font-semibold transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-slate-500" />
            <span>{isGu ? "ઇમેઇલ કરો" : "Email Desk"}</span>
          </a>
        </div>
      </div>

      {/* 5. SUBMISSION MODAL */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-serif">
                  {isGu ? "બેસણું / મરણ નોંધ સબમિશન" : "Submit Remembrance Notice"}
                </h3>
                <p className="text-xs text-slate-500">
                  {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન ડેસ્ક" : "Saurashtra Trust Editorial Desk"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(false)}
                className="rounded-full p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 animate-in zoom-in-75 duration-200" />
                <h4 className="text-base font-bold text-slate-900">
                  {isGu ? "વિગતો સફળતાપૂર્વક નોંધાઈ ગઈ છે" : "Details Received Successfully"}
                </h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">
                  {isGu
                    ? "અમારા સંપાદકીય ડેસ્ક દ્વારા ચકાસણી કરીને ટૂંક સમયમાં પ્રકાશન પ્રક્રિયા સંપન્ન કરવામાં આવશે."
                    : "Our newsroom desk will verify the information and reach out to confirm publication schedule."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isGu ? "સદ્ગતનું પૂરું નામ *" : "Full Name of Deceased *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={deceasedName}
                    onChange={(e) => setDeceasedName(e.target.value)}
                    placeholder={isGu ? "દા.ત. શ્રી રમેશભાઈ શાહ" : "e.g. Shri Rameshbhai Shah"}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#016BB7]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isGu ? "નોંધનો પ્રકાર *" : "Notice Type *"}
                    </label>
                    <select
                      value={noticeTypeInput}
                      onChange={(e) => setNoticeTypeInput(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm bg-white font-medium"
                    >
                      <option value="besanu">{isGu ? "બેસણું" : "Besanu"}</option>
                      <option value="prarthana">{isGu ? "પ્રાર્થના સભા" : "Prarthana Sabha"}</option>
                      <option value="shraddhanjali">{isGu ? "શ્રદ્ધાંજલિ" : "Shraddhanjali"}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isGu ? "મૂળ વતન / ગામ" : "Native Place / Village"}
                    </label>
                    <input
                      type="text"
                      value={nativeVillage}
                      onChange={(e) => setNativeVillage(e.target.value)}
                      placeholder={isGu ? "દા.ત. ગોંડલ, માંડવી" : "e.g. Gondal, Mandvi"}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#016BB7]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isGu ? "તારીખ *" : "Date *"}
                    </label>
                    <input
                      type="date"
                      required
                      value={ceremonyDate}
                      onChange={(e) => setCeremonyDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#016BB7]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isGu ? "પરિવાર સંપર્ક નંબર *" : "Contact Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={familyContact}
                      onChange={(e) => setFamilyContact(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#016BB7]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isGu ? "બેસણું / સભા સ્થળ અને સમય *" : "Venue & Time *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={ceremonyVenue}
                    onChange={(e) => setCeremonyVenue(e.target.value)}
                    placeholder={isGu ? "દા.ત. ઝવેરબેન હોલ, ઘાટકોપર, સાંજે ૪ થી ૬" : "e.g. Zaverben Hall, Ghatkopar, 4 to 6 PM"}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#016BB7]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    {isGu ? "રદ કરો" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#B83232] hover:bg-[#992626] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    {isGu ? "સબમિટ કરો" : "Submit Notice"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}