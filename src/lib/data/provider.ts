import {
  NewsArticle,
  EditorialArticle,
  SpecialEventItem,
  PanchangData,
  SisterPublication,
  AdvertisementSlot,
  CategorySlug,
  BilingualText,
  EPaperEdition,
  ArticleFilterParams,
  PaginatedResult,
} from "./types";
import {
  MOCK_ARTICLES,
  MOCK_EDITORIALS,
  MOCK_SPECIAL_EVENTS,
  MOCK_PANCHANG,
  MOCK_PANCHANG_CITIES,
  MOCK_AD_SLOTS,
  MOCK_EPAPER_EDITIONS,
  CATEGORY_METADATA,
} from "./mock/dataset";
import {
  HomepageLayoutConfig,
  DEFAULT_HOMEPAGE_CONFIG,
} from "./config/homepage";
import {
  getSisterPublications as getSisterPubsFromConfig,
  ACTIVE_PUBLICATION_ID,
} from "./config/publications";

export interface INewsDataProvider {
  getBreakingNews(publicationId?: string): Promise<NewsArticle[]>;
  getHomepageHeroData(publicationId?: string): Promise<{
    leadStory: NewsArticle;
    subLeadStories: NewsArticle[];
    headlineBriefs: NewsArticle[];
  }>;
  getArticlesByCategory(
    category: CategorySlug,
    limit?: number,
    publicationId?: string
  ): Promise<NewsArticle[]>;
  getLatestArticles(limit?: number, publicationId?: string): Promise<NewsArticle[]>;
  getArticleBySlug(
    slug: string,
    publicationId?: string
  ): Promise<NewsArticle | undefined>;
  searchArticles(query: string, publicationId?: string): Promise<NewsArticle[]>;
  filterArticles(
    params: ArticleFilterParams
  ): Promise<PaginatedResult<NewsArticle>>;
  getCategoryMetadata(
    category: string
  ): Promise<{ slug: CategorySlug; title: BilingualText; description: BilingualText } | undefined>;
  getEditorials(publicationId?: string): Promise<{
    todaysEditorial: EditorialArticle;
    previousEditorials: EditorialArticle[];
  }>;
  getEditorialBySlug(slug: string): Promise<EditorialArticle | undefined>;
  getSpecialCoverageAndEvents(publicationId?: string): Promise<{
    featuredCoverage: SpecialEventItem;
    events: SpecialEventItem[];
  }>;
  getDailyPanchang(): Promise<PanchangData>;
  getPanchangByCity(
    cityKey: "mumbai" | "delhi" | "ahmedabad" | "surat" | "vadodara"
  ): Promise<PanchangData>;
  getAllCityPanchang(): Promise<
    Record<"mumbai" | "delhi" | "ahmedabad" | "surat" | "vadodara", PanchangData>
  >;
  getSisterPublications(): Promise<SisterPublication[]>;
  getSundayPurtiArticles(publicationId?: string): Promise<NewsArticle[]>;
  getMadhuvanColumnArticles(limit?: number): Promise<NewsArticle[]>;
  getAdvertisementSlot(
    slotKey: string,
    publicationId?: string
  ): Promise<AdvertisementSlot>;
  getEPaperEditions(publicationId?: string): Promise<EPaperEdition[]>;
  getEPaperEditionByDate(
    dateStr: string,
    publicationId?: string
  ): Promise<EPaperEdition | undefined>;
  getHomepageConfig(): Promise<HomepageLayoutConfig>;
}

export class MockNewsDataProvider implements INewsDataProvider {
  private defaultPubId = ACTIVE_PUBLICATION_ID;

  async getBreakingNews(_publicationId?: string): Promise<NewsArticle[]> {
    const breaking = MOCK_ARTICLES.filter((a) => a.isBreaking);
    return breaking.length > 0 ? breaking : MOCK_ARTICLES.slice(0, 3);
  }

  async getHomepageHeroData(_publicationId?: string) {
    const leadStory =
      MOCK_ARTICLES.find((article) => article.isLeadStory) ?? MOCK_ARTICLES[0];
    const subLeadStories = MOCK_ARTICLES.filter(
      (article) => article.isSubLead
    );
    const headlineBriefs = MOCK_ARTICLES.filter(
      (article) => article.isHeadlineBrief
    );

    return {
      leadStory,
      subLeadStories:
        subLeadStories.length > 0 ? subLeadStories : MOCK_ARTICLES.slice(1, 3),
      headlineBriefs:
        headlineBriefs.length > 0 ? headlineBriefs : MOCK_ARTICLES.slice(3, 6),
    };
  }

