import {
  NewsArticle,
  EditorialArticle,
  SpecialEventItem,
  PanchangData,
  CategorySlug,
  EPaperEdition,
  ArticleFilterParams,
  PaginatedResult,
} from "./types";
import {
  MOCK_AD_SLOTS,
  MOCK_SPECIAL_EVENTS,
  MOCK_PANCHANG,
  MOCK_PANCHANG_CITIES,
  MOCK_ARTICLES,
  MOCK_EDITORIALS,
} from "./mock/dataset";
import { ACTIVE_PUBLICATION_ID } from "./config/publications";

function mapToNewsArticle(data: any): NewsArticle {
  const titleGu =
    data.headlineGu || data.titleGu || data.headline || data.title || data.headlineEn || data.titleEn || "";
  const titleEn =
    data.headlineEn || data.titleEn || data.headline || data.title || data.headlineGu || data.titleGu || "";
  const summaryGu =
    data.summaryGu || data.summary || data.summaryEn || "";
  const summaryEn =
    data.summaryEn || data.summary || data.summaryGu || "";

  const categorySlug =
    data.category?.slug || data.categorySlug || "purti";
  const categoryNameEn =
    data.category?.nameEn || data.categoryNameEn || data.category?.name || "Sunday Supplement";
  const categoryNameGu =
    data.category?.nameGu || data.categoryNameGu || data.category?.name || "રવિવારીય પૂર્તિ";

  const rawTeasers: string[] = Array.isArray(data.teaserParagraphs)
    ? data.teaserParagraphs.filter((p: unknown) => typeof p === "string" && p.trim().length > 0)
    : [];

  const htmlParagraphs: string[] =
    typeof data.contentHtml === "string" && data.contentHtml.trim()
      ? data.contentHtml
          .replace(/<\/p>/gi, "\n")
          .replace(/<br\s*\/?>/gi, "\n")
          .replace(/<[^>]+>/g, "")
          .split(/\n+/)
          .map((s: string) => s.trim())
          .filter(Boolean)
      : [];

  const bodyParas = rawTeasers.length > 0 ? rawTeasers : htmlParagraphs;
  const authorName =
    typeof data.author === "object" && data.author?.name ? data.author.name : undefined;

  return {
    id: data.id,
    publicationId: data.publicationId || ACTIVE_PUBLICATION_ID,
    slug: data.slug || data.slugGu || data.slugEn || data.id,
    category: categorySlug,
    categoryLabel: {
      en: categoryNameEn,
      gu: categoryNameGu,
    },
    title: { en: titleEn, gu: titleGu },
    summary: { en: summaryEn, gu: summaryGu },
    teaserParagraphs: {
      en: bodyParas.length > 0 ? bodyParas : [summaryEn || titleEn],
      gu: bodyParas.length > 0 ? bodyParas : [summaryGu || titleGu],
    },
    imageUrl:
      data.featuredImageUrl ||
      data.imageUrl ||
      "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
    imageCaption: {
      en: data.imageCaptionEn || data.imageCaption || "Pravasi Sunday Coverage",
      gu: data.imageCaptionGu || data.imageCaption || "પ્રવાસી રવિવારીય વિશેષ અહેવાલ",
    },
    author: {
      en: data.authorEn || authorName || "Janmabhoomi Pravasi Bureau",
      gu: data.authorGu || authorName || "જન્મભૂમિ પ્રવાસી સંપાદકીય ડેસ્ક",
    },
    location: { en: "Mumbai", gu: "મુંબઈ" },
    publishedAt: data.publishedAt || new Date().toISOString(),
    readTimeMinutes: data.readTimeMinutes || 4,
    isBreaking: data.isBreaking,
    isLeadStory: data.isLeadStory,
    isSubLead: data.isSubLead,
    epaperPageNumber: data.epaperPageNumber || 1,
    epaperEdition: {
      en: "Janmabhoomi Pravasi Sunday Edition",
      gu: "જન્મભૂમિ પ્રવાસી રવિવારીય આવૃત્તિ",
    },
    isDemonstrationData: false,
  };
}

export class ApiNewsDataProvider {
  private baseUrl: string;

  constructor() {
    this.baseUrl =
      process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:4000";
  }

  private async fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const res = await fetch(url, {
      cache: "no-store",
      ...options,
      headers: {
        Accept: "application/json",
        ...options.headers,
      },
    });

    if (!res.ok) {
      throw new Error(`API fetch error ${res.status}: ${res.statusText}`);
    }

