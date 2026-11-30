import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import {
  getBlogPosts,
  getPublicReviews,
  getReviewAggregateStats,
  getSiteSettings,
} from "@/services";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientLogosSection } from "@/components/experiments/ClientLogosSection";
import { WhyAndPainSection } from "@/components/sections/WhyAndPainSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { NewServiceBlocks } from "@/components/sections/NewServiceBlocks";
import { PricingSection } from "@/components/sections/PricingSection";
import { CaseStudiesSection } from "@/components/experiments/CaseStudiesSection";
import { RoiCalculatorSection } from "@/components/experiments/RoiCalculatorSection";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { BlogPreviewSection } from "@/components/blog/BlogPreviewSection";
import { FaqSection } from "@/components/experiments/FaqSection";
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
    relativePath: "/",
    title: d.metadata.pages.home.title,
    description: d.metadata.pages.home.description,
  });
}

export default async function HomePage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const locale: Locale = lang;
  const d = getDictionary(locale);

  const [settings, homeReviews, reviewStats, latestBlog] = await Promise.all([
    getSiteSettings(),
    getPublicReviews({ homeOnly: true }),
    getReviewAggregateStats(),
    getBlogPosts({ lang: locale, page: 1, pageSize: 3 }),
  ]);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.png`,
    image: `${siteConfig.url}/banner.jpg`,
    description: d.metadata.description,
    email: settings.email,
    telephone: settings.phoneDisplay,
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
      jobTitle: d.portfolio.desk,
      url: `${siteConfig.url}/#video`,
    },
    sameAs: siteConfig.socials.map((soc) => soc.href),
    ...(reviewStats.count > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: reviewStats.averageRating,
            reviewCount: reviewStats.count,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <HeroSection lang={locale} t={d.intro} />
      <ClientLogosSection t={d.clientLogos} />
      <WhyAndPainSection
        lang={locale}
        why={d.why}
        whywe={d.whywe}
        way={d.way}
        whyelems={d.whyelems}
      />
      <PortfolioSection
        lang={locale}
        t={d.portfolio}
        metrics={settings.portfolioMetrics}
        youtubeVideoId={settings.youtubeVideoId}
      />
      {/* 4 New Standalone Service Blocks placed right after Portfolio and before Pricing */}
      <NewServiceBlocks
        lang={locale}
        t={d.newServices}
        modalDict={d.modal}
        prices={settings.servicePrices}
      />
      <PricingSection
        lang={locale}
        t={d.pricing}
        modalDict={d.modal}
        plans={settings.pricingPlans}
      />
      <CaseStudiesSection t={d.cases} />
      <RoiCalculatorSection lang={locale} t={d.roi} modalDict={d.modal} />
      <ReviewsSection lang={locale} t={d.reviews} reviews={homeReviews} />
      <BlogPreviewSection lang={locale} t={d.blog} posts={latestBlog.items} />
      <FaqSection t={d.faq} />
      <SloganAndContactsSection
        lang={locale}
        slogan={d.slogan}
        contacts={d.contacts}
        phoneDisplay={settings.phoneDisplay}
        phoneHref={settings.phoneHref}
        email={settings.email}
      />

      {/* Valid SSR JSON-LD (rendered directly in server HTML, not deferred via next/script) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
