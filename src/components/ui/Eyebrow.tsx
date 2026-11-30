"use client";

import React from "react";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";

interface EyebrowProps {
  children: React.ReactNode;
  forceShow?: boolean;
}

/**
 * Reusable section eyebrow tag pill.
 * Controlled live from Sanity Studio & DevDemoPanel via `showEyebrowBadges`.
 */
export function Eyebrow({ children, forceShow = false }: EyebrowProps) {
  const { flags } = useFeatureFlags();
  if (!forceShow && !flags.showEyebrowBadges) return null;

  return <span className="eyebrow">{children}</span>;
}