    return (await res.json()) as T;
  }

  async getBreakingNews(publicationId: string = ACTIVE_PUBLICATION_ID): Promise<NewsArticle[]> {
    try {
      const payload = await this.fetchApi<{
        success: boolean;
        data?: { breakingNews?: any[] } | any[];
      }>(`/api/v1/articles/home?publication=${encodeURIComponent(publicationId)}&lang=gu`);
      const list = Array.isArray(payload.data)
        ? payload.data
        : payload.data?.breakingNews || [];
      if (payload.success && list.length > 0) {
        return list.slice(0, 5).map(mapToNewsArticle);
      }
      return [];
    } catch {
      return [];
    }
  }

  async getHomepageHeroData(publicationId: string = ACTIVE_PUBLICATION_ID) {
    const payload = await this.fetchApi<{
      success: boolean;
      data?: {
        leadStory?: any;
        subLeads?: any[];
        headlineBriefs?: any[];
      };
      leadStory?: any;
      subLeads?: any[];
      headlines?: any[];
    }>(`/api/v1/articles/home?publication=${encodeURIComponent(publicationId)}&lang=gu`);

    const lead = payload.data?.leadStory || payload.leadStory;
    const subLeads = payload.data?.subLeads || payload.subLeads || [];
    const briefs = payload.data?.headlineBriefs || payload.headlines || [];

    if (payload.success && lead) {
      const mappedLead = mapToNewsArticle(lead);
      const mappedSubLeads = subLeads.map(mapToNewsArticle);
      const mappedBriefs = briefs.map(mapToNewsArticle);

      // Keep real published articles first; if fewer than 5 exist in DB yet,
      // pad remaining slots so Top Headlines & carousel are never empty.
      const usedSlugs = new Set<string>([
        mappedLead.slug,
        ...mappedSubLeads.map((a) => a.slug),
        ...mappedBriefs.map((a) => a.slug),
      ]);
      const fallbackPool = MOCK_ARTICLES.filter((a) => !usedSlugs.has(a.slug));

      const finalSubLeads =
        mappedSubLeads.length >= 2
          ? mappedSubLeads
          : [...mappedSubLeads, ...fallbackPool.slice(0, 2 - mappedSubLeads.length)];

      const usedForBriefs = new Set<string>([
        mappedLead.slug,
        ...mappedBriefs.map((a) => a.slug),
      ]);
      const briefFallback = MOCK_ARTICLES.filter((a) => !usedForBriefs.has(a.slug));
      const finalBriefs =
        mappedBriefs.length >= 5
          ? mappedBriefs
          : [...mappedBriefs, ...briefFallback.slice(0, 5 - mappedBriefs.length)];

      return {
        leadStory: mappedLead,
        subLeadStories: finalSubLeads,
        headlineBriefs: finalBriefs,
      };
    }
    throw new Error("No hero data from API");
  }

  async getArticlesByCategory(
    category: CategorySlug,
    limit: number = 6,
    publicationId: string = ACTIVE_PUBLICATION_ID
  ): Promise<NewsArticle[]> {
    try {
      const payload = await this.fetchApi<{ success: boolean; data: any[] }>(
        `/api/v1/articles/latest?category=${encodeURIComponent(category)}&publication=${encodeURIComponent(publicationId)}&limit=${limit}`
      );
      if (payload.success && payload.data && payload.data.length > 0) {
        return payload.data.map(mapToNewsArticle);
      }
      return [];
    } catch {
      return [];
    }
  }

  async getLatestArticles(
    limit: number = 10,
    publicationId: string = ACTIVE_PUBLICATION_ID
  ): Promise<NewsArticle[]> {
    try {
      const payload = await this.fetchApi<{ success: boolean; data: any[] }>(
        `/api/v1/articles/latest?publication=${encodeURIComponent(publicationId)}&limit=${limit}`
      );
      if (payload.success && payload.data && payload.data.length > 0) {
        return payload.data.map(mapToNewsArticle);
      }
      return [];
    } catch {
      return [];
    }
  }

  async getArticleBySlug(
    slug: string,
    publicationId: string = ACTIVE_PUBLICATION_ID
  ): Promise<NewsArticle | undefined> {
    try {
      const payload = await this.fetchApi<{ success: boolean; data: any }>(
        `/api/v1/articles/${encodeURIComponent(slug)}?publication=${encodeURIComponent(publicationId)}`
      );
      if (payload.success && payload.data) {
        return mapToNewsArticle(payload.data);
      }
      return undefined;
    } catch {
      return undefined;
    }
  }

  async searchArticles(
    query: string,
    publicationId: string = ACTIVE_PUBLICATION_ID
  ): Promise<NewsArticle[]> {
    try {
      const payload = await this.fetchApi<{ success: boolean; data: any[] }>(
        `/api/v1/articles/latest?q=${encodeURIComponent(query)}&publication=${encodeURIComponent(publicationId)}`
      );
      if (payload.success && payload.data) {
        return payload.data.map(mapToNewsArticle);
      }
      return [];
    } catch {
      return [];
    }
  }

  async filterArticles(
    params: ArticleFilterParams
  ): Promise<PaginatedResult<NewsArticle>> {
    const pub = params.publicationId || ACTIVE_PUBLICATION_ID;
    const cat = params.category ? `&category=${encodeURIComponent(params.category)}` : "";
    const q = params.searchQuery ? `&q=${encodeURIComponent(params.searchQuery)}` : "";
    const page = params.page || 1;
    const limit = params.limit || 9;

    const payload = await this.fetchApi<{
      success: boolean;
      data: any[];
      pagination?: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
      total?: number;
      page?: number;
      limit?: number;
      totalPages?: number;
    }>(`/api/v1/articles/latest?publication=${encodeURIComponent(pub)}${cat}${q}&page=${page}&limit=${limit}`);

    if (payload.success && Array.isArray(payload.data) && payload.data.length > 0) {
      const total = payload.pagination?.total ?? payload.total ?? payload.data.length;
      const curPage = payload.pagination?.page ?? payload.page ?? page;
      const curLimit = payload.pagination?.limit ?? payload.limit ?? limit;
      const totalPages = payload.pagination?.totalPages ?? payload.totalPages ?? 1;
      return {
        data: payload.data.map(mapToNewsArticle),
        total,
        page: curPage,
        limit: curLimit,
        totalPages,
        hasNextPage: curPage < totalPages,
        hasPrevPage: curPage > 1,
      };
    }
    throw new Error("No filtered articles from API");
  }

  async getEditorials(publicationId: string = ACTIVE_PUBLICATION_ID) {
    return {
      todaysEditorial: MOCK_EDITORIALS[0],
      previousEditorials: MOCK_EDITORIALS.slice(1),
    };
  }

  async getEditorialBySlug(slug: string) {
    return MOCK_EDITORIALS.find((e) => e.slug === slug);
  }

  async getSpecialCoverageAndEvents(publicationId: string = ACTIVE_PUBLICATION_ID) {
    return MOCK_SPECIAL_EVENTS;
  }

  async getDailyPanchang(): Promise<PanchangData> {
    return MOCK_PANCHANG;
  }

  async getPanchangByCity(
    cityKey: "mumbai" | "delhi" | "ahmedabad" | "surat" | "vadodara"
  ): Promise<PanchangData> {
    return MOCK_PANCHANG_CITIES[cityKey] || MOCK_PANCHANG;
  }

  async getAllCityPanchang(): Promise<
    Record<"mumbai" | "delhi" | "ahmedabad" | "surat" | "vadodara", PanchangData>
  > {
    return MOCK_PANCHANG_CITIES;
  }

  async getSundayPurtiArticles(publicationId: string = ACTIVE_PUBLICATION_ID): Promise<NewsArticle[]> {
    return this.getArticlesByCategory("purti", 6, publicationId);
  }

  async getEPaperEditions(publicationId: string = ACTIVE_PUBLICATION_ID): Promise<EPaperEdition[]> {
    interface EditionsPayload {
      success: boolean;
      editions: Array<{
        id: string;
        publicationId: string;
        editionDate: string;
        editionCity: string;
        editionNameEn: string;
        editionNameGu: string;
        totalPageCount: number;
        status: string;
        coverImageUrl?: string;
      }>;
    }

    try {
      const payload = await this.fetchApi<EditionsPayload>(
        `/api/v1/epaper/editions?publication=${encodeURIComponent(publicationId)}`
      );

      if (!payload.success || !payload.editions || payload.editions.length === 0) {
        return [];
      }

      return payload.editions.map((ed) => {
        const dateStr = ed.editionDate ? ed.editionDate.split("T")[0] : new Date().toISOString().split("T")[0];
        const pageCount = ed.totalPageCount || 16;
        return {
          id: ed.id,
          publicationId: ed.publicationId,
          editionDate: dateStr,
          editionName: {
            en: ed.editionNameEn?.trim() || "Janmabhoomi Pravasi Sunday Broadsheet",
            gu: ed.editionNameGu?.trim() || "જન્મભૂમિ પ્રવાસી રવિવારીય સાપ્તાહિક આવૃત્તિ",
          },
          language: "gu" as const,
          thumbnail: ed.coverImageUrl || "/assets/images/epaper-placeholder.jpg",
          pageCount,
          pages: Array.from({ length: pageCount }, (_, i) => ({
            pageNumber: i + 1,
            label: {
              en: `Page ${i + 1} — ${i === 0 ? "Main Front Page" : i === 3 ? "Sunday Editorial" : i === 4 ? "Purti Special" : `Page ${i + 1}`}`,
              gu: `પાનું ${i + 1} — ${i === 0 ? "મુખ્ય પ્રથમ પાનું" : i === 3 ? "રવિવારીય અગ્રલેખ" : i === 4 ? "રવિવારીય પૂર્તિ" : `પૃષ્ઠ ${i + 1}`}`,
            },
            previewDescription: {
              en: `Janmabhoomi Pravasi Sunday edition page ${i + 1}`,
              gu: `જન્મભૂમિ પ્રવાસી રવિવારીય અખબાર પૃષ્ઠ ${i + 1}`,
            },
          })),
          status: ed.status === "ARCHIVED" ? "archived" : ed.status === "PROCESSING" ? "processing" : "available",
          isDemonstrationEdition: false,
        };
      });
    } catch {
      return [];
    }
  }

  async getEPaperEditionByDate(dateStr: string, publicationId: string = ACTIVE_PUBLICATION_ID) {
    const editions = await this.getEPaperEditions(publicationId);
    if (!editions.length) return undefined;
    return editions.find((e) => e.editionDate === dateStr) || editions[0];
  }
}
