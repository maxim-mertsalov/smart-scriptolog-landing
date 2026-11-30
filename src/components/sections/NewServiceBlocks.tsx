"use client";

import React, { useState } from "react";
import {
  Bot,
  Brain,
  CheckCircle2,
  ExternalLink,
  Info,
  PlayCircle,
  Sparkles,
  Trophy,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import type { Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { ServicePricesConfig } from "@/types/cms";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { LeadModal } from "@/components/ui/LeadModal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./sections.module.scss";

interface NewServiceBlocksProps {
  lang: Locale;
  t: Dictionary["newServices"];
  modalDict: Dictionary["modal"];
  prices: ServicePricesConfig;
}

export function NewServiceBlocks({
  lang,
  t,
  modalDict,
  prices,
}: NewServiceBlocksProps) {
  const { flags } = useFeatureFlags();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("");
  const [customNote, setCustomNote] = useState<string | undefined>(undefined);

  function openOrderModal(serviceName: string, note?: string) {
    setSelectedService(serviceName);
    setCustomNote(note);
    setModalOpen(true);
  }

  function handleDemoLink(label: string, url?: string) {
    if (url && url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    // Placeholder behavior until Roman adds the real URL in Sanity Studio
    openOrderModal(label, t.demoPlaceholderNote);
  }

  const anyVisible =
    flags.showServiceAiChatbots ||
    flags.showServiceAiAnalytics ||
    flags.showServiceLms ||
    flags.showServiceTraining;

  if (!anyVisible) return null;

  return (
    <div id="services">
      {/* ============================================================
          BLOCK 1: AI Чат-Бот & ШІ Агенти
         ============================================================ */}
      {flags.showServiceAiChatbots && (
        <section className={s.serviceBlock} id="service-ai-chatbots">
          <div className="container">
            <Reveal>
              <div className={s.serviceFrame} data-theme-surface="frame">
                <div className={s.serviceTopBar}>
                  <div>
                    <Eyebrow>
                      <Bot size={14} />
                      <span>{t.aiChatbots.eyebrow}</span>
                    </Eyebrow>
                    <h2>{t.aiChatbots.title}</h2>
                    <p>{t.aiChatbots.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-accent"
                    onClick={() =>
                      handleDemoLink(t.aiChatbots.videoCta, prices.demoLinks.aiChatbotDemo)
                    }
                  >
                    <PlayCircle size={17} />
                    <span>{t.aiChatbots.videoCta}</span>
                  </button>
                </div>

                <div className={s.twoCol}>
                  {t.aiChatbots.tiers.map((tier) => {
                    const priceVal =
                      prices[tier.priceKey as keyof Pick<ServicePricesConfig, "aiChatbotStandard" | "aiChatbotProfi">] ||
                      "600$";
                    const isFeatured = "featured" in tier && Boolean(tier.featured);

                    return (
                      <div
                        key={tier.id}
                        className={`${s.botCard} ${isFeatured ? s.featured : ""}`}
                        data-theme-surface="subcard"
                      >
                        <div className={s.tierHeader}>
                          <span className={s.tierBadge}>{tier.badge}</span>
                          {isFeatured ? (
                            <Brain size={24} color="#4ade80" />
                          ) : (
                            <Bot size={24} color="#60a5fa" />
                          )}
                        </div>

                        <div className={s.bigPrice}>
                          <span>{t.aiChatbots.fromPrefix}</span>
                          {priceVal}
                        </div>

                        <div>
                          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>
                            {tier.headline}
                          </h3>
                          <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                            {tier.description}
                          </p>
                        </div>

                        <div>
                          <div
                            style={{
                              fontSize: "12px",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              color: "#5eead4",
                              marginBottom: "10px",
                              letterSpacing: "0.06em",
                            }}
                          >
                            {t.aiChatbots.capabilitiesTitle}
                          </div>
                          <ul className={s.checkList}>
                            {tier.features.map((feat) => (
                              <li key={feat}>
                                <CheckCircle2
                                  size={16}
                                  color="#4ade80"
                                  style={{ flexShrink: 0, marginTop: "3px" }}
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className={s.resultBox}>
                          <strong>{t.aiChatbots.resultLabel}:</strong> {tier.result}
                        </div>

                        <button
                          type="button"
                          className={`btn ${isFeatured ? "btn-primary" : "btn-secondary"}`}
                          style={{ width: "100%" }}
                          onClick={() =>
                            openOrderModal(`${t.aiChatbots.title} — ${tier.badge} (${priceVal})`)
                          }
                        >
                          {t.orderBtn}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ============================================================
          BLOCK 2: AI Транскрибація + ШІ Мовна Аналітика
         ============================================================ */}
      {flags.showServiceAiAnalytics && (
        <section className={s.serviceBlock} id="service-ai-analytics">
          <div className="container">
            <Reveal>
              <div className={s.serviceFrame} data-theme-surface="frame">
                <div className={s.serviceTopBar}>
                  <div>
                    <Eyebrow>
                      <Sparkles size={14} />
                      <span>{t.aiAnalytics.eyebrow}</span>
                    </Eyebrow>
                    <h2>{t.aiAnalytics.title}</h2>
                    <p>{t.aiAnalytics.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => openOrderModal(t.aiAnalytics.title)}
                  >
                    {t.calcBtn}
                  </button>
                </div>

                <div className={s.analyticsGrid}>
                  <div>
                    <h3
                      style={{
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#5eead4",
                        marginBottom: "14px",
                      }}
                    >
                      {t.aiAnalytics.leftTitle}
                    </h3>
                    <div className={s.moduleList}>
                      {t.aiAnalytics.items.map((item) => {
                        const demoUrl =
                          prices.demoLinks[
                            item.linkKey as keyof ServicePricesConfig["demoLinks"]
                          ];
                        return (
                          <div key={item.id} className={s.moduleItem} data-theme-surface="subcard">
                            <div>
                              <h3>{item.title}</h3>
                              <p>{item.description}</p>
                            </div>
                            <button
                              type="button"
                              className="btn btn-outline-accent"
                              style={{ padding: "8px 12px", fontSize: "12.5px", flexShrink: 0 }}
                              onClick={() => handleDemoLink(item.title, demoUrl)}
                            >
                              <span>{t.demoBtn}</span>
                              <ExternalLink size={13} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className={s.benefitsPanel} data-theme-surface="subcard">
                    <h3>{t.aiAnalytics.rightTitle}</h3>
                    {t.aiAnalytics.benefits.map((b) => (
                      <div key={b.title} className={s.benefitRow}>
                        <div className={s.metricPill}>{b.metric}</div>
                        <div>
                          <strong>{b.title}</strong>
                          <span>{b.desc}</span>
                        </div>
                      </div>
                    ))}
                    <div className={s.priceNote}>
                      <Info size={16} color="#5eead4" style={{ flexShrink: 0 }} />
                      <span>{t.aiAnalytics.priceNote}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ============================================================
          BLOCK 3: Система Адаптації та База Знань | LMS
         ============================================================ */}
      {flags.showServiceLms && (
        <section className={s.serviceBlock} id="service-lms">
          <div className="container">
            <Reveal>
              <div className={s.serviceFrame} data-theme-surface="frame">
                <div className={s.serviceTopBar}>
                  <div>
                    <Eyebrow>
                      <BookOpen size={14} />
                      <span>{t.lms.eyebrow}</span>
                    </Eyebrow>
                    <h2>{t.lms.title}</h2>
                    <p>{t.lms.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => openOrderModal(t.lms.title)}
                  >
                    {t.calcBtn}
                  </button>
                </div>

                <div className={s.twoCol}>
                  <div>
                    <h3
                      style={{
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#5eead4",
                        marginBottom: "14px",
                      }}
                    >
                      {t.lms.processTitle}
                    </h3>
                    <div className={s.lmsSteps}>
                      {t.lms.steps.map((step) => (
                        <div key={step.num} className={s.lmsStep} data-theme-surface="subcard">
                          <div className={s.lmsNum}>{step.num}</div>
                          <div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={s.benefitsPanel} data-theme-surface="subcard">
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <Trophy size={20} color="#4ade80" />
                      <h3 style={{ margin: 0 }}>{t.lms.resultsTitle}</h3>
                    </div>
                    {t.lms.results.map((res) => (
                      <div key={res.title} className={s.benefitRow} style={{ alignItems: "flex-start" }}>
                        <CheckCircle2
                          size={19}
                          color="#4ade80"
                          style={{ flexShrink: 0, marginTop: "2px" }}
                        />
                        <div>
                          <strong>{res.title}</strong>
                          <span>{res.desc}</span>
                        </div>
                      </div>
                    ))}
                    <div className={s.priceNote}>
                      <Info size={16} color="#5eead4" style={{ flexShrink: 0 }} />
                      <span>{t.lms.priceNote}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ============================================================
          BLOCK 4: Навчання для Підвищення Ефективності
         ============================================================ */}
      {flags.showServiceTraining && (
        <section className={s.serviceBlock} id="service-training">
          <div className="container">
            <Reveal>
              <div className={s.serviceFrame} data-theme-surface="frame">
                <div className={s.serviceTopBar}>
                  <div>
                    <Eyebrow>
                      <GraduationCap size={14} />
                      <span>{t.training.eyebrow}</span>
                    </Eyebrow>
                    <h2>{t.training.title}</h2>
                    <p>{t.training.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-accent"
                    onClick={() =>
                      handleDemoLink(t.training.topicsCta, prices.demoLinks.trainingTopics)
                    }
                  >
                    <ExternalLink size={15} />
                    <span>{t.training.topicsCta}</span>
                  </button>
                </div>

                <div className={s.trainingGrid}>
                  <div>
                    {/* 1-on-1 Consultation Banner */}
                    <div className={s.consultBanner}>
                      <div className={s.consultTop}>
                        <h3>{t.training.consultTitle}</h3>
                        <div className={s.bigPrice} style={{ fontSize: "28px" }}>
                          {prices.trainingConsultationHour}
                          <span style={{ marginLeft: "6px", marginRight: 0 }}>
                            {t.training.perHour}
                          </span>
                        </div>
                      </div>
                      <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "14px" }}>
                        {t.training.consultDesc}
                      </p>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() =>
                          openOrderModal(
                            `${t.training.consultTitle} (${prices.trainingConsultationHour}${t.training.perHour})`
                          )
                        }
                      >
                        {t.orderBtn}
                      </button>
                    </div>

                    {/* 2x2 Group Packages */}
                    <div className={s.packagesGrid}>
                      {t.training.packages.map((pkg) => {
                        const pkgPrice =
                          prices[
                            pkg.priceKey as keyof Pick<
                              ServicePricesConfig,
                              | "trainingOnline4h"
                              | "trainingOffline4h"
                              | "trainingOnline8h"
                              | "trainingOffline8h"
                            >
                          ] || "";
                        return (
                          <div key={pkg.id} className={s.packageCard} data-theme-surface="subcard">
                            <div className={s.pkgPrice}>{pkgPrice}</div>
                            <div className={s.pkgDuration}>{pkg.duration}</div>
                            <p>{pkg.desc}</p>
                            <button
                              type="button"
                              className="btn btn-secondary"
                              style={{ marginTop: "auto", padding: "9px 14px", fontSize: "13px" }}
                              onClick={() =>
                                openOrderModal(`${t.training.title}: ${pkg.duration} (${pkgPrice})`)
                              }
                            >
                              {t.orderBtn}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Goals + Process + Result Sidebar */}
                  <div className={s.trainingSidebar}>
                    <div className={s.sideCard} data-theme-surface="subcard">
                      <h3>{t.training.goalsTitle}</h3>
                      <ul className={s.checkList}>
                        {t.training.goals.map((g) => (
                          <li key={g}>
                            <CheckCircle2
                              size={16}
                              color="#4ade80"
                              style={{ flexShrink: 0, marginTop: "3px" }}
                            />
                            <span>{g}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={s.sideCard} data-theme-surface="subcard">
                      <h3>{t.training.processTitle}</h3>
                      <ol
                        style={{
                          paddingLeft: "18px",
                          display: "grid",
                          gap: "8px",
                          fontSize: "14px",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {t.training.process.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className={s.resultBox}>
                      <strong>{t.aiChatbots.resultLabel}:</strong> {t.training.result}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        lang={lang}
        t={modalDict}
        source="service"
        serviceOrPlan={selectedService}
        customNote={customNote}
      />
    </div>
  );
}
