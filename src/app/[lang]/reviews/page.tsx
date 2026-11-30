import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import {
  getPublicReviews,
  getReviewAggregateStats,
  getSiteSettings,
} from "@/services";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { SloganAndContactsSection } from "@/components/sections/SloganAndContactsSection";

export const revalidate = 300;

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) return {};
  const d = getDictionary(lang);

  return buildPageMetadata({
    lang,
    relativePath: "/reviews",
    title: d.metadata.pages.reviews.title,
    description: d.metadata.pages.reviews.description,
  });
}

export default async function ReviewsPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) notFound();
  const locale: Locale = lang;
  const d = getDictionary(locale);

  const [reviews, stats, settings] = await Promise.all([
    getPublicReviews(),
    getReviewAggregateStats(),
    getSiteSettings(),
  ]);

  const reviewsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    aggregateRating:
      stats.count > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: stats.averageRating,
            reviewCount: stats.count,
            bestRating: 5,
            worstRating: 1,
          }
        : undefined,
    review: reviews
      .filter((r) => Boolean(r.text?.[locale] || r.text?.uk))
      .slice(0, 10)
      .map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.authorName },
        reviewRating: {
          "@type": "Rating",
          ratingValue: r.rating || 5,
          bestRating: 5,
        },
        reviewBody: r.text?.[locale] || r.text?.uk || "",
      })),
  };

  return (
    <>
      <ReviewsSection lang={locale} t={d.reviews} reviews={reviews} isFullPage />
      <SloganAndContactsSection
        lang={locale}
        slogan={d.slogan}
        contacts={d.contacts}
        phoneDisplay={settings.phoneDisplay}
        phoneHref={settings.phoneHref}
        email={settings.email}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsJsonLd) }}
      />
    </>
  );
}
