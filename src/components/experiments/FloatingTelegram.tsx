"use client";

import React from "react";
import { Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { trackEvent } from "@/lib/analytics";
import s from "./experiments.module.scss";

export function FloatingTelegram({ label }: { label: string }) {
  const { flags } = useFeatureFlags();
  if (!flags.showFloatingTelegram) return null;

  return (
    <a
      href={siteConfig.contacts.telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={s.floatingTg}
      onClick={() => trackEvent("telegram_floating_click")}
    >
      <Send size={18} />
      <span>{label}</span>
    </a>
  );
}