  async getArticlesByCategory(
    category: CategorySlug,
    limit: number = 6,
    _publicationId?: string
  ): Promise<NewsArticle[]> {
    const filtered = MOCK_ARTICLES.filter(
      (article) =>
        article.category === category ||
        (category === "madhuvan" && (article.category === "purti" || article.category === "madhuvan")) ||
        (category === "purti" && (article.category === "purti" || article.category === "madhuvan"))
    );
    if (filtered.length > 0) {
      return filtered.slice(0, limit);
    }
    // Fallback if category has no specific items
    return MOCK_ARTICLES.slice(0, limit);
  }

  async getLatestArticles(
    limit: number = 10,
    _publicationId?: string
  ): Promise<NewsArticle[]> {
    return MOCK_ARTICLES.slice(0, limit);
  }

  async getArticleBySlug(
    slug: string,
    _publicationId?: string
  ): Promise<NewsArticle | undefined> {
    return MOCK_ARTICLES.find((article) => article.slug === slug);
  }

  async searchArticles(
    query: string,
    _publicationId?: string
  ): Promise<NewsArticle[]> {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return MOCK_ARTICLES.filter(
      (article) =>
        article.title.en.toLowerCase().includes(q) ||
        article.title.gu.includes(q) ||
        article.summary.en.toLowerCase().includes(q) ||
        article.summary.gu.includes(q)
    );
  }

  async filterArticles(
    params: ArticleFilterParams
  ): Promise<PaginatedResult<NewsArticle>> {
    let result = [...MOCK_ARTICLES];

    if (params.category) {
      result = result.filter((a) => a.category === params.category);
    }

    if (params.searchQuery) {
      const q = params.searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.en.toLowerCase().includes(q) ||
          a.title.gu.includes(q) ||
          a.summary.en.toLowerCase().includes(q) ||
          a.summary.gu.includes(q)
      );
    }

    const page = params.page || 1;
    const limit = params.limit || 9;
    const total = result.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const data = result.slice(startIndex, startIndex + limit);

    return {
      data,
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }

  async getCategoryMetadata(
    category: string
  ): Promise<
    { slug: CategorySlug; title: BilingualText; description: BilingualText } | undefined
  > {
    return CATEGORY_METADATA[category];
  }

  async getEditorials(_publicationId?: string) {
    const todays =
      MOCK_EDITORIALS.find((e) => e.isTodaysEditorial) ?? MOCK_EDITORIALS[0];
    const prev = MOCK_EDITORIALS.filter((e) => !e.isTodaysEditorial);
    return {
      todaysEditorial: todays,
      previousEditorials: prev,
    };
  }

  async getEditorialBySlug(
    slug: string
  ): Promise<EditorialArticle | undefined> {
    return MOCK_EDITORIALS.find((e) => e.slug === slug);
  }

  async getSpecialCoverageAndEvents(_publicationId?: string) {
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

  async getSisterPublications(): Promise<SisterPublication[]> {
    return getSisterPubsFromConfig();
  }

  async getSundayPurtiArticles(_publicationId?: string): Promise<NewsArticle[]> {
    const purti = MOCK_ARTICLES.filter(
      (a) =>
        a.category === "purti" ||
        a.category === "madhuvan" ||
        a.category === "rajkiya-pravaho" ||
        a.category === "sahitya" ||
        a.category === "family"
    );
    if (purti.length > 0) {
      return purti;
    }
    return MOCK_ARTICLES.filter((a) => a.category === "sahitya" || a.category === "family");
  }

  async getMadhuvanColumnArticles(limit = 4): Promise<NewsArticle[]> {
    const columns = MOCK_ARTICLES.filter(
      (a) => a.category === "rajkiya-pravaho" || a.author.gu?.includes("કુંદન વ્યાસ")
    );
    return columns.slice(0, limit);
  }

  async getAdvertisementSlot(
    slotKey: string,
    _publicationId?: string
  ): Promise<AdvertisementSlot> {
    return (
      MOCK_AD_SLOTS[slotKey] ?? MOCK_AD_SLOTS.homepagePrimaryHorizontal
    );
  }

  async getEPaperEditions(
    _publicationId?: string
  ): Promise<EPaperEdition[]> {
    return MOCK_EPAPER_EDITIONS;
  }

  async getEPaperEditionByDate(
    dateStr: string,
    _publicationId?: string
  ): Promise<EPaperEdition | undefined> {
    return (
      MOCK_EPAPER_EDITIONS.find((e) => e.editionDate === dateStr) ||
      MOCK_EPAPER_EDITIONS[0]
    );
  }

  async getHomepageConfig(): Promise<HomepageLayoutConfig> {
    return DEFAULT_HOMEPAGE_CONFIG;
  }
}

import { ApiNewsDataProvider } from "./apiProvider";

export class ResilientNewsDataProvider implements INewsDataProvider {
  private api = new ApiNewsDataProvider();
  private mock = new MockNewsDataProvider();

