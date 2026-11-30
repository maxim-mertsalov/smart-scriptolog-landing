export type BackgroundMode = "network" | "grid" | "off";
export type VisualTheme = "modern" | "classic";
export type WayLayout = "cards" | "snake";
export type FloatingContactMode = "multichat" | "telegram" | "off";

export interface FeatureFlags {
  /** Global visual theme: modern cards vs classic clean/no-fill look */
  visualTheme: VisualTheme;
  /** Toggle eyebrow tag pills above section headings */
  showEyebrowBadges: boolean;
  /** Client journey layout: modern 3x3 cards vs classic S-curve snake */
  wayLayout: WayLayout;
  /** Interactive background mode behind page content */
  backgroundMode: BackgroundMode;
  /** Toggle soft green glow under cursor independently from network/grid */
  backgroundGlow: boolean;
  /** Toggle each of the 4 new service blocks independently in real time */
  showServiceAiChatbots: boolean;
  showServiceAiAnalytics: boolean;
  showServiceLms: boolean;
  showServiceTraining: boolean;
  /** Conversion / competitor improvement blocks */
  showHeaderCta: boolean;
  showClientLogos: boolean;
  showCaseStudies: boolean;
  showFaq: boolean;
  floatingContactMode: FloatingContactMode;
  showRoiCalculator: boolean;
  /** Show "Leave a review" button inside the public reviews section (dedicated /reviews/leave always works) */
  enablePublicReviewForm: boolean;
  /** Optional announcement bar text (empty = hidden) */
  announcementText?: {
    uk?: string;
    ru?: string;
    en?: string;
  };
}

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  visualTheme: "modern",
  showEyebrowBadges: true,
  wayLayout: "cards",
  backgroundMode: "network",
  backgroundGlow: true,
  showServiceAiChatbots: true,
  showServiceAiAnalytics: true,
  showServiceLms: true,
  showServiceTraining: true,
  showHeaderCta: true,
  showClientLogos: true,
  showCaseStudies: true,
  showFaq: true,
  floatingContactMode: "multichat",
  showRoiCalculator: true,
  enablePublicReviewForm: false,
};
