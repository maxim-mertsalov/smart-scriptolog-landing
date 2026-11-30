import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import type { Locale } from "@/config/i18n";
import type { LegalDocumentData, SiteSettingsData } from "@/types/cms";
import { sanityFetch } from "@/lib/cms/sanityClient";
import { getFallbackLegal, FALLBACK_SITE_SETTINGS } from "@/lib/cms/fallbacks";

const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  youtubeVideoId,
  phoneDisplay,
  phoneHref,
  email,
  portfolioMetrics,
  pricingPlans,
  servicePrices
}`;

const LEGAL_DOC_QUERY = `*[_type == "legalDocument" && (docType == $docType || _id == $docId)][0]{
  titleUk,
  titleRu,
  titleEn,
  subtitleUk,
  subtitleRu,
  subtitleEn,
  contentUk,
  contentRu,
  contentEn,
  title,
  subtitle,
  updatedAt,
  sections
}`;

interface SanityLegalRaw {
  titleUk?: string;
  titleRu?: string;
  titleEn?: string;
  subtitleUk?: string;
  subtitleRu?: string;
  subtitleEn?: string;
  contentUk?: PortableTextBlock[];
  contentRu?: PortableTextBlock[];
  contentEn?: PortableTextBlock[];
  title?: Partial<Record<Locale, string>>;
  subtitle?: Partial<Record<Locale, string>>;
  updatedAt?: string;
  sections?: Array<{
    heading?: Partial<Record<Locale, string>>;
    paragraphs?: Partial<Record<Locale, string[]>>;
    bullets?: Partial<Record<Locale, string[]>>;
  }>;
}

export const getSiteSettings = cache(async (): Promise<SiteSettingsData> => {
  const remote = await sanityFetch<Partial<SiteSettingsData>>(SITE_SETTINGS_QUERY, {
    tags: ["siteSettings"],
    revalidate: 300,
  });

  if (!remote) return FALLBACK_SITE_SETTINGS;

  return {
    youtubeVideoId: remote.youtubeVideoId || FALLBACK_SITE_SETTINGS.youtubeVideoId,
    phoneDisplay: remote.phoneDisplay || FALLBACK_SITE_SETTINGS.phoneDisplay,
    phoneHref: remote.phoneHref || FALLBACK_SITE_SETTINGS.phoneHref,
    email: remote.email || FALLBACK_SITE_SETTINGS.email,
    portfolioMetrics:
      remote.portfolioMetrics && remote.portfolioMetrics.length > 0
        ? remote.portfolioMetrics
        : FALLBACK_SITE_SETTINGS.portfolioMetrics,
    pricingPlans:
      remote.pricingPlans && remote.pricingPlans.length > 0
        ? remote.pricingPlans
        : FALLBACK_SITE_SETTINGS.pricingPlans,
    servicePrices: {
      ...FALLBACK_SITE_SETTINGS.servicePrices,
      ...(remote.servicePrices || {}),
      demoLinks: {
        ...FALLBACK_SITE_SETTINGS.servicePrices.demoLinks,
        ...(remote.servicePrices?.demoLinks || {}),
      },
    },
  };
});

export const getLegalDocument = cache(
  async (docType: "privacy" | "terms", lang: Locale): Promise<LegalDocumentData> => {
    const remote = await sanityFetch<SanityLegalRaw>(LEGAL_DOC_QUERY, {
      params: { docType, docId: `legal-${docType}` },
      tags: ["legal", `legal-${docType}`],
      revalidate: 3600,
    });

    const fallback = getFallbackLegal(docType, lang);
    if (!remote) return fallback;

    const flatTitle =
      lang === "uk" ? remote.titleUk : lang === "ru" ? remote.titleRu : remote.titleEn;
    const flatSubtitle =
      lang === "uk" ? remote.subtitleUk : lang === "ru" ? remote.subtitleRu : remote.subtitleEn;
    const flatContent =
      lang === "uk" ? remote.contentUk : lang === "ru" ? remote.contentRu : remote.contentEn;

    const hasContent = Array.isArray(flatContent) && flatContent.length > 0;
    const hasFallbackUkContent = Array.isArray(remote.contentUk) && remote.contentUk.length > 0;

    if (hasContent || hasFallbackUkContent) {
      return {
        title: flatTitle || remote.titleUk || fallback.title,
        subtitle: flatSubtitle || remote.subtitleUk || fallback.subtitle,
        updatedAt: remote.updatedAt || fallback.updatedAt,
        content: hasContent ? flatContent : remote.contentUk,
        sections: [],
      };
    }

    if (!remote.sections || remote.sections.length === 0) {
      return fallback;
    }

    return {
      title: remote.title?.[lang] || remote.title?.uk || fallback.title,
      subtitle: remote.subtitle?.[lang] || remote.subtitle?.uk || fallback.subtitle,
      updatedAt: remote.updatedAt || fallback.updatedAt,
      sections: remote.sections.map((sec) => ({
        heading: sec.heading?.[lang] || sec.heading?.uk || "",
        paragraphs: sec.paragraphs?.[lang] || sec.paragraphs?.uk || [],
        bullets: sec.bullets?.[lang] || sec.bullets?.uk,
      })),
    };
  }
);
