import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/react";
import type { Locale } from "@/config/i18n";
import type { BlogListResult, BlogPostDetail, BlogPostSummary } from "@/types/cms";
import { buildSanityImageUrl, sanityFetch } from "@/lib/cms/sanityClient";
import { getFallbackBlogPosts } from "@/lib/cms/fallbacks";

interface SanityBlogPostRaw {
  _id: string;
  slug?: { current?: string };
  legacyId?: string;
  coverImage?: { asset?: { _ref?: string; url?: string }; alt?: string };
  publishedAt?: string;
  _updatedAt?: string;
  publishedUk?: boolean;
  publishedRu?: boolean;
  publishedEn?: boolean;
  // New flat-tab fields
  titleUk?: string;
  titleRu?: string;
  titleEn?: string;
  categoryUk?: string;
  categoryRu?: string;
  categoryEn?: string;
  excerptUk?: string;
  excerptRu?: string;
  excerptEn?: string;
  metaTitleUk?: string;
  metaTitleRu?: string;
  metaTitleEn?: string;
  metaDescriptionUk?: string;
  metaDescriptionRu?: string;
  metaDescriptionEn?: string;
  bodyUk?: PortableTextBlock[];
  bodyRu?: PortableTextBlock[];
  bodyEn?: PortableTextBlock[];
  // Backwards-compatible nested fields
  category?: Partial<Record<Locale, string>>;
  title?: Partial<Record<Locale, string>>;
  excerpt?: Partial<Record<Locale, string>>;
  metaTitle?: Partial<Record<Locale, string>>;
  metaDescription?: Partial<Record<Locale, string>>;
  body?: Partial<Record<Locale, PortableTextBlock[]>>;
}

function pickTitle(raw: SanityBlogPostRaw, lang: Locale): string | undefined {
  if (lang === "uk") return raw.titleUk || raw.title?.uk;
  if (lang === "ru") return raw.titleRu || raw.title?.ru;
  return raw.titleEn || raw.title?.en;
}

function pickCategory(raw: SanityBlogPostRaw, lang: Locale): string {
  if (lang === "uk") return raw.categoryUk || raw.category?.uk || "Smart Scriptolog";
  if (lang === "ru") return raw.categoryRu || raw.category?.ru || raw.categoryUk || "Smart Scriptolog";
  return raw.categoryEn || raw.category?.en || raw.categoryUk || "Smart Scriptolog";
}

function pickExcerpt(raw: SanityBlogPostRaw, lang: Locale): string | undefined {
  if (lang === "uk") return raw.excerptUk || raw.excerpt?.uk;
  if (lang === "ru") return raw.excerptRu || raw.excerpt?.ru;
  return raw.excerptEn || raw.excerpt?.en;
}

function pickMetaTitle(raw: SanityBlogPostRaw, lang: Locale): string | undefined {
  if (lang === "uk") return raw.metaTitleUk || raw.metaTitle?.uk;
  if (lang === "ru") return raw.metaTitleRu || raw.metaTitle?.ru;
  return raw.metaTitleEn || raw.metaTitle?.en;
}

function pickMetaDesc(raw: SanityBlogPostRaw, lang: Locale): string | undefined {
  if (lang === "uk") return raw.metaDescriptionUk || raw.metaDescription?.uk;
  if (lang === "ru") return raw.metaDescriptionRu || raw.metaDescription?.ru;
  return raw.metaDescriptionEn || raw.metaDescription?.en;
}

function pickBody(raw: SanityBlogPostRaw, lang: Locale): PortableTextBlock[] {
  if (lang === "uk") return raw.bodyUk || raw.body?.uk || [];
  if (lang === "ru") return raw.bodyRu || raw.body?.ru || [];
  return raw.bodyEn || raw.body?.en || [];
}

function getAvailableLocales(raw: SanityBlogPostRaw): Locale[] {
  const list: Locale[] = [];
  if (raw.publishedUk && pickTitle(raw, "uk")) list.push("uk");
  if (raw.publishedRu && pickTitle(raw, "ru")) list.push("ru");
  if (raw.publishedEn && pickTitle(raw, "en")) list.push("en");
  return list;
}

function extractPlainText(blocks: PortableTextBlock[] = []): string {
  return blocks
    .filter((b) => b._type === "block" && Array.isArray(b.children))
    .map((b) =>
      (b.children as Array<{ text?: string }>)
        .map((c) => c.text || "")
        .join("")
    )
    .join(" ")
    .trim();
}

function extractHeadings(blocks: PortableTextBlock[] = []): BlogPostDetail["headings"] {
  const headings: BlogPostDetail["headings"] = [];
  for (const block of blocks) {
    if (block._type === "block" && (block.style === "h2" || block.style === "h3")) {
      const text = Array.isArray(block.children)
        ? (block.children as Array<{ text?: string }>)
            .map((c) => c.text || "")
            .join("")
            .trim()
        : "";
      if (text) {
        const id =
          block._key ||
          text
            .toLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, "-")
            .replace(/^-|-$/g, "");
        headings.push({
          id,
          text,
          level: block.style === "h2" ? 2 : 3,
        });
      }
    }
  }
  return headings;
}

