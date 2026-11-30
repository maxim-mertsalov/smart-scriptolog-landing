export type BackgroundMode = "network" | "grid" | "off";

export interface FeatureFlags {
  /** Interactive background mode behind page content */
  backgroundMode: BackgroundMode;
  /** Toggle each of the 4 new service blocks independently in real time */
  showServiceAiChatbots: boolean;
  showServiceAiAnalytics: boolean;
  showServiceLms: boolean;
  showServiceTraining: boolean;
  /** Conversion / competitor improvement blocks (controllable live from Sanity & Dev Panel) */
  showHeaderCta: boolean;
  showClientLogos: boolean;
  showCaseStudies: boolean;
  showFaq: boolean;
  showFloatingTelegram: boolean;
  showRoiCalculator: boolean;
  /** Public review submission form on /reviews */
  enablePublicReviewForm: boolean;
  /** Optional announcement bar text (empty = hidden) */
  announcementText?: {
    uk?: string;
    ru?: string;
    en?: string;
  };
}

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  backgroundMode: "network",
  showServiceAiChatbots: true,
  showServiceAiAnalytics: true,
  showServiceLms: true,
  showServiceTraining: true,
  showHeaderCta: true,
  showClientLogos: true,
  showCaseStudies: true,
  showFaq: true,
  showFloatingTelegram: true,
  showRoiCalculator: true,
  enablePublicReviewForm: true,
};
