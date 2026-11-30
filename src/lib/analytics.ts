"use client";

import { sendGAEvent } from "@next/third-parties/google";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

/**
 * Sends GA4 events safely without leaking PII (never pass names, phones, or emails).
 */
export function trackEvent(eventName: string, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;
  try {
    sendGAEvent("event", eventName, params);
  } catch {
    // Ignore analytics errors so UX is never disrupted
  }
}
