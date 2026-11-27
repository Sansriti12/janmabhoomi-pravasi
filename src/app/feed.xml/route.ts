import { NextResponse } from "next/server";
import { newsDataProvider } from "@/lib/data/provider";
import { getLocalizedText } from "@/lib/data/types";

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
  const articles = await newsDataProvider.getLatestArticles(30);

  const itemsXml = articles
    .map((article) => {
      const title = escapeXml(getLocalizedText(article.title, "gu") || getLocalizedText(article.title, "en"));
      const description = escapeXml(
        getLocalizedText(article.summary, "gu") || getLocalizedText(article.summary, "en") || title
      );
      const url = `${baseUrl}/gu/article/${article.slug}`;
      const pubDate = new Date(article.publishedAt || Date.now()).toUTCString();
      const category = escapeXml(article.categoryLabel?.gu || article.category);

      return `    <item>
      <title>${title}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${description}</description>
      <category>${category}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>જન્મભૂમિ પ્રવાસી — Janmabhoomi Pravasi</title>
    <link>${baseUrl}</link>
    <description>સૌરાષ્ટ્ર ટ્રસ્ટનું પ્રતિષ્ઠિત સાપ્તાહિક અખબાર (સ્થાપના ૧૯૩૯). સાહિત્ય, મધુવન પૂર્તિ, સંસ્કૃતિ અને વિશ્વભરના ગુજરાતી સમાજના સમાચારો.</description>
    <language>gu-IN</language>
    <copyright>© 1939-2026 Janmabhoomi Pravasi, Saurashtra Trust</copyright>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rssFeed, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
