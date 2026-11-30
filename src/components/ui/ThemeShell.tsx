"use client";

import React from "react";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";

/**
 * Applies `data-visual-theme="modern" | "classic"` cleanly to the app shell
 * so switching between Modern and Classic block styles works seamlessly via CSS
 * without duplicating section JSX.
 */
export function ThemeShell({ children }: { children: React.ReactNode }) {
  const { flags } = useFeatureFlags();
  return (
    <div className="theme-shell" data-visual-theme={flags.visualTheme}>
      {children}
    </div>
  );
}
