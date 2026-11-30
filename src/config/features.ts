export type BackgroundMode = "network" | "grid" | "off";
export type VisualTheme = "modern" | "classic";
export type WayLayout = "cards" | "snake";
export type FloatingContactMode = "multichat" | "telegram" | "off";

export interface FeatureFlags {
  /** Global visual theme: modern cards vs classic clean/no-fill look */
  visualTheme: VisualTheme;
  /** Toggle eyebrow tag pills above section headings */
  showEyebrowBadges: boolean;
  /** Modern responsive large headings (true) vs original classic heading sizes 30px/22px (false) */
  naturalHeadingSizes: boolean;
  /** Add generous top & bottom focus padding to the Hero block on homepage */
  heroFocusMode: boolean;
  /** Hide the Hero photo on mobile viewports (<960px) */
  hideHeroImageOnMobile: boolean;
  /** Toggle green vertical left accent lines in Classic visual mode */
  classicAccentLines: boolean;
  /** Client journey layout: modern 3x3 cards vs classic S-curve snake */
  wayLayout: WayLayout;
  /** Interactive background mode behind page content */
  backgroundMode: BackgroundMode;
  /** Toggle soft green glow under cursor independently from network/grid */
  backgroundGlow: boolean;
  /** Scroll the interactive background smoothly together with page scroll */
  backgroundScrollsWithPage: boolean;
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
  /** Show floating contact trigger as compact icon-only button without text */
  floatingContactCompact: boolean;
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
  naturalHeadingSizes: true,
  heroFocusMode: false,
  hideHeroImageOnMobile: false,
  classicAccentLines: false,
  wayLayout: "cards",
  backgroundMode: "network",
  backgroundGlow: true,
  backgroundScrollsWithPage: false,
  showServiceAiChatbots: true,
  showServiceAiAnalytics: true,
  showServiceLms: true,
  showServiceTraining: true,
  showHeaderCta: true,
  showClientLogos: true,
  showCaseStudies: true,
  showFaq: true,
  floatingContactMode: "multichat",
  floatingContactCompact: true,
  showRoiCalculator: true,
  enablePublicReviewForm: false,
};
