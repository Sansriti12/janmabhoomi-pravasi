# Janmabhoomi Pravasi Public Website — Phase 1 Implementation Report

**Document Status:** Complete & Verified  
**Date:** March 2026  
**Active Project Location:** [C:/projects/Janmabhoomi_pravasi](file:///C:/projects/Janmabhoomi_pravasi)  
**Reference Reference Repository:** [C:/projects/Janmabhoomi/janmabhoomi](file:///C:/projects/Janmabhoomi/janmabhoomi)  
**Publication Identity:** Janmabhoomi Pravasi (*જન્મભૂમિ પ્રવાસી*) — Gujarati Sunday Weekly Family Newspaper (*રવિવારીય સાપ્તાહિક*)  
**Publishing House:** Saurashtra Trust (*સૌરાષ્ટ્ર ટ્રસ્ટ*), Estd. 1939, Janmabhoomi Bhavan, Fort, Mumbai  

---

## 1. Executive Summary

In accordance with Phase 1 directives, a standalone public-facing website for **Janmabhoomi Pravasi** has been built inside `C:\projects\Janmabhoomi_pravasi`. The implementation replicates the design system, layout proportions, typography, and technical standards of the reference Janmabhoomi project while establishing a distinct identity for Pravasi as a **Sunday Weekly Family Newspaper** founded in 1939.

### Key Milestones Achieved
1. **Zero Modifications to Reference Repository:** `git status --porcelain` on [C:/projects/Janmabhoomi/janmabhoomi](file:///C:/projects/Janmabhoomi/janmabhoomi) remains 100% clean.
2. **Complete Public Architecture:** Implemented App Router pages (`/[lang]`, `/[lang]/latest`, `/[lang]/category/[slug]`, `/[lang]/article/[slug]`, `/[lang]/editorial`, `/[lang]/editorial/[slug]`, `/[lang]/panchang`, `/[lang]/epaper`, `/[lang]/about`, `/[lang]/contact`, `/[lang]/archive-enquiry`, `/[lang]/privacy-policy`, `/[lang]/terms-conditions`, `robots.txt`, and `sitemap.xml`).
3. **Bilingual Support (Gujarati `/gu` & English `/en`):** Deep localization across all navigation, meta headers, category desks, article schemas, and Sunday purti features.
4. **Data Isolation & Publication Scoping:** Fully scoped to `publicationId: "pub-pravasi"` (`janmabhoomi-pravasi`) with resilient fallback to a tailored Sunday newspaper mock dataset.
5. **Architecturally Isolated Sunday E-Paper:** Dedicated Pravasi E-Paper reader supporting page switching, zoom controls, and broadsheet preview without connecting to Janmabhoomi daily editions.
6. **Strict Scope Discipline:** Zero Admin Panel, CMS, staff management, or admin routes were built or modified.
7. **Compilation & Build Verified:** `tsc --noEmit` and `next build` executed with exit code 0 and zero errors.

---

## 2. Newspaper Identity & Editorial Distinction

| Attribute | Janmabhoomi (Reference Daily) | Janmabhoomi Pravasi (New Implementation) |
| :--- | :--- | :--- |
| **Publication Type** | Daily Evening Newspaper (*દૈનિક સાંજનું અખબાર*) | Weekly Sunday Family Newspaper (*રવિવારીય સાપ્તાહિક*) |
| **Founding Year** | 1934 | 1939 |
| **Trust Lineage** | Saurashtra Trust (*સૌરાષ્ટ્ર ટ્રસ્ટ*) | Saurashtra Trust (*સૌરાષ્ટ્ર ટ્રસ્ટ*) |
| **Editorial Focus** | Spot news, national politics, business, markets | Literary essays (*સાહિત્ય*), joint family values (*પારિવારિક જીવન*), culture (*સંસ્કૃતિ*), diaspora chronicles (*વિશ્વ પ્રવાસી*), and Sunday purti supplements (*રવિવારીય પૂર્તિ*) |
| **Publication ID** | `pub-janmabhoomi` | `pub-pravasi` |
| **URL Scoping** | `/gu/*` & `/en/*` | `/gu/*` & `/en/*` |
| **Frequency** | Daily (Monday–Saturday) | Weekly (Sunday mornings) |
| **E-Paper Scope** | Daily editions & evening supplements | Sunday 16-page broadsheet editions & cultural supplements |

---

## 3. Architecture & File Structure

```
C:\projects\Janmabhoomi_pravasi
├── .env.local                                      # Local environment configuration
├── next.config.ts                                  # Next.js 15 config (rewrites, image patterns)
├── package.json                                    # Dependencies, scripts (typecheck, build)
├── postcss.config.mjs                              # PostCSS config
├── tsconfig.json                                   # Strict TypeScript configuration
├── public/
│   ├── assets/
│   │   ├── logos/
│   │   │   ├── janmabhoomi-pravasi-logo.svg        # Master brand vector masthead
│   │   │   ├── janmabhoomi-pravasi-compact.svg     # Compact mobile logo
│   │   │   └── janmabhoomi-circle-logo.png         # Trust seal / icon
│   │   └── images/
│   │       ├── defaults/                           # Newspaper lead & purti fallbacks
│   │       └── ads/                                # Sponsored banner placeholders
│   ├── favicon.ico
│   └── site.webmanifest
└── src/
    ├── app/
    │   ├── globals.css                             # Tailwind v4 theme, fonts, container styles
    │   ├── layout.tsx                              # Root HTML shell & Google Fonts (Noto Sans Gujarati)
    │   ├── page.tsx                                # Root redirect to /gu
    │   ├── not-found.tsx                           # Global 404 handler
    │   ├── robots.ts                               # Dynamic robots.txt
    │   ├── sitemap.ts                              # Dynamic multi-locale sitemap.xml
    │   └── [lang]/
    │       ├── layout.tsx                          # Locale layout with Header, main, and Footer
    │       ├── page.tsx                            # Sunday newspaper homepage
    │       ├── loading.tsx                         # Pulse skeleton loading state
    │       ├── error.tsx                           # Accessible runtime error boundary
    │       ├── not-found.tsx                       # Localized 404 page
    │       ├── latest/page.tsx                     # Latest Sunday stories listing
    │       ├── category/[slug]/page.tsx            # Category desk feed
    │       ├── article/[slug]/page.tsx             # Detail page with E-paper paywall teaser & JSON-LD
    │       ├── editorial/page.tsx                  # Sunday editorial (અગ્રલેખ) & archive
    │       ├── editorial/[slug]/page.tsx           # Individual archived editorial
    │       ├── panchang/page.tsx                   # Weekly astronomical calendar & Choghadiya
    │       ├── epaper/page.tsx                     # Sunday E-paper reader & edition index
    │       ├── about/page.tsx                      # 1939 heritage & Saurashtra Trust overview
    │       ├── contact/page.tsx                    # Janmabhoomi Bhavan bureau contact details
    │       ├── archive-enquiry/page.tsx            # Archival research inquiry form (1939–present)
    │       ├── privacy-policy/page.tsx             # Privacy terms
    │       └── terms-conditions/page.tsx           # Reader terms of use
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx                          # Bilingual top bar, Pravasi branding, nav, search overlay
    │   │   └── Footer.tsx                          # Saurashtra Trust 4-column footer
    │   ├── home/
    │   │   ├── BreakingNewsTicker.tsx              # Animated ticker
    │   │   ├── LeadStoryHero.tsx                   # Sunday lead carousel & headline briefs
    │   │   ├── SundayPurtiSection.tsx              # Hallmark Sunday supplement showcase
    │   │   ├── PanchangWidget.tsx                  # City-switchable Panchang & Choghadiya
    │   │   ├── AdPlacement.tsx                     # Responsive leaderboard banner
    │   │   ├── CategoryCarousel.tsx                # Multi-desk carousel
    │   │   └── LatestEventsSection.tsx             # Literary conclaves & Trust forums
    │   ├── epaper/
    │   │   └── PravasiEpaperReader.tsx             # Dedicated Sunday broadsheet reader & zoom tool
    │   └── shared/
    │       ├── BrandLogo.tsx                       # Responsive Pravasi vector SVG logo
    │       ├── NewsCard.tsx                        # Broadsheet card with E-paper link
    │       ├── ArticleShareBar.tsx                 # WhatsApp, Twitter/X, Facebook, link copy
    │       ├── NewsArticleJsonLd.tsx               # Schema.org structured data
    │       ├── HtmlLangSetter.tsx                  # Dynamic lang attribute controller
    │       └── SocialIcons.tsx                     # Vector social badges
    └── lib/
        ├── utils.ts                                # cn() class merger
        ├── i18n/
        │   ├── config.ts                           # Locales ("gu", "en"), default "gu"
        │   ├── dictionaries.ts                     # Dictionary loader
        │   ├── gu.json                             # Full Gujarati lexicon
        │   └── en.json                             # Full English lexicon
        └── data/
            ├── types.ts                            # Full TypeScript domain contracts
            ├── provider.ts                         # Resilient data provider abstraction
            ├── apiProvider.ts                      # Fastify API client with pub-pravasi scoping
            ├── config/
            │   ├── homepage.ts                     # Section toggles & layout settings
            │   └── publications.ts                 # 8-Publication registry (Pravasi active)
            └── mock/
                └── dataset.ts                      # Tailored Sunday weekly dataset
```

---

## 4. Key Design System & Typography Implementation

The Pravasi website adheres strictly to the authentic newspaper visual identity established by Saurashtra Trust:

1. **Color Palette:**
   - Primary Brand Blue: `#016BB7`
   - Dark Slate / Navy: `#0B3558`
   - Traditional Accent Crimson: `#B83232`
   - Newsprint Paper Tint: `#FAF8F3`
   - Charcoal Typography: `#292725`
   - Border Inset Tones: `#E2E8F0` / `rgba(41,39,37,0.12)`

2. **Typography Hierarchy:**
   - **Gujarati Primary:** `Noto Sans Gujarati`, `system-ui`, sans-serif.
   - **Serif Editorial Titles:** Gujarati serif with classical leading (`1.35`) and high-contrast letterforms.
   - **Body Proportions:** Font size `16px`–`18px` with `1.75` line height for extended Sunday newspaper reading comfort.

3. **Restraint from Modern Anti-Patterns:**
   - No excessive border radiuses (clean standard newspaper square/subtle borders).
   - No gratuitous gradients or neon accents.
   - No distracting glassmorphism or floating decorative cards.
   - Genuine broadsheet grid proportions with editorial columns and column dividers.

---

## 5. Data Architecture & Backend Scoping

### API Integration Strategy
- **Backend URL:** Configured to consume the multi-tenant Fastify backend running on `http://127.0.0.1:4000/api/v1`.
- **Publication Isolation:** Every data request sends `publication=pub-pravasi` (and `publicationId: "pub-pravasi"`).
- **Graceful Offline / Demonstration Resiliency:** If the local Fastify backend is offline or an endpoint returns non-200, the `ResilientNewsDataProvider` seamlessly serves the curated Sunday weekly dataset without throwing unhandled exceptions.

---

## 6. Verification and Testing Results

### 1. TypeScript Compiler Verification
- **Command:** `npm run typecheck` (`tsc --noEmit`)
- **Result:** Exit Code 0 (Zero errors)

### 2. Next.js 15 Production Build Verification
- **Command:** `npm run build` (`next build`)
- **Result:** Exit Code 0
- **Generated Routes:**
  - `○ /` (Root redirect to `/gu`)
  - `○ /_not-found` (404 handler)
  - `ƒ /[lang]` (Sunday homepage)
  - `ƒ /[lang]/latest` (Latest stories feed)
  - `ƒ /[lang]/category/[slug]` (Desk listings)
  - `ƒ /[lang]/article/[slug]` (Detail view)
  - `ƒ /[lang]/editorial` (Sunday editorial)
  - `ƒ /[lang]/editorial/[slug]` (Archived editorial)
  - `ƒ /[lang]/panchang` (Panchang & Choghadiya)
  - `ƒ /[lang]/epaper` (Pravasi Sunday broadsheet reader)
  - `ƒ /[lang]/about` (Heritage & Saurashtra Trust)
  - `ƒ /[lang]/contact` (Mumbai office bureau)
  - `ƒ /[lang]/archive-enquiry` (Archive research form)
  - `ƒ /[lang]/privacy-policy` (Privacy policy)
  - `ƒ /[lang]/terms-conditions` (Terms & conditions)
  - `○ /robots.txt` (SEO robots)
  - `○ /sitemap.xml` (SEO multilingual sitemap)

### 3. Safety Verification of Reference Project
- **Command:** `cd C:\projects\Janmabhoomi\janmabhoomi && git status --porcelain`
- **Result:** 0 modified files, 0 untracked files. Existing Janmabhoomi daily website remains completely pristine.

---

## 7. Next Steps & Recommendations for Subsequent Phases

1. **Phase 2 (CMS / Editorial Workflow):** When the admin panel phase begins, configure Pravasi publication permissions and Sunday Purti editorial tags within the multi-tenant CMS.
2. **CDN & Image Assets:** Connect cloud storage for broadsheet page scans if production PDF-to-image ingestion is enabled.
3. **Subscriber Synchronization:** Link Saurashtra Trust print subscription databases with digital E-paper accounts for Sunday home-delivery subscribers.

---

## 8. Live Website Audit Enhancements & Authentic Logo Integration

Following an in-depth audit of the live Janmabhoomi Pravasi website (`https://pravasi.janmabhoominewspapers.com/`), the public website in `C:\projects\Janmabhoomi_pravasi` was upgraded with four key authentic features:

### 1. Authentic Vector Crest from Official Logos PDF
- **Source:** Extracted directly from the official PDF vector assets (`janmabhoomi-full-logo.svg` / `all_logos.svg`).
- **Implementation:** [src/components/shared/BrandLogo.tsx](file:///C:/projects/Janmabhoomi_pravasi/src/components/shared/BrandLogo.tsx) now renders [janmabhoomi-pravasi-logo.svg](file:///C:/projects/Janmabhoomi_pravasi/public/assets/logos/janmabhoomi-pravasi-logo.svg) and [janmabhoomi-pravasi-compact.svg](file:///C:/projects/Janmabhoomi_pravasi/public/assets/logos/janmabhoomi-pravasi-compact.svg).
- **Features:** 27 vector paths comprising the authentic Saurashtra Trust circular crest (sun rays, broadsheet scroll, quill of free press) combined with the official Gujarati masthead *જન્મભૂમિ પ્રવાસી*, the *રવિવારીય સાપ્તાહિક* pill badge, and *સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન (સ્થાપના ૧૯૩૯)*.

### 2. "મધુવન - રાજકીય પ્રવાહો" (કુંદન વ્યાસ / Kundan Vyas) Flagship Column
- **Heritage Column:** Prominently featured on the homepage via [src/components/home/RajkiyaPravahoSection.tsx](file:///C:/projects/Janmabhoomi_pravasi/src/components/home/RajkiyaPravahoSection.tsx).
- **Content:** Authoritative weekly political commentaries authored by Padma Shri Kundan Vyas analyzing parliamentary sessions, national governance, and international diplomacy.
- **Navigation & Routing:** Linked directly in the header navigation and available at `/[lang]/category/rajkiya-pravaho`.

### 3. Dual Sunday E-Paper Broadsheet Editions
- **Editions:** [src/components/epaper/PravasiEpaperReader.tsx](file:///C:/projects/Janmabhoomi_pravasi/src/components/epaper/PravasiEpaperReader.tsx) provides one-click tabs to switch between:
  1. **Main Broadsheet Edition (મુખ્ય અખબાર આવૃત્તિ — ૧૨ પાનાં):** Lead investigations, Mumbai metro, Gujarat regions, Madhuvan column, commerce, sports, obituary (*મરણ નોંધ*), and classifieds.
  2. **Sunday Purti Supplement (રવિવારીય વિશેષ પૂર્તિ — ૮ પાનાં):** Thematic cover story, સાહિત્ય દર્શન, કાવ્ય ગોષ્ઠિ & ગઝલ, વિજ્ઞાન અને સંશોધન, ગ્રંથ સમીક્ષા, જીવન સંસ્કાર, and બાળ-કિશોર મંચ.

### 4. Modern Saurashtra Trust Subscription Tariff & Helpline Banner
- **Tariff Card:** Implemented in [src/components/shared/SubscriptionTariffBanner.tsx](file:///C:/projects/Janmabhoomi_pravasi/src/components/shared/SubscriptionTariffBanner.tsx).
- **Offers:**
  - Janmabhoomi + Pravasi Digital Annual: **₹500 / year**
  - Saurashtra Trust All-Access 5-Paper Combo: **₹1,600 / year**
  - Direct WhatsApp Subscription Link: `https://wa.me/918828800282`
  - Bureau Helpline: `+91 88288 00282` | Janmabhoomi Bhavan, Fort, Mumbai

