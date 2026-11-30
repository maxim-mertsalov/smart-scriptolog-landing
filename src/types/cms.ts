import type { Locale } from "@/config/i18n";
import type { PortableTextBlock } from "@portabletext/react";

export type LocalizedString = Partial<Record<Locale, string>>;
export type LocalizedBlocks = Partial<Record<Locale, PortableTextBlock[]>>;

export interface PortfolioMetric {
  id: string;
  prefix: LocalizedString;
  value: number;
  suffix: LocalizedString;
  icon: string;
}

export interface PricingTier {
  id: string;
  name: string;
  isPopular?: boolean;
  oldPrice: number;
  price: number;
  currency: string;
  description: LocalizedString;
  includedCount: number;
  features: Partial<Record<Locale, string[]>>;
}

export interface ServiceLinkPlaceholder {
  label: LocalizedString;
  url?: string;
  isPlaceholder?: boolean;
}

export interface ServicePricesConfig {
  aiChatbotStandard: string;
  aiChatbotProfi: string;
  trainingConsultationHour: string;
  trainingOnline4h: string;
  trainingOffline4h: string;
  trainingOnline8h: string;
  trainingOffline8h: string;
  demoLinks: {
    aiChatbotDemo?: string;
    trainingTopics?: string;
    aiSmartScripts?: string;
    aiTranscription?: string;
    aiTrainer?: string;
    aiDeepAnalysis?: string;
  };
}

export interface SiteSettingsData {
  youtubeVideoId: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  portfolioMetrics: PortfolioMetric[];
  pricingPlans: PricingTier[];
  servicePrices: ServicePricesConfig;
}

export interface BlogPostSummary {
  id: string;
  slug: string;
  legacyId?: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  availableLocales: Locale[];
}

export interface BlogPostDetail extends BlogPostSummary {
  metaTitle?: string;
  metaDescription?: string;
  body: PortableTextBlock[];
  headings: Array<{ id: string; text: string; level: 2 | 3 }>;
}

export interface BlogListResult {
  items: BlogPostSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categories: string[];
}

export interface ReviewImageItem {
  id: string;
  url: string;
  alt: string;
  caption?: LocalizedString;
  isHidden?: boolean;
}

export type ReviewFormat = "gallery" | "text" | "hybrid";

export interface HybridReview {
  id: string;
  format: ReviewFormat;
  authorName: string;
  company?: string;
  role?: string;
  serviceTag?: string;
  rating?: number;
  text?: LocalizedString;
  resultBadge?: LocalizedString;
  images: ReviewImageItem[];
  isVisible: boolean;
  showOnHome: boolean;
  status: "approved" | "pending" | "rejected";
  createdAt: string;
}

export interface LegalDocumentData {
  title: string;
  subtitle?: string;
  updatedAt?: string;
  content?: PortableTextBlock[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export interface LeadRequestPayload {
  source: "pricing" | "service" | "consultation" | "modal" | "blog" | "roi";
  name: string;
  phone: string;
  serviceOrPlan?: string;
  businessIdea?: string;
  tasks?: string[];
  tools?: string[];
  teamScore?: string;
  preferredTime?: string;
  locale: Locale;
  website?: string; // honeypot
  turnstileToken?: string;
}

export interface ReviewSubmitPayload {
  authorName: string;
  company?: string;
  role?: string;
  email?: string;
  rating: number;
  serviceTag?: string;
  text: string;
  locale: Locale;
  website?: string; // honeypot
  turnstileToken?: string;
}
