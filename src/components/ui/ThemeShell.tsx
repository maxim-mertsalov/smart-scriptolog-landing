"use client";

import React from "react";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";

export function ThemeShell({ children }: { children: React.ReactNode }) {
  const { flags } = useFeatureFlags();
  return (
    <div
      className="theme-shell"
      data-visual-theme={flags.visualTheme}
      data-heading-scale={flags.naturalHeadingSizes ? "modern" : "classic"}
      data-hero-focus={flags.heroFocusMode ? "true" : "false"}
      data-hide-hero-img-mobile={flags.hideHeroImageOnMobile ? "true" : "false"}
      data-classic-lines={flags.classicAccentLines ? "true" : "false"}
    >
      {children}
    </div>
  );
}
