"use client";

import { useEffect } from "react";
import { Locale } from "@/lib/i18n/config";

export function HtmlLangSetter({ lang }: { lang: Locale }) {
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = "ltr";
    }
  }, [lang]);

  return null;
}
