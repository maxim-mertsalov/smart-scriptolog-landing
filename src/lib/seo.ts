import type { Metadata } from "next";
import { i18n, localizePath, type Locale } from "@/config/i18n";
import { siteConfig } from "@/config/site";

export function isIndexingAllowed(): boolean {
  return siteConfig.allowIndex;
}

export function stripHtml(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateMeta(text: string, maxLength = 158): string {
  const clean = stripHtml(text);
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength - 1).trimEnd()}…`;
}

export function buildAlternates(
  lang: Locale,
  relativePath: string,
  availableLocales: readonly Locale[] = i18n.locales
) {
  const canonicalPath = localizePath(lang, relativePath);
  const languages: Record<string, string> = {};

  if (availableLocales.includes("uk")) {
    const ukUrl = `${siteConfig.url}${localizePath("uk", relativePath)}`;
    languages["uk"] = ukUrl;
    languages["x-default"] = ukUrl;
  } else if (availableLocales.length > 0) {
    languages["x-default"] = `${siteConfig.url}${localizePath(availableLocales[0], relativePath)}`;
  }

  for (const loc of availableLocales) {
    if (loc !== "uk") {
      languages[loc] = `${siteConfig.url}${localizePath(loc, relativePath)}`;
    }
  }

  return {
    canonical: `${siteConfig.url}${canonicalPath}`,
    languages,
  };
}

interface BuildPageMetadataOptions {
  lang: Locale;
  relativePath: string;
  title: string;
  description: string;
  noIndex?: boolean;
  ogImage?: string;
  ogType?: "website" | "article";
  availableLocales?: readonly Locale[];
}

export function buildPageMetadata({
  lang,
  relativePath,
  title,
  description,
  noIndex = false,
  ogImage = "/banner.jpg",
  ogType = "website",
  availableLocales = i18n.locales,
}: BuildPageMetadataOptions): Metadata {
  const cleanDescription = truncateMeta(description, 160);
  const canonicalPath = localizePath(lang, relativePath);
  const fullUrl = `${siteConfig.url}${canonicalPath}`;
  const shouldIndex = isIndexingAllowed() && !noIndex;

  return {
    title,
    description: cleanDescription,
    alternates: buildAlternates(lang, relativePath, availableLocales),
    robots: shouldIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: ogType,
      url: fullUrl,
      title,
      description: cleanDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: cleanDescription,
      images: [ogImage],
    },
  };
}
