import { cache } from "react";
import type { HybridReview } from "@/types/cms";
import { buildSanityImageUrl, sanityFetch } from "@/lib/cms/sanityClient";
import { FALLBACK_REVIEWS } from "@/lib/cms/fallbacks";

interface SanityReviewRaw {
  _id: string;
  format?: "gallery" | "text" | "hybrid";
  authorName?: string;
  company?: string;
  role?: string;
  serviceTag?: string;
  rating?: number;
  text?: HybridReview["text"];
  resultBadge?: HybridReview["resultBadge"];
  images?: Array<{
    _key?: string;
    image?: { asset?: { _ref?: string; url?: string } };
    alt?: string;
    caption?: HybridReview["text"];
    isHidden?: boolean;
  }>;
  isVisible?: boolean;
  showOnHome?: boolean;
  status?: "approved" | "pending" | "rejected";
  orderRank?: number;
  _createdAt?: string;
}

const REVIEWS_QUERY = `*[_type == "review" && status == "approved" && isVisible == true] | order(orderRank asc, _createdAt desc){
  _id,
  format,
  authorName,
  company,
  role,
  serviceTag,
  rating,
  text,
  resultBadge,
  images[]{
    _key,
    alt,
    caption,
    isHidden,
    "image": image{ asset->{ _ref, url } }
  },
  isVisible,
  showOnHome,
  status,
  orderRank,
  _createdAt
}`;

/**
 * Returns only visible & approved reviews, automatically stripping any individual
 * image marked `isHidden: true` inside a gallery/hybrid review.
 */
export const getPublicReviews = cache(
  async (options: { homeOnly?: boolean } = {}): Promise<HybridReview[]> => {
    const remote = await sanityFetch<SanityReviewRaw[]>(REVIEWS_QUERY, {
      tags: ["reviews"],
      revalidate: 300,
    });

    const source: HybridReview[] =
      remote && remote.length > 0
        ? remote.map((r) => ({
            id: r._id,
            format: r.format || "hybrid",
            authorName: r.authorName || r.company || "Client",
            company: r.company,
            role: r.role,
            serviceTag: r.serviceTag,
            rating: r.rating ?? 5,
            text: r.text,
            resultBadge: r.resultBadge,
            images: (r.images || [])
              .filter((img) => !img.isHidden && img.image)
              .map((img, idx) => ({
                id: img._key || `${r._id}-img-${idx}`,
                url: buildSanityImageUrl(img.image, 960),
                alt: img.alt || r.company || r.authorName || "Client review",
                caption: img.caption,
                isHidden: false,
              })),
            isVisible: r.isVisible ?? true,
            showOnHome: r.showOnHome ?? false,
            status: r.status || "approved",
            createdAt: r._createdAt || new Date().toISOString(),
          }))
        : FALLBACK_REVIEWS.filter((r) => r.isVisible && r.status === "approved").map((r) => ({
            ...r,
            images: r.images.filter((img) => !img.isHidden),
          }));

    if (options.homeOnly) {
      const home = source.filter((r) => r.showOnHome);
      return home.length > 0 ? home : source.slice(0, 3);
    }

    return source;
  }
);

export async function getReviewAggregateStats(): Promise<{
  count: number;
  averageRating: number;
}> {
  const all = await getPublicReviews();
  const rated = all.filter((r) => typeof r.rating === "number" && r.rating > 0);
  if (rated.length === 0) return { count: 0, averageRating: 5 };
  const sum = rated.reduce((acc, item) => acc + (item.rating || 5), 0);
  return {
    count: rated.length,
    averageRating: Number((sum / rated.length).toFixed(1)),
  };
}
