import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { SpecialEventItem, getLocalizedText } from "@/lib/data/types";
import { Locale } from "@/lib/i18n/config";

interface LatestEventsSectionProps {
  events: SpecialEventItem[];
  lang: Locale;
}

export function LatestEventsSection({
  events,
  lang,
}: LatestEventsSectionProps) {
  if (!events || events.length === 0) return null;

  return (
    <section aria-labelledby="events-heading" className="container-wide py-6">
      <div className="flex items-center justify-between border-b-2 border-[#016BB7] pb-3 mb-6">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#016BB7]">
            {lang === "gu" ? "સૌરાષ્ટ્ર ટ્રસ્ટ આયોજન" : "SAURASHTRA TRUST FORUMS"}
          </span>
          <h2
            id="events-heading"
            className="text-xl sm:text-2xl font-black text-[#1F2937] tracking-tight"
          >
            {lang === "gu"
              ? "સાહિત્યિક પરિસંવાદ અને પ્રવાસી વિશેષ આયોજનો"
              : "Literary Conclaves & Pravasi Sunday Assemblies"}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <article
            key={event.id}
            className="rounded-xl border border-[#016BB7]/20 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-16/10 w-full bg-slate-100">
                <Image
                  src={event.imageUrl}
                  alt={getLocalizedText(event.title, lang)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute top-2.5 left-2.5 bg-[#016BB7] text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                  {getLocalizedText(event.badge, lang)}
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-[#1F2937] line-clamp-2 leading-snug">
                  {getLocalizedText(event.title, lang)}
                </h3>
                <p className="text-xs text-[#1F2937]/75 line-clamp-2 leading-relaxed">
                  {getLocalizedText(event.description, lang)}
                </p>
                <div className="pt-2 text-xs text-slate-500 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#016BB7]" />
                    <span>{getLocalizedText(event.dateLabel, lang)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#016BB7]" />
                    <span className="truncate">{getLocalizedText(event.location, lang)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0">
              <span className="text-xs font-bold text-[#016BB7] hover:underline inline-flex items-center gap-1">
                <span>{getLocalizedText(event.ctaLabel, lang)}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