function estimateReadingMinutes(blocks: PortableTextBlock[] = []): number {
  const words = extractPlainText(blocks).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function mapRawToDetail(raw: SanityBlogPostRaw, lang: Locale): BlogPostDetail | null {
  const availableLocales = getAvailableLocales(raw);
  if (!availableLocales.includes(lang)) return null;

  const title = pickTitle(raw, lang)?.trim();
  const slug = raw.slug?.current?.trim();
  if (!title || !slug) return null;

  const body = pickBody(raw, lang);
  const plain = extractPlainText(body);
  const excerpt =
    pickExcerpt(raw, lang)?.trim() ||
    (plain.length > 165 ? `${plain.slice(0, 162).trimEnd()}…` : plain);

  return {
    id: raw._id,
    slug,
    legacyId: raw.legacyId,
    title,
    excerpt,
    coverImage: buildSanityImageUrl(raw.coverImage, 1200),
    coverAlt: raw.coverImage?.alt || title,
    category: pickCategory(raw, lang),
    readingTimeMinutes: estimateReadingMinutes(body),
    publishedAt: raw.publishedAt || raw._updatedAt || new Date().toISOString(),
    updatedAt: raw._updatedAt || raw.publishedAt || new Date().toISOString(),
    availableLocales,
    metaTitle: pickMetaTitle(raw, lang),
    metaDescription: pickMetaDesc(raw, lang) || excerpt,
    body,
    headings: extractHeadings(body),
  };
}

const ALL_POSTS_QUERY = `*[_type == "blogPost"] | order(publishedAt desc){
  _id,
  slug,
  legacyId,
  "coverImage": coverImage{ alt, asset->{ _ref, url } },
  publishedAt,
  _updatedAt,
  publishedUk,
  publishedRu,
  publishedEn,
  titleUk, titleRu, titleEn,
  categoryUk, categoryRu, categoryEn,
  excerptUk, excerptRu, excerptEn,
  metaTitleUk, metaTitleRu, metaTitleEn,
  metaDescriptionUk, metaDescriptionRu, metaDescriptionEn,
  bodyUk, bodyRu, bodyEn,
  category, title, excerpt, metaTitle, metaDescription, body
}`;

const fetchAllPostsForLocale = cache(async (lang: Locale): Promise<BlogPostDetail[]> => {
  const remote = await sanityFetch<SanityBlogPostRaw[]>(ALL_POSTS_QUERY, {
    tags: ["blog"],
    revalidate: 300,
  });

  if (!remote || remote.length === 0) {
    return getFallbackBlogPosts(lang);
  }

  return remote
    .map((item) => mapRawToDetail(item, lang))
    .filter((item): item is BlogPostDetail => item !== null);
});

export interface GetBlogPostsOptions {
  lang: Locale;
  page?: number;
  pageSize?: number;
  category?: string;
  query?: string;
}

function toBlogSummary(post: BlogPostDetail): BlogPostSummary {
  return {
    id: post.id,
    slug: post.slug,
    legacyId: post.legacyId,
    title: post.title,
    excerpt: post.excerpt,
    coverImage: post.coverImage,
    coverAlt: post.coverAlt,
    category: post.category,
    readingTimeMinutes: post.readingTimeMinutes,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    availableLocales: post.availableLocales,
  };
}

export async function getBlogPosts({
  lang,
  page = 1,
  pageSize = 9,
  category,
  query,
}: GetBlogPostsOptions): Promise<BlogListResult> {
  const all = await fetchAllPostsForLocale(lang);
  const categories = Array.from(new Set(all.map((p) => p.category))).filter(Boolean);

  let filtered = all;
  if (category && category !== "all") {
    filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (query && query.trim().length > 0) {
    const q = query.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  const items: BlogPostSummary[] = filtered
    .slice(start, start + pageSize)
    .map(toBlogSummary);

  return {
    items,
    total,
    page: safePage,
    pageSize,
    totalPages,
    categories,
  };
}

export const getBlogPostBySlug = cache(
  async (lang: Locale, slug: string): Promise<BlogPostDetail | null> => {
    const all = await fetchAllPostsForLocale(lang);
    return all.find((p) => p.slug === slug) || null;
  }
);

export const resolveLegacyBlogId = cache(
  async (lang: Locale, possibleLegacyId: string): Promise<string | null> => {
    const all = await fetchAllPostsForLocale(lang);
    const match = all.find(
      (p) => p.legacyId === possibleLegacyId || p.id === possibleLegacyId
    );
    return match ? match.slug : null;
  }
);

export async function getRelatedBlogPosts(
  lang: Locale,
  currentSlug: string,
  category: string,
  limit = 3
): Promise<BlogPostSummary[]> {
  const all = await fetchAllPostsForLocale(lang);
  const others = all.filter((p) => p.slug !== currentSlug);
  const sameCat = others.filter((p) => p.category === category);
  const rest = others.filter((p) => p.category !== category);
  return [...sameCat, ...rest].slice(0, limit).map(toBlogSummary);
}

export async function getAllPublishedSlugsForSitemap(): Promise<
  Array<{ slug: string; updatedAt: string; availableLocales: Locale[] }>
> {
  const remote = await sanityFetch<SanityBlogPostRaw[]>(ALL_POSTS_QUERY, {
    tags: ["blog"],
    revalidate: 300,
  });

  if (!remote || remote.length === 0) {
    return getFallbackBlogPosts("uk").map((p) => ({
      slug: p.slug,
      updatedAt: p.updatedAt,
      availableLocales: p.availableLocales,
    }));
  }

  return remote
    .map((raw) => {
      const slug = raw.slug?.current?.trim();
      const availableLocales = getAvailableLocales(raw);
      if (!slug || availableLocales.length === 0) return null;
      return {
        slug,
        updatedAt: raw._updatedAt || raw.publishedAt || new Date().toISOString(),
        availableLocales,
      };
    })
    .filter(
      (item): item is { slug: string; updatedAt: string; availableLocales: Locale[] } =>
        item !== null
    );
}
