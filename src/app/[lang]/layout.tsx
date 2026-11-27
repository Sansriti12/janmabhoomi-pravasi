import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { newsDataProvider } from "@/lib/data/provider";
import { HtmlLangSetter } from "@/components/shared/HtmlLangSetter";
import { SubscriberAuthProvider } from "@/lib/context/SubscriberAuthContext";
import { SubscriberAuthModal } from "@/components/auth/SubscriberAuthModal";
import { ReaderComfortProvider } from "@/lib/context/ReaderComfortContext";
import { SavedStoriesProvider } from "@/lib/context/SavedStoriesContext";
import { Header } from "@/components/layout/Header";
import { PublicationStrip } from "@/components/layout/PublicationStrip";
import { Footer } from "@/components/layout/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const validLang: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  const dict = getDictionary(validLang);

  return {
    title: {
      default: dict.meta?.siteTitle || "જન્મભૂમિ પ્રવાસી",
      template: "%s | જન્મભૂમિ પ્રવાસી",
    },
    description: dict.meta?.siteDescription,
    icons: {
      icon: [
        { url: "/assets/logos/janmabhoomi-pravasi-circle-logo.png?v=pravasi1", type: "image/png", sizes: "512x512" },
        { url: "/favicon.png?v=pravasi1", type: "image/png", sizes: "64x64" },
        { url: "/favicon.ico?v=pravasi1", sizes: "any" },
      ],
      shortcut: "/assets/logos/janmabhoomi-pravasi-circle-logo.png?v=pravasi1",
      apple: "/apple-touch-icon.png?v=pravasi1",
    },
    alternates: {
      languages: {
        en: "/en",
        gu: "/gu",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const latestArticles = await newsDataProvider.getLatestArticles(20);

  return (
    <ReaderComfortProvider>
      <SavedStoriesProvider>
        <SubscriberAuthProvider>
          <div
            lang={lang}
            dir="ltr"
            className={
              lang === "gu"
                ? "font-gujarati min-h-screen flex flex-col bg-[#FAF8F3] text-[#292725]"
                : "font-sans min-h-screen flex flex-col bg-[#FAF8F3] text-[#292725]"
            }
          >
            <HtmlLangSetter lang={lang} />

            {/* Accessible Skip Link (WCAG 2.4.1) */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-100 focus:rounded-md focus:bg-[#016BB7] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#016BB7]"
            >
              {lang === "gu" ? "મુખ્ય સામગ્રી પર જાઓ" : "Skip to main content"}
            </a>

            <Header
              lang={lang}
              dict={dict}
              searchableArticles={latestArticles}
            />

            <PublicationStrip lang={lang} />

            <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </main>

            <SubscriberAuthModal lang={lang} />

            <Footer lang={lang} dict={dict} />
          </div>
        </SubscriberAuthProvider>
      </SavedStoriesProvider>
    </ReaderComfortProvider>
  );
}
