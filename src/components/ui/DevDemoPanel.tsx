"use client";

import React, { useState } from "react";
import { SlidersHorizontal, X, RotateCcw, Sparkles } from "lucide-react";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import type {
  BackgroundMode,
  FeatureFlags,
  FloatingContactMode,
  VisualTheme,
  WayLayout,
} from "@/config/features";

interface DevDemoPanelProps {
  enabled: boolean;
}

const TOGGLE_ITEMS: Array<{ key: keyof FeatureFlags; label: string }> = [
  { key: "backgroundGlow", label: "Свечение под курсором" },
  { key: "backgroundScrollsWithPage", label: "Фон листается со страницей" },
  { key: "showEyebrowBadges", label: "Теги над заголовками" },
  { key: "naturalHeadingSizes", label: "Современные размеры заголовков" },
  { key: "heroFocusMode", label: "Центрировать 1-й блок (Hero)" },
  { key: "hideHeroImageOnMobile", label: "Скрывать фото в Hero на телефоне" },
  { key: "classicAccentLines", label: "Зелёные линии слева (старый стиль)" },
  { key: "floatingContactCompact", label: "Кнопка связи: только иконка" },
  { key: "showServiceAiChatbots", label: "Блок: AI Чат-боты" },
  { key: "showServiceAiAnalytics", label: "Блок: AI Мовная аналитика" },
  { key: "showServiceLms", label: "Блок: LMS и Адаптация" },
  { key: "showServiceTraining", label: "Блок: Обучение" },
  { key: "showHeaderCta", label: "Кнопка CTA в шапке" },
  { key: "showClientLogos", label: "Полоса клиентов" },
  { key: "showCaseStudies", label: "Кейсы До/После" },
  { key: "showRoiCalculator", label: "Калькулятор ROI" },
  { key: "showFaq", label: "Блок FAQ" },
  { key: "enablePublicReviewForm", label: "Кнопка «Оставить отзыв» в блоке" },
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

  const themeModes: Array<{ value: VisualTheme; label: string }> = [
    { value: "modern", label: "Новый стиль" },
    { value: "classic", label: "Старый стиль" },
  ];

  const wayModes: Array<{ value: WayLayout; label: string }> = [
    { value: "cards", label: "Карточки" },
    { value: "snake", label: "Змейка" },
  ];

  const contactModes: Array<{ value: FloatingContactMode; label: string }> = [
    { value: "multichat", label: "Мульти" },
    { value: "telegram", label: "Telegram" },
    { value: "off", label: "Выкл" },
  ];

  function applyThemePreset(theme: VisualTheme) {
    setFlag("visualTheme", theme);
    if (theme === "classic") {
      setFlag("showEyebrowBadges", false);
      setFlag("naturalHeadingSizes", false);
      setFlag("classicAccentLines", false);
      setFlag("wayLayout", "snake");
    } else {
      setFlag("showEyebrowBadges", true);
      setFlag("naturalHeadingSizes", true);
      setFlag("wayLayout", "cards");
    }
  }

  const segBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: "7px 8px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: 600,
    border: active ? "1px solid #34d399" : "1px solid rgba(255,255,255,0.12)",
    background: active ? "rgba(35, 128, 72, 0.35)" : "rgba(255,255,255,0.04)",
    color: active ? "#ffffff" : "#a8b5cf",
  });

  const labelStyle: React.CSSProperties = {
    fontSize: "11px",
    fontWeight: 700,
    color: "#8da2c6",
    textTransform: "uppercase",
    marginBottom: "6px",
  };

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
            width: "328px",
            maxHeight: "80vh",
            overflowY: "auto",
            background: "rgba(7, 16, 42, 0.97)",
            border: "1px solid rgba(74, 222, 128, 0.35)",
            borderRadius: "16px",
            padding: "16px",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65)",
            backdropFilter: "blur(12px)",
            display: "grid",
            gap: "14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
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

          {/* Preset: Modern vs Classic style */}
          <div>
            <div style={labelStyle}>Стиль оформления блоков</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
              {themeModes.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => applyThemePreset(m.value)}
                  style={segBtnStyle(flags.visualTheme === m.value)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Way Layout */}
          <div>
            <div style={labelStyle}>«Шлях клієнта»</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
              {wayModes.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setFlag("wayLayout", m.value)}
                  style={segBtnStyle(flags.wayLayout === m.value)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Background */}
          <div>
            <div style={labelStyle}>Интерактивный фон</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
              {bgModes.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setBackgroundMode(m.value)}
                  style={segBtnStyle(flags.backgroundMode === m.value)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Floating Contact Button Mode */}
          <div>
            <div style={labelStyle}>Плавающая кнопка связи</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
              {contactModes.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setFlag("floatingContactMode", m.value)}
                  style={segBtnStyle(flags.floatingContactMode === m.value)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Granular toggles */}
          <div style={{ display: "grid", gap: "7px" }}>
            <div style={labelStyle}>Тонкие переключатели</div>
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
                    fontSize: "12.5px",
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
