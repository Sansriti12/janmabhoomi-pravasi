export interface HomepageLayoutConfig {
  breakingNews: { enabled: boolean };
  leadStoryHero: { enabled: boolean };
  panchang: { enabled: boolean };
  advertisementPrimary: { enabled: boolean };
  sundayPurti: { enabled: boolean };
  eventsAndCoverage: { enabled: boolean };
  categoryCarousel: { enabled: boolean };
}

export const DEFAULT_HOMEPAGE_CONFIG: HomepageLayoutConfig = {
  breakingNews: { enabled: true },
  leadStoryHero: { enabled: true },
  panchang: { enabled: true },
  advertisementPrimary: { enabled: true },
  sundayPurti: { enabled: true },
  eventsAndCoverage: { enabled: true },
  categoryCarousel: { enabled: true },
};
