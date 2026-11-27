import { Locale } from "../i18n/config";

export type CategorySlug =
  | "purti"
  | "sahitya"
  | "family"
  | "national"
  | "city"
  | "business"
  | "sports"
  | "entertainment"
  | "editorial"
  | "culture"
  | "maran"
  | "events"
  | string;

export interface BilingualText {
  en: string;
  gu: string;
}

export type PublicationStatus = "active" | "planned" | "archived";
export type ContentStatus = "published" | "draft" | "archived";
export type PublicationType =
  | "daily_newspaper"
  | "biweekly_newspaper"
  | "weekly_newspaper"
  | "magazine"
  | "almanac";

export interface Publication {
  id: string;
  name: BilingualText;
  slug?: string;
  publicationType?: PublicationType;
  tagline: BilingualText;
  logo?: string;
  logoPlaceholderCode: string;
  websiteUrl: string;
  epaperUrl: string;
  defaultLanguage?: Locale;
  supportedLanguages?: Locale[];
  language?: BilingualText;
  frequency: BilingualText;
  establishedYear: string;
  region: BilingualText;
  status?: PublicationStatus;
  isPlaceholderAsset?: boolean;
}

export type SisterPublication = Publication;

export interface Category {
  id: string;
  publicationId?: string;
  name: BilingualText;
  slug: CategorySlug;
  description: BilingualText;
  language?: Locale;
  displayOrder?: number;
  status?: "active" | "inactive";
}

export interface NewsArticle {
  id: string;
  publicationId?: string;
  categoryId?: string;
  category: CategorySlug;
  categoryLabel: BilingualText;
  slug: string;
  title: BilingualText;
  headline?: BilingualText;
  subtitle?: BilingualText;
  summary: BilingualText;
  teaserParagraphs: {
    en: string[];
    gu: string[];
  };
  contentPreview?: BilingualText[];
  imageUrl: string;
  featuredImage?: string;
  imageCaption: BilingualText;
  author: BilingualText;
  location: BilingualText;
  publishedAt: string;
  updatedAt?: string;
  readTimeMinutes: number;
  status?: ContentStatus;
  isBreaking?: boolean;
  isFeatured?: boolean;
  isLeadStory?: boolean;
  isSubLead?: boolean;
  isHeadlineBrief?: boolean;
  displayOrder?: number;
  seoTitle?: BilingualText;
  seoDescription?: BilingualText;
  epaperPageNumber: number;
  epaperEdition: BilingualText;
  isDemonstrationData?: boolean;
}

export interface EditorialArticle {
  id: string;
  publicationId?: string;
  slug: string;
  tag: string;
  title: BilingualText;
  headline?: BilingualText;
  excerpt: BilingualText;
  summary?: BilingualText;
  teaserParagraphs: {
    en: string[];
    gu: string[];
  };
  author: BilingualText;
  authorRole: BilingualText;
  publishedDate: string;
  publishedAt?: string;
  featuredImage?: string;
  status?: ContentStatus;
  isTodaysEditorial?: boolean;
  epaperPageNumber: number;
  isDemonstrationData?: boolean;
}

export interface SpecialEventItem {
  id: string;
  publicationId?: string;
  slug: string;
  type: "special-coverage" | "event";
  badge: BilingualText;
  title: BilingualText;
  description: BilingualText;
  dateLabel: BilingualText;
  startDate?: string;
  endDate?: string;
  location: BilingualText;
  venue?: BilingualText;
  imageUrl: string;
  bannerImage?: string;
  ctaLabel: BilingualText;
  status?: "active" | "completed" | "upcoming";
  displayOnHomepage?: boolean;
  isDemonstrationData?: boolean;
}

export interface PanchangData {
  id?: string;
  publicationId?: string;
  editionCity: BilingualText;
  noticeLabel: BilingualText;
  displayDate: BilingualText;
  vikramSamvat: BilingualText;
  tithi: BilingualText;
  nakshatra: BilingualText;
  yoga: BilingualText;
  karana: BilingualText;
  sunrise: string;
  sunset: string;
  rahuKaal: string;
  auspiciousNote: BilingualText;
  choghadiya?: {
    day: Array<{ name: BilingualText; quality: "good" | "neutral" | "bad"; timing: string }>;
    night: Array<{ name: BilingualText; quality: "good" | "neutral" | "bad"; timing: string }>;
  };
  isDemonstrationSample?: boolean;
}

export interface AdvertisementSlot {
  id: string;
  publicationId?: string;
  placementName: string;
  placement?: string;
  dimensionsLabel: string;
  sponsorHeadline: BilingualText;
  sponsorSubtext: BilingualText;
  ctaText: BilingualText;
  ctaHref: string;
  destinationUrl?: string;
  image?: string;
  startDate?: string;
  endDate?: string;
  status?: "active" | "inactive";
  isDemoSlot?: boolean;
}

export interface EPaperEdition {
  id: string;
  publicationId: string;
  editionDate: string;
  editionName: BilingualText;
  language: Locale;
  thumbnail: string;
  pageCount: number;
  pages: Array<{
    pageNumber: number;
    label: BilingualText;
    previewDescription: BilingualText;
  }>;
  status: "available" | "archived" | "processing";
  isDemonstrationEdition?: boolean;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ArticleFilterParams extends PaginationParams {
  category?: CategorySlug;
  publicationId?: string;
  language?: Locale;
  searchQuery?: string;
  sortBy?: "publishedAt" | "relevance";
  sortOrder?: "asc" | "desc";
  isBreaking?: boolean;
  isFeatured?: boolean;
}

export function getLocalizedText(text: BilingualText | undefined, lang: Locale): string {
  if (!text) return "";
  return text[lang] || text.gu || text.en || "";
}
