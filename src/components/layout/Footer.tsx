"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, MapPin, Phone, Mail } from "lucide-react";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  TelegramIcon,
} from "@/components/shared/SocialIcons";
import { Locale } from "@/lib/i18n/config";
import { Dictionary } from "@/lib/i18n/dictionaries";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { PreFooterAppStrip } from "@/components/shared/AppDownloadComponents";
import { getSisterPublications } from "@/lib/data/config/publications";
import { getLocalizedText } from "@/lib/data/types";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

export function Footer({ lang, dict }: FooterProps) {
  const isGu = lang === "gu";
  const sisterPublications = getSisterPublications();

  return (
    <div className="mt-6">
      {/* Global Pre-Footer Mobile App Download Strip */}
      <PreFooterAppStrip lang={lang} />

      <footer
        style={{ backgroundColor: "#016BB7" }}
        className="border-t-2 border-[#016BB7] bg-[#016BB7] text-white"
      >
      <div className="container-wide py-3 sm:py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 pb-3 sm:pb-3.5 border-b border-white/20">
          {/* Col 1 (4 Cols): Janmabhoomi Pravasi Brand & Heritage */}
          <div className="lg:col-span-4 space-y-2.5">
            <Link
              href={`/${lang}`}
              className="inline-block bg-white rounded-lg p-1.5 shadow-xs"
            >
              <BrandLogo compact />
            </Link>

            <p className="text-[11px] sm:text-xs text-white/90 leading-relaxed font-normal max-w-sm">
              {isGu
                ? "૧૯૩૧માં સ્થાપિત સૌરાષ્ટ્ર ટ્રસ્ટ હેઠળ ૧૯૩૯થી પ્રગટ થતું જન્મભૂમિ પ્રવાસી ૮૭ વર્ષથી ગુજરાતી સાહિત્ય, સંસ્કૃતિ, પારિવારિક સંસ્કારો અને મૂલ્યનિષ્ઠ પત્રકારિતાનું અગ્રણી સાપ્તાહિક અખબાર છે."
                : "Published continuously since 1939 under Saurashtra Trust (est. 1931), Janmabhoomi Pravasi is the premier Gujarati family newspaper championing literature, culture, and public enlightenment."}
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-1.5 pt-0.5">
              <a
                href="https://facebook.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                title="Janmabhoomi Group on Facebook"
                aria-label="Facebook"
                className="rounded-full bg-white/15 p-2 hover:bg-white text-white hover:text-[#016BB7] transition-all hover:scale-105"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                title="Janmabhoomi Group on X"
                aria-label="X"
                className="rounded-full bg-white/15 p-2 hover:bg-white text-white hover:text-[#016BB7] transition-all hover:scale-105"
              >
                <TwitterIcon className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                title="Janmabhoomi Group on Instagram"
                aria-label="Instagram"
                className="rounded-full bg-white/15 p-2 hover:bg-white text-white hover:text-[#016BB7] transition-all hover:scale-105"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://t.me/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                title="Janmabhoomi Group on Telegram"
                aria-label="Telegram"
                className="rounded-full bg-white/15 p-2 hover:bg-white text-white hover:text-[#016BB7] transition-all hover:scale-105"
              >
                <TelegramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2 (3 Cols): Quick Links */}
          <div className="lg:col-span-3 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/25 pb-0.5 inline-block">
              {dict.footer.quickLinks}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-1 text-xs text-white/90 pt-0.5">
              <li>
                <Link href={`/${lang}`} className="hover:text-white transition-colors">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/latest`} className="hover:text-white transition-colors">
                  {dict.nav.latest}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/madhuvan`} className="hover:text-white transition-colors">
                  {dict.nav.madhuvan || (isGu ? "મધુવન" : "Madhuvan")}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/sahitya`} className="hover:text-white transition-colors">
                  {dict.nav.sahitya}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/national`} className="hover:text-white transition-colors">
                  {dict.nav.national}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/city`} className="hover:text-white transition-colors">
                  {dict.nav.city}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/culture`} className="hover:text-white transition-colors">
                  {dict.nav.culture}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/business`} className="hover:text-white transition-colors">
                  {dict.nav.business}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/sports`} className="hover:text-white transition-colors">
                  {dict.nav.sports}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/entertainment`} className="hover:text-white transition-colors">
                  {dict.nav.entertainment}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/category/maran`} className="hover:text-white transition-colors">
                  {dict.nav.maran}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/subscribe`} className="hover:text-white transition-colors">
                  {dict.header.subscribeCta || (isGu ? "સબ્સ્ક્રાઇબ" : "Subscribe")}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/epaper`} className="hover:text-white transition-colors">
                  {dict.header.epaperCta}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/advertise`} className="inline-flex items-center rounded-md bg-white text-[#004E89] hover:bg-[#DCEEFF] px-2.5 py-0.5 font-extrabold transition-colors shadow-xs">
                  {isGu ? "જાહેરાત આપો" : "Advertise With Us"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 (2 Cols): Sister Publications under Saurashtra Trust */}
          <div className="lg:col-span-2 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/25 pb-0.5 inline-block">
              {dict.footer.otherPublications}
            </h3>
            <ul className="space-y-1 text-xs text-white/90 pt-0.5">
              {sisterPublications.map((pub) => (
                <li key={pub.id}>
                  <a
                    href={pub.websiteUrl}
                    target={pub.websiteUrl.startsWith("http") ? "_blank" : undefined}
                    rel={pub.websiteUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>{getLocalizedText(pub.name, lang)}</span>
                    <ExternalLink className="h-3 w-3 text-white/60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 (3 Cols): Editorial & Corporate Office */}
          <div className="lg:col-span-3 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/25 pb-0.5 inline-block">
              {dict.footer.contactInfo}
            </h3>
            <div className="space-y-1.5 text-xs text-white/90 pt-0.5">
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-white/80" />
                <span className="leading-relaxed">
                  {dict.footer.address}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-white/80" />
                <span>{dict.footer.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-white/80" />
                <a
                  href="mailto:pravasi@janmabhoominewspapers.com"
                  className="hover:underline"
                >
                  {dict.footer.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-xs text-white/80">
          <div>{dict.footer.copyright}</div>
          <div className="flex items-center gap-4">
            <Link
              href={`/${lang}/privacy-policy`}
              className="hover:text-white transition-colors"
            >
              {dict.footer.privacyPolicy}
            </Link>
            <span className="text-white/40">•</span>
            <Link
              href={`/${lang}/terms-conditions`}
              className="hover:text-white transition-colors"
            >
              {dict.footer.termsOfService}
            </Link>
          </div>
        </div>
      </div>
    </footer>
    </div>
  );
}