  private async resilient<T>(
    apiCall: () => Promise<T>,
    fallback: () => Promise<T>
  ): Promise<T> {
    try {
      const res = await apiCall();
      if (Array.isArray(res) && res.length === 0) {
        return await fallback();
      }
      if (!res) {
        return await fallback();
      }
      return res;
    } catch {
      return await fallback();
    }
  }

  async getBreakingNews(publicationId?: string): Promise<NewsArticle[]> {
    return this.resilient(
      () => this.api.getBreakingNews(publicationId),
      () => this.mock.getBreakingNews(publicationId)
    );
  }

  async getHomepageHeroData(publicationId?: string) {
    return this.resilient(
      () => this.api.getHomepageHeroData(publicationId),
      () => this.mock.getHomepageHeroData(publicationId)
    );
  }

  async getArticlesByCategory(
    category: CategorySlug,
    limit?: number,
    publicationId?: string
  ): Promise<NewsArticle[]> {
    return this.resilient(
      () => this.api.getArticlesByCategory(category, limit, publicationId),
      () => this.mock.getArticlesByCategory(category, limit, publicationId)
    );
  }

  async getLatestArticles(
    limit?: number,
    publicationId?: string
  ): Promise<NewsArticle[]> {
    return this.resilient(
      () => this.api.getLatestArticles(limit, publicationId),
      () => this.mock.getLatestArticles(limit, publicationId)
    );
  }

  async getArticleBySlug(
    slug: string,
    publicationId?: string
  ): Promise<NewsArticle | undefined> {
    return this.resilient(
      () => this.api.getArticleBySlug(slug, publicationId),
      () => this.mock.getArticleBySlug(slug, publicationId)
    );
  }

  async searchArticles(
    query: string,
    publicationId?: string
  ): Promise<NewsArticle[]> {
    return this.resilient(
      () => this.api.searchArticles(query, publicationId),
      () => this.mock.searchArticles(query, publicationId)
    );
  }

  async filterArticles(
    params: ArticleFilterParams
  ): Promise<PaginatedResult<NewsArticle>> {
    return this.resilient(
      () => this.api.filterArticles(params),
      () => this.mock.filterArticles(params)
    );
  }

  async getCategoryMetadata(category: string) {
    return this.mock.getCategoryMetadata(category);
  }

  async getEditorials(publicationId?: string) {
    return this.resilient(
      () => this.api.getEditorials(publicationId),
      () => this.mock.getEditorials(publicationId)
    );
  }

  async getEditorialBySlug(slug: string) {
    return this.resilient(
      () => this.api.getEditorialBySlug(slug),
      () => this.mock.getEditorialBySlug(slug)
    );
  }

  async getSpecialCoverageAndEvents(publicationId?: string) {
    return this.resilient(
      () => this.api.getSpecialCoverageAndEvents(publicationId),
      () => this.mock.getSpecialCoverageAndEvents(publicationId)
    );
  }

  async getDailyPanchang() {
    return this.resilient(
      () => this.api.getDailyPanchang(),
      () => this.mock.getDailyPanchang()
    );
  }

  async getPanchangByCity(cityKey: "mumbai" | "delhi" | "ahmedabad" | "surat" | "vadodara") {
    return this.resilient(
      () => this.api.getPanchangByCity(cityKey),
      () => this.mock.getPanchangByCity(cityKey)
    );
  }

  async getAllCityPanchang() {
    return this.resilient(
      () => this.api.getAllCityPanchang(),
      () => this.mock.getAllCityPanchang()
    );
  }

  async getSisterPublications() {
    return this.mock.getSisterPublications();
  }

  async getSundayPurtiArticles(publicationId?: string) {
    return this.resilient(
      () => this.api.getSundayPurtiArticles(publicationId),
      () => this.mock.getSundayPurtiArticles(publicationId)
    );
  }

  async getMadhuvanColumnArticles(limit = 4) {
    return this.mock.getMadhuvanColumnArticles(limit);
  }

  async getAdvertisementSlot(slotKey: string, publicationId?: string) {
    return this.mock.getAdvertisementSlot(slotKey, publicationId);
  }

  async getEPaperEditions(publicationId?: string) {
    return this.resilient(
      () => this.api.getEPaperEditions(publicationId || ACTIVE_PUBLICATION_ID),
      () => this.mock.getEPaperEditions(publicationId || ACTIVE_PUBLICATION_ID)
    );
  }

  async getEPaperEditionByDate(dateStr: string, publicationId?: string) {
    return this.resilient(
      () => this.api.getEPaperEditionByDate(dateStr, publicationId || ACTIVE_PUBLICATION_ID),
      () => this.mock.getEPaperEditionByDate(dateStr, publicationId || ACTIVE_PUBLICATION_ID)
    );
  }

  async getHomepageConfig() {
    return this.mock.getHomepageConfig();
  }
}

export const newsDataProvider: INewsDataProvider = new ResilientNewsDataProvider();
