import React from "react";
import Link from "next/link";
import { AdvertisementSlot, getLocalizedText } from "@/lib/data/types";
import { Locale } from "@/lib/i18n/config";

interface AdPlacementProps {
  slot: AdvertisementSlot;
  lang: Locale;
  label?: string;
}

export function AdPlacement({
  slot,
  lang,
  label = "જાહેરાત",
}: AdPlacementProps) {
  if (!slot) return null;

  return (
    <div className="container-wide my-4 sm:my-6">
      <div className="relative rounded-xl border border-dashed border-[#016BB7]/30 bg-gradient-to-r from-[#F0F6FA] via-white to-[#F0F6FA] p-4 sm:p-5 text-center shadow-2xs">
        <span className="absolute top-2 right-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </span>
        <h4 className="text-sm sm:text-base font-extrabold text-[#0B3558]">
          {getLocalizedText(slot.sponsorHeadline, lang)}
        </h4>
        <p className="mt-1 text-xs text-[#1F2937]/75 max-w-xl mx-auto">
          {getLocalizedText(slot.sponsorSubtext, lang)}
        </p>
        <div className="mt-3">
          <Link
            href={slot.ctaHref || `/${lang}/about`}
            className="inline-block rounded-md bg-[#016BB7] hover:bg-[#015a99] px-4 py-1.5 text-xs font-bold text-white transition-colors shadow-2xs"
          >
            {getLocalizedText(slot.ctaText, lang)}
          </Link>
        </div>
      </div>
    </div>
  );
}
