"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ChevronDown,
  Menu,
  X,
  Newspaper,
  ExternalLink,
  Bookmark,
  User,
  LogOut,
  Megaphone,
  Smartphone,
  Compass,
  Archive,
  BookMarked,
  BookOpen,
} from "lucide-react";
import { MobileAppSmartBanner } from "@/components/shared/AppDownloadComponents";
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  TelegramIcon,
} from "@/components/shared/SocialIcons";
import { Locale } from "@/lib/i18n/config";
import { Dictionary } from "@/lib/i18n/dictionaries";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { NewsArticle, getLocalizedText } from "@/lib/data/types";
import { getAllPublications, getSisterPublications } from "@/lib/data/config/publications";
import { ReaderComfortControls } from "@/components/layout/ReaderComfortControls";
import { useSubscriberAuth } from "@/lib/context/SubscriberAuthContext";
import { QuickSearchModal } from "./QuickSearchModal";
import { SavedStoriesDrawer } from "./SavedStoriesDrawer";
import { useSavedStories } from "@/lib/context/SavedStoriesContext";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
  searchableArticles?: NewsArticle[];
}

export function Header({ lang, dict, searchableArticles = [] }: HeaderProps) {
  const pathname = usePathname();
  const { isAuthenticated, subscriber, openAuthModal, logout } = useSubscriberAuth();
  const [formattedDate, setFormattedDate] = useState<string>("");
  const [readerServicesOpen, setReaderServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const { count: savedCount } = useSavedStories();
  const readerServicesRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const allPublications = getAllPublications();
  const sisterPublications = getSisterPublications();

  // Date formatting
  useEffect(() => {
    const now = new Date();
    try {
      if (lang === "gu") {
        const guDate = new Intl.DateTimeFormat("gu-IN", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(now);
        setFormattedDate(guDate);
      } else {
        const weekday = new Intl.DateTimeFormat("en-GB", {
          weekday: "long",
        }).format(now);
        const dayMonthYear = new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(now);
        setFormattedDate(`${weekday}, ${dayMonthYear}`);
      }
    } catch {
      setFormattedDate(now.toDateString());
    }
  }, [lang]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        readerServicesRef.current &&
        !readerServicesRef.current.contains(event.target as Node)
      ) {
        setReaderServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcuts (Escape & Ctrl+K)
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (event.key === "Escape") {
        setReaderServicesOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Focus search input
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Lock scroll on mobile menu open
  useEffect(() => {
    if (mobileMenuOpen) {
      const orig = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = orig;
      };
    }
  }, [mobileMenuOpen]);

  // Locale switcher route preservation
  const getSwitchedLocaleHref = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments.length > 1 && (segments[1] === "en" || segments[1] === "gu")) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}`;
  };

  // Decluttered Primary Navigation (Fits cleanly on desktop without overflow)
  const primaryNav = [
    { label: dict.nav.home, href: `/${lang}`, exact: true },
    { label: dict.nav.latest, href: `/${lang}/latest` },
    { label: dict.nav.madhuvan || (lang === "gu" ? "મધુવન" : "Madhuvan"), href: `/${lang}/category/madhuvan` },
    { label: dict.nav.sahitya, href: `/${lang}/category/sahitya` },
    { label: dict.nav.national, href: `/${lang}/category/national` },
    { label: dict.nav.city, href: `/${lang}/category/city` },
    { label: dict.nav.business, href: `/${lang}/category/business` },
    { label: dict.nav.sports, href: `/${lang}/category/sports` },
    { label: dict.nav.entertainment, href: `/${lang}/category/entertainment` },
  ];

  // Original Pravasi categories & utility links grouped in "Reader Services" dropdown (no new categories added)
  const readerServicesNav = [
    {
      label: dict.nav.culture,
      desc: lang === "gu" ? "ધર્મ, સંસ્કૃતિ અને જીવનમૂલ્યો" : "Heritage, Culture & Reflections",
      href: `/${lang}/category/culture`,
      icon: <BookOpen className="h-4 w-4 text-[#016BB7]" />,
    },
    {
      label: dict.nav.maran,
      desc: lang === "gu" ? "મરણ નોંધ અને બેસણું શોધો" : "Search Obituaries & Besanu Notices",
      href: `/${lang}/category/maran`,
      icon: <BookMarked className="h-4 w-4 text-[#016BB7]" />,
    },
    {
      label: dict.nav.archiveEnquiry,
      desc: lang === "gu" ? "૧૯૩૯થી ઐતિહાસિક અંકોની પૂછપરછ" : "Historical Edition Requests (1939–2026)",
      href: `/${lang}/archive-enquiry`,
      icon: <Archive className="h-4 w-4 text-[#016BB7]" />,
    },
    {
      label: lang === "gu" ? "મોબાઇલ એપ ડાઉનલોડ કરો" : "Download Mobile App",
      desc: lang === "gu" ? "Android પર જન્મભૂમિ વાંચો" : "Read Janmabhoomi on Android",
      href: `/${lang}#download-app`,
      icon: <Smartphone className="h-4 w-4 text-[#016BB7]" />,
    },
  ];

  const secondaryNav = [
    { label: lang === "gu" ? "જાહેરાત આપો" : "Advertise With Us", href: `/${lang}/advertise` },
    { label: lang === "gu" ? "મોબાઇલ એપ ડાઉનલોડ કરો" : "Download Mobile App", href: `/${lang}#download-app` },
    { label: dict.nav.archiveEnquiry, href: `/${lang}/archive-enquiry` },
    { label: dict.header.aboutUs, href: `/${lang}/about` },
    { label: dict.header.contact, href: `/${lang}/contact` },
  ];

  const isActive = (href: string, exact?: boolean) => {
    if (!pathname) return false;
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const filteredSearchResults = searchQuery.trim()
    ? searchableArticles.filter((article) => {
        const q = searchQuery.toLowerCase();
        return (
          article.title.en.toLowerCase().includes(q) ||
          article.title.gu.toLowerCase().includes(q) ||
          article.summary.en.toLowerCase().includes(q) ||
          article.summary.gu.toLowerCase().includes(q)
        );
      })
    : searchableArticles.slice(0, 4);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#016BB7]/20 shadow-xs">
      {/* MOBILE SMART APP BANNER (< 768px, dismissible) */}
      <MobileAppSmartBanner lang={lang} />

      {/* ROW 1 – TOP INFORMATION BAR (Brand Blue #016BB7) */}
      <div
        style={{ backgroundColor: "#016BB7" }}
        className="bg-[#016BB7] border-b border-white/20 text-white text-xs"
      >
        <div className="container-wide h-8 flex items-center justify-between">
          {/* Left: Date */}
          <div className="flex items-center gap-2.5 font-medium truncate">
            <span className="font-semibold text-white tracking-wide">
              {formattedDate || "રવિવાર, ૧૫ નવેમ્બર ૨૦૨૬"}
            </span>
          </div>

          {/* Right: Theme Controls + Bilingual Toggle + Utility Links & Social Channels */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            {/* Theme Switcher (Light / Dark) */}
            <ReaderComfortControls lang={lang} />

            <span className="h-3 w-px bg-white/25" />

            {/* Context-Aware Bilingual Toggle (ગુજરાતી / EN) in Top Utility Bar */}
            <div
              className="inline-flex items-center gap-0.5 rounded bg-white/15 border border-white/25 p-0.5 text-[11px] font-bold"
              aria-label="Language switcher"
            >
              <Link
                href={getSwitchedLocaleHref("gu")}
                className={`font-gujarati transition-colors px-1.5 py-0.5 rounded-xs ${
                  lang === "gu"
                    ? "bg-white text-[#016BB7] shadow-2xs"
                    : "text-white/90 hover:bg-white/20"
                }`}
              >
                ગુજરાતી
              </Link>
              <Link
                href={getSwitchedLocaleHref("en")}
                className={`transition-colors px-1.5 py-0.5 rounded-xs ${
                  lang === "en"
                    ? "bg-white text-[#016BB7] shadow-2xs"
                    : "text-white/90 hover:bg-white/20"
                }`}
              >
                EN
              </Link>
            </div>

            <nav
              aria-label="Top utility links"
              className="hidden xl:flex items-center gap-3.5 font-semibold text-white/95"
            >
              <Link
                href={`/${lang}/advertise`}
                className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#004E89] hover:bg-[#DCEEFF] transition-colors shadow-xs border border-[#93C5FD]/60"
              >
                <span>{lang === "gu" ? "જાહેરાત આપો" : "Advertise"}</span>
              </Link>
              <Link
                href={`/${lang}/about`}
                className="hover:text-white transition-colors"
              >
                {dict.header.aboutUs}
              </Link>
              <Link
                href={`/${lang}/contact`}
                className="hover:text-white transition-colors"
              >
                {dict.header.contact}
              </Link>
            </nav>

            <span className="hidden lg:inline-block h-3.5 w-px bg-white/25" />

            {/* Official Social Media Channels: @janmabhoomigroup */}
            <div className="hidden lg:flex items-center gap-2.5 text-white/95">
              <a
                href="https://facebook.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                title="Janmabhoomi Group on Facebook"
                aria-label="Facebook"
                className="hover:text-white hover:scale-110 transition-all"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://x.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                title="Janmabhoomi Group on X"
                aria-label="X"
                className="hover:text-white hover:scale-110 transition-all"
              >
                <TwitterIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://instagram.com/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                title="Janmabhoomi Group on Instagram"
                aria-label="Instagram"
                className="hover:text-white hover:scale-110 transition-all"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://t.me/janmabhoomigroup"
                target="_blank"
                rel="noopener noreferrer"
                title="Janmabhoomi Group on Telegram"
                aria-label="Telegram"
                className="hover:text-white hover:scale-110 transition-all"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ROW 2 – MAIN BRANDING HEADER */}
      <div className="bg-white overflow-hidden sm:overflow-visible">
        <div className="container-wide py-2.5 sm:py-3.5 flex items-center justify-between gap-4">
          {/* Left: Janmabhoomi Pravasi Brand Logo */}
          <div className="flex items-center shrink-0">
            <Link
              href={`/${lang}`}
              className="group flex items-center select-none dark-logo-badge transition-colors"
              title="Janmabhoomi Pravasi - જન્મભૂમિ પ્રવાસી"
            >
              <BrandLogo priority className="hover:opacity-95 transition-opacity" />
            </Link>
          </div>

          {/* Right: Clean Action Cluster (Matches Janmabhoomi: Download App + E-PAPER + Subscribe + Account/Sign In) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Mobile-only Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#016BB7]/25 bg-white p-1.5 text-[#016BB7] hover:bg-[#F0F6FA] transition-all cursor-pointer"
              title={dict.header.searchButton || "Search"}
              aria-label={dict.header.searchButton || "Search"}
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Download Mobile App CTA Button (Before E-Paper) */}
            <Link
              href={`/${lang}#download-app`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border-2 border-[#016BB7] bg-[#EAF3FB] hover:bg-[#016BB7] text-[#016BB7] hover:text-white px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-2xs shrink-0"
              title={lang === "gu" ? "જન્મભૂમિ મોબાઇલ એપ ડાઉનલોડ કરો" : "Download Janmabhoomi Mobile App"}
            >
              <Smartphone className="h-3.5 w-3.5 shrink-0" />
              <span>{lang === "gu" ? "એપ ડાઉનલોડ" : "Download App"}</span>
            </Link>

            {/* E-Paper CTA Button */}
            <Link
              href={`/${lang}/epaper`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] active:bg-[#0B3558] px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-bold tracking-wide text-white transition-colors shadow-xs shrink-0"
            >
              <Newspaper className="h-3.5 w-3.5 hidden sm:inline" />
              <span>{dict.header.epaperCta}</span>
            </Link>

            {/* Subscriber Actions: Account or Subscribe / Login */}
            {isAuthenticated ? (
              <div className="hidden lg:flex items-center gap-1">
                <Link
                  href={`/${lang}/account`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7]/30 hover:border-[#016BB7] hover:bg-blue-50/50 px-2.5 py-1.5 text-xs font-semibold text-[#016BB7] transition-colors"
                  title={subscriber?.fullName || (lang === "gu" ? "મારું ખાતું" : "My Account")}
                >
                  <User className="h-3.5 w-3.5" />
                  <span>{lang === "gu" ? "મારું ખાતું" : "My Account"}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => logout()}
                  className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  title={lang === "gu" ? "સાઇન આઉટ" : "Sign Out"}
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-1.5">
                <Link
                  href={`/${lang}/subscribe`}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#016BB7]/30 hover:border-[#016BB7] hover:bg-blue-50/50 px-2.5 py-1.5 text-xs font-semibold text-[#016BB7] transition-colors"
                >
                  <span>{dict.header.subscribeCta || (lang === "gu" ? "સબ્સ્ક્રાઇબ" : "Subscribe")}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => openAuthModal("login")}
                  className="inline-flex items-center gap-1 rounded-lg text-gray-700 hover:text-[#016BB7] px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <User className="h-3.5 w-3.5" />
                  <span>{lang === "gu" ? "લૉગિન" : "Sign In"}</span>
                </button>
              </div>
            )}

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-1.5 sm:p-2 text-[#016BB7] hover:bg-[#F0F6FA] border border-[#016BB7]/25 shrink-0 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* QUICK SEARCH MODAL (Interactive Ctrl+K & Live Category Search) */}
      <QuickSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={lang}
        articles={searchableArticles}
      />

      {/* SAVED STORIES DRAWER (Offline Reading List) */}
      <SavedStoriesDrawer
        isOpen={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        lang={lang}
      />

      {/* ROW 3 – DESKTOP CATEGORY NAVIGATION (Evenly balanced across full width with Reader Services dropdown) */}
      <div className="hidden lg:block bg-white border-t border-b border-[#016BB7]/20 shadow-2xs">
        <div className="container-wide">
          <nav
            aria-label="Main category navigation"
            className="flex items-center justify-between w-full h-10 text-[13px] xl:text-[14px] font-semibold tracking-normal"
          >
            {primaryNav.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={active ? { color: "#016BB7" } : undefined}
                  className={`relative h-full flex items-center justify-center px-1.5 xl:px-2 transition-colors duration-150 whitespace-nowrap group ${
                    active
                      ? "text-[#016BB7] font-bold"
                      : "text-[#1F2937] hover:text-[#016BB7]"
                  }`}
                >
                  <span className="group-hover:translate-y-[-0.5px] transition-transform">{item.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-1 right-1 h-0.5 bg-[#016BB7] rounded-full" />
                  )}
                </Link>
              );
            })}

            {/* Prominent Blue Advertise With Us Pill */}
            <Link
              href={`/${lang}/advertise`}
              className="inline-flex items-center justify-center rounded-full bg-[#016BB7] hover:bg-[#004E89] text-white px-3.5 py-1 text-xs font-extrabold tracking-wide whitespace-nowrap transition-all shadow-xs shrink-0"
            >
              <span>{lang === "gu" ? "જાહેરાત આપો" : "Advertise With Us"}</span>
            </Link>

            {/* Reader Services Dropdown (Matches Janmabhoomi) */}
            <div className="relative h-full shrink-0" ref={readerServicesRef}>
              <button
                type="button"
                onClick={() => setReaderServicesOpen(!readerServicesOpen)}
                className={`relative group h-full flex items-center justify-center gap-1 px-2 transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  readerServicesOpen
                    ? "text-[#016BB7] font-bold"
                    : "text-[#1F2937] hover:text-[#016BB7]"
                }`}
                aria-expanded={readerServicesOpen}
                aria-haspopup="menu"
              >
                <span>{lang === "gu" ? "વાચક સેવાઓ" : "Reader Services"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    readerServicesOpen ? "rotate-180 text-[#016BB7]" : "text-[#1F2937] group-hover:text-[#016BB7]"
                  }`}
                />
                {readerServicesOpen && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#016BB7]" />
                )}
              </button>

              {readerServicesOpen && (
                <div className="absolute right-0 top-full mt-1 w-72 rounded-xl border border-[#016BB7]/25 bg-white py-2 shadow-2xl z-50 text-left overflow-hidden">
                  <div className="px-3.5 py-1.5 border-b border-[#016BB7]/10 mb-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#016BB7]">
                      {lang === "gu" ? "વાચક અને સમુદાય સેવાઓ" : "Reader & Community Services"}
                    </p>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {readerServicesNav.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setReaderServicesOpen(false)}
                        className="flex items-start gap-3 px-3.5 py-2.5 hover:bg-[#F0F6FA] group transition-colors"
                      >
                        <span className="mt-0.5 shrink-0 rounded-md bg-blue-50 p-1.5 group-hover:bg-white transition-colors">
                          {service.icon}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#1F2937] group-hover:text-[#016BB7]">
                            {service.label}
                          </p>
                          <p className="text-[11px] text-[#1F2937]/70 line-clamp-1">
                            {service.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setReaderServicesOpen(false);
                        setSavedDrawerOpen(true);
                      }}
                      className="w-full flex items-start gap-3 px-3.5 py-2.5 hover:bg-[#F0F6FA] group transition-colors text-left cursor-pointer"
                    >
                      <span className="mt-0.5 shrink-0 rounded-md bg-blue-50 p-1.5 group-hover:bg-white transition-colors">
                        <Bookmark className="h-4 w-4 text-[#016BB7]" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold text-[#1F2937] group-hover:text-[#016BB7]">
                            {lang === "gu" ? "મારી વાંચન યાદી" : "Saved Reading List"}
                          </p>
                          {savedCount > 0 && (
                            <span className="rounded-full bg-[#016BB7] text-white px-1.5 py-0.5 text-[10px] font-bold">
                              {savedCount}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#1F2937]/70 line-clamp-1">
                          {lang === "gu" ? "સાચવેલા લેખો ગમે ત્યારે વાંચો" : "Read your bookmarked stories anytime"}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Search Trigger at Far Right (Matches Janmabhoomi) */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(true);
                setReaderServicesOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold text-[#016BB7] hover:bg-[#F0F6FA] transition-colors cursor-pointer shrink-0"
              aria-label={dict.header.searchButton}
            >
              <Search className="h-3.5 w-3.5" />
              <span>{dict.header.searchButton}</span>
            </button>
          </nav>
        </div>
      </div>

      {/* MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 flex">
          <div className="w-4/5 max-w-sm bg-white h-full overflow-y-auto p-5 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-600 hover:text-[#016BB7] rounded-md hover:bg-slate-100"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* User Authentication in Mobile Menu */}
              <div className="py-2.5 border-b border-slate-100 mb-2">
                {isAuthenticated ? (
                  <div className="flex items-center justify-between px-3 py-2 bg-blue-50/60 rounded-lg">
                    <Link
                      href={`/${lang}/account`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 text-xs font-bold text-[#016BB7]"
                    >
                      <User className="h-4 w-4" />
                      <span>{subscriber?.fullName || (lang === "gu" ? "મારું ખાતું" : "My Account")}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="text-xs text-red-600 font-semibold hover:underline"
                    >
                      {lang === "gu" ? "સાઇન આઉટ" : "Sign Out"}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal("login");
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#016BB7] text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <User className="h-4 w-4" />
                    <span>{lang === "gu" ? "વાચક લૉગિન / પ્રવેશ" : "Subscriber Sign In"}</span>
                  </button>
                )}
              </div>

              {/* Mobile Navigation Links */}
              <ul className="space-y-1">
                {primaryNav.map((item) => {
                  const active = isActive(item.href, item.exact);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-3 py-2 rounded-md text-sm font-bold ${
                          active
                            ? "bg-[#016BB7] text-white"
                            : "text-[#1F2937] hover:bg-[#F0F6FA] hover:text-[#016BB7]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                {secondaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-md text-sm font-semibold text-[#1F2937]/80 hover:bg-[#F0F6FA] hover:text-[#016BB7]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Mobile All Publications Section */}
              <div className="mt-4 pt-3 border-t border-slate-200">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#016BB7] mb-2">
                  {lang === "gu" ? "સૌરાષ્ટ્ર ટ્રસ્ટના તમામ પ્રકાશનો" : "All 8 Publications"}
                </p>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {allPublications.map((pub) => {
                    const isCurrent = pub.id === "pub-pravasi";
                    const isExternal = pub.websiteUrl.startsWith("http");
                    return (
                      <a
                        key={pub.id}
                        href={isCurrent ? `/${lang}` : pub.websiteUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-1.5 rounded text-xs transition-colors ${
                          isCurrent
                            ? "bg-blue-50 text-[#016BB7] font-bold"
                            : "text-gray-700 hover:bg-slate-50 hover:text-[#016BB7]"
                        }`}
                      >
                        <span className="truncate">{getLocalizedText(pub.name, lang)}</span>
                        {isExternal && <ExternalLink className="h-3 w-3 text-slate-400 shrink-0" />}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile Footer */}
            <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 space-y-2">
              <Link
                href={`/${lang}/subscribe`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center rounded-lg bg-[#B83232] py-2 text-white font-bold"
              >
                <span>{dict.header.subscribeCta || (lang === "gu" ? "સબ્સ્ક્રાઇબ" : "SUBSCRIBE")}</span>
              </Link>
              <Link
                href={`/${lang}/epaper`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full mb-3 flex items-center justify-center gap-1.5 rounded-lg bg-[#016BB7] py-2 text-white font-bold"
              >
                <Newspaper className="h-4 w-4" />
                <span>{dict.header.epaperCta}</span>
              </Link>
              <p className="text-center font-medium">
                {lang === "gu"
                  ? "જન્મભૂમિ પ્રવાસી • સૌરાષ્ટ્ર ટ્રસ્ટ"
                  : "Janmabhoomi Pravasi • Saurashtra Trust"}
              </p>
            </div>
          </div>
          <div
            className="flex-1"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}
    </header>
  );
}
