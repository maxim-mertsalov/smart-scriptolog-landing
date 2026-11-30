import { cache } from "react";
import { DEFAULT_FEATURE_FLAGS, type FeatureFlags } from "@/config/features";
import { sanityFetch } from "@/lib/cms/sanityClient";

const FEATURE_FLAGS_QUERY = `*[_type == "featureFlags"][0]{
  visualTheme,
  showEyebrowBadges,
  naturalHeadingSizes,
  heroFocusMode,
  hideHeroImageOnMobile,
  classicAccentLines,
  wayLayout,
  backgroundMode,
  backgroundGlow,
  backgroundScrollsWithPage,
  showServiceAiChatbots,
  showServiceAiAnalytics,
  showServiceLms,
  showServiceTraining,
  showHeaderCta,
  showClientLogos,
  showCaseStudies,
  showFaq,
  floatingContactMode,
  floatingContactCompact,
  showRoiCalculator,
  enablePublicReviewForm,
  announcementText
}`;

export const getFeatureFlags = cache(async (): Promise<FeatureFlags> => {
  const remote = await sanityFetch<Partial<FeatureFlags>>(FEATURE_FLAGS_QUERY, {
    tags: ["featureFlags"],
    revalidate: 60,
  });

  if (!remote) {
    return DEFAULT_FEATURE_FLAGS;
  }

  return {
    visualTheme: remote.visualTheme ?? DEFAULT_FEATURE_FLAGS.visualTheme,
    showEyebrowBadges:
      remote.showEyebrowBadges ?? DEFAULT_FEATURE_FLAGS.showEyebrowBadges,
    naturalHeadingSizes:
      remote.naturalHeadingSizes ?? DEFAULT_FEATURE_FLAGS.naturalHeadingSizes,
    heroFocusMode: remote.heroFocusMode ?? DEFAULT_FEATURE_FLAGS.heroFocusMode,
    hideHeroImageOnMobile:
      remote.hideHeroImageOnMobile ?? DEFAULT_FEATURE_FLAGS.hideHeroImageOnMobile,
    classicAccentLines:
      remote.classicAccentLines ?? DEFAULT_FEATURE_FLAGS.classicAccentLines,
    wayLayout: remote.wayLayout ?? DEFAULT_FEATURE_FLAGS.wayLayout,
    backgroundMode: remote.backgroundMode ?? DEFAULT_FEATURE_FLAGS.backgroundMode,
    backgroundGlow: remote.backgroundGlow ?? DEFAULT_FEATURE_FLAGS.backgroundGlow,
    backgroundScrollsWithPage:
      remote.backgroundScrollsWithPage ??
      DEFAULT_FEATURE_FLAGS.backgroundScrollsWithPage,
    showServiceAiChatbots:
      remote.showServiceAiChatbots ?? DEFAULT_FEATURE_FLAGS.showServiceAiChatbots,
    showServiceAiAnalytics:
      remote.showServiceAiAnalytics ?? DEFAULT_FEATURE_FLAGS.showServiceAiAnalytics,
    showServiceLms: remote.showServiceLms ?? DEFAULT_FEATURE_FLAGS.showServiceLms,
    showServiceTraining:
      remote.showServiceTraining ?? DEFAULT_FEATURE_FLAGS.showServiceTraining,
    showHeaderCta: remote.showHeaderCta ?? DEFAULT_FEATURE_FLAGS.showHeaderCta,
    showClientLogos: remote.showClientLogos ?? DEFAULT_FEATURE_FLAGS.showClientLogos,
    showCaseStudies: remote.showCaseStudies ?? DEFAULT_FEATURE_FLAGS.showCaseStudies,
    showFaq: remote.showFaq ?? DEFAULT_FEATURE_FLAGS.showFaq,
    floatingContactMode:
      remote.floatingContactMode ?? DEFAULT_FEATURE_FLAGS.floatingContactMode,
    floatingContactCompact:
      remote.floatingContactCompact ?? DEFAULT_FEATURE_FLAGS.floatingContactCompact,
    showRoiCalculator: remote.showRoiCalculator ?? DEFAULT_FEATURE_FLAGS.showRoiCalculator,
    enablePublicReviewForm:
      remote.enablePublicReviewForm ?? DEFAULT_FEATURE_FLAGS.enablePublicReviewForm,
    announcementText: remote.announcementText,
  };
});
