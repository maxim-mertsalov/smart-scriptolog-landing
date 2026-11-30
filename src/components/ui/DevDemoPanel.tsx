"use client";

import React, { useState } from "react";
import { SlidersHorizontal, X, RotateCcw, Sparkles } from "lucide-react";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import type { BackgroundMode, FeatureFlags } from "@/config/features";

interface DevDemoPanelProps {
  enabled: boolean;
}

const TOGGLE_ITEMS: Array<{ key: keyof FeatureFlags; label: string; group: "services" | "experiments" }> = [
  { key: "showServiceAiChatbots", label: "Блок: AI Чат-боты", group: "services" },
  { key: "showServiceAiAnalytics", label: "Блок: AI Мовная аналитика", group: "services" },
  { key: "showServiceLms", label: "Блок: LMS и Адаптация", group: "services" },
  { key: "showServiceTraining", label: "Блок: Обучение", group: "services" },
  { key: "showHeaderCta", label: "Кнопка CTA в шапке", group: "experiments" },
  { key: "showClientLogos", label: "Полоса логотипов клиентов", group: "experiments" },
  { key: "showCaseStudies", label: "Кейсы До/После", group: "experiments" },
  { key: "showRoiCalculator", label: "Калькулятор ROI", group: "experiments" },
  { key: "showFaq", label: "Блок FAQ", group: "experiments" },
  { key: "showFloatingTelegram", label: "Плавающий Telegram", group: "experiments" },
  { key: "enablePublicReviewForm", label: "Форма добавления отзыва", group: "experiments" },
];

export function DevDemoPanel({ enabled }: DevDemoPanelProps) {
  const [open, setOpen] = useState(false);
  const { flags, hasLocalOverrides, setFlag, setBackgroundMode, resetOverrides } =
    useFeatureFlags();

  if (!enabled) return null;

  const bgModes: Array<{ value: BackgroundMode; label: string }> = [
    { value: "network", label: "Паутина" },
    { value: "grid", label: "Сетка" },
    { value: "off", label: "Выкл" },
  ];

  return (
    <div style={{ position: "fixed", bottom: "18px", left: "18px", zIndex: 1100 }}>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 14px",
            borderRadius: "999px",
            background: "rgba(10, 22, 54, 0.92)",
            border: "1px solid rgba(74, 222, 128, 0.45)",
            color: "#e2f7ec",
            fontSize: "13px",
            fontWeight: 600,
            boxShadow: "0 10px 28px rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(8px)",
          }}
        >
          <SlidersHorizontal size={15} color="#4ade80" />
          <span>Demo Controls</span>
        </button>
      ) : (
        <div
          style={{
            width: "310px",
            maxHeight: "76vh",
            overflowY: "auto",
            background: "rgba(7, 16, 42, 0.96)",
            border: "1px solid rgba(74, 222, 128, 0.35)",
            borderRadius: "16px",
            padding: "16px",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, fontSize: "14px" }}>
              <Sparkles size={15} color="#4ade80" />
              <span>Панель демо (Dev)</span>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              {hasLocalOverrides && (
                <button
                  type="button"
                  onClick={resetOverrides}
                  title="Сбросить локальные изменения"
                  style={{
                    padding: "5px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.08)",
                    color: "#cbd5e1",
                  }}
                >
                  <RotateCcw size={14} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close demo panel"
                style={{
                  padding: "5px",
                  borderRadius: "8px",
                  background: "rgba(255,255,255,0.08)",
                  color: "#cbd5e1",
                }}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div style={{ marginBottom: "14px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#8da2c6", textTransform: "uppercase", marginBottom: "8px" }}>
              Интерактивный фон
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
              {bgModes.map((m) => {
                const active = flags.backgroundMode === m.value;
                return (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setBackgroundMode(m.value)}
                    style={{
                      padding: "7px 8px",
                      borderRadius: "8px",
                      fontSize: "12px",
                      fontWeight: 600,
                      border: active
                        ? "1px solid #34d399"
                        : "1px solid rgba(255,255,255,0.12)",
                      background: active ? "rgba(35, 128, 72, 0.35)" : "rgba(255,255,255,0.04)",
                      color: active ? "#ffffff" : "#a8b5cf",
                    }}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "grid", gap: "8px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#8da2c6", textTransform: "uppercase" }}>
              Переключатели блоков
            </div>
            {TOGGLE_ITEMS.map((item) => {
              const checked = Boolean(flags[item.key]);
              return (
                <label
                  key={item.key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                    fontSize: "13px",
                    color: checked ? "#f1f5f9" : "#7b8ba8",
                    padding: "6px 8px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.03)",
                    cursor: "pointer",
                  }}
                >
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setFlag(item.key, e.target.checked as never)}
                    style={{ accentColor: "#2ea85f", width: "16px", height: "16px" }}
                  />
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
