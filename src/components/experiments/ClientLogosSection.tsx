"use client";

import React from "react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import s from "./experiments.module.scss";

const CLIENTS = [
  "Sense Bank (Alfa-Bank)",
  "GSV",
  "UA-BRAINS",
  "Green Trading Agro",
  "Namana Bags",
  "Максима Метал Сервіс",
];

export function ClientLogosSection({ t }: { t: Dictionary["clientLogos"] }) {
  const { flags } = useFeatureFlags();
  if (!flags.showClientLogos) return null;

  return (
    <div className={s.logosBar}>
      <div className="container">
        <div className={s.logosLabel}>{t.label}</div>
        <div className={s.logosRow}>
          {CLIENTS.map((brand) => (
            <span key={brand} className={s.logoPill}>
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
