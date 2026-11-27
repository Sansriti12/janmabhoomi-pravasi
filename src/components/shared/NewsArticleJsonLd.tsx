import React from "react";
import { NewsArticle, getLocalizedText } from "@/lib/data/types";
import { Locale } from "@/lib/i18n/config";

interface NewsArticleJsonLdProps {
  article: NewsArticle;
  lang: Locale;
  url: string;
}

export function NewsArticleJsonLd({
  article,
  lang,
  url,
}: NewsArticleJsonLdProps) {
  const title = getLocalizedText(article.title, lang);
  const description = getLocalizedText(article.summary, lang);
  const authorName = getLocalizedText(article.author, lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    description: description,
    image: [article.imageUrl],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "Janmabhoomi Pravasi",
      url: process.env.NEXT_PUBLIC_SITE_URL || "https://pravasi.janmabhoominewspapers.com",
      logo: {
        "@type": "ImageObject",
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://pravasi.janmabhoominewspapers.com"}/assets/logos/janmabhoomi-pravasi-logo.svg`,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
