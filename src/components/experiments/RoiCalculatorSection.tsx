"use client";

import React, { useState } from "react";
import { Calculator } from "lucide-react";
import type { Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { LeadModal } from "@/components/ui/LeadModal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./experiments.module.scss";

interface RoiCalculatorSectionProps {
  lang: Locale;
  t: Dictionary["roi"];
  modalDict: Dictionary["modal"];
}

export function RoiCalculatorSection({ lang, t, modalDict }: RoiCalculatorSectionProps) {
  const { flags } = useFeatureFlags();
  const [managers, setManagers] = useState(5);
  const [leadsPerManager, setLeadsPerManager] = useState(120);
  const [avgCheck, setAvgCheck] = useState(350);
  const [conversion, setConversion] = useState(12);
  const [modalOpen, setModalOpen] = useState(false);

  if (!flags.showRoiCalculator) return null;

  const totalLeads = managers * leadsPerManager;
  const currentMonthly = Math.round(totalLeads * (conversion / 100) * avgCheck);
  // Conservative +20% relative uplift in conversion rate
  const monthlyGain = Math.round(currentMonthly * 0.2);
  const yearlyGain = monthlyGain * 12;

  const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

  return (
    <section className="section" id="roi">
      <div className="container">
        <Reveal>
          <div className={s.roiBox} data-theme-surface="frame">
            <div className="section-header" style={{ marginBottom: "32px" }}>
              <Eyebrow>
                <Calculator size={14} />
                <span>{t.eyebrow}</span>
              </Eyebrow>
              <h2>{t.title}</h2>
              <p>{t.subtitle}</p>
            </div>

            <div className={s.roiGrid}>
              <div className={s.sliders}>
                <div className={s.sliderRow}>
                  <label htmlFor="roi-managers">
                    <span>{t.managersLabel}</span>
                    <strong>{managers}</strong>
                  </label>
                  <input
                    id="roi-managers"
                    type="range"
                    min={1}
                    max={40}
                    value={managers}
                    onChange={(e) => setManagers(Number(e.target.value))}
                  />
                </div>

                <div className={s.sliderRow}>
                  <label htmlFor="roi-leads">
                    <span>{t.leadsLabel}</span>
                    <strong>{leadsPerManager}</strong>
                  </label>
                  <input
                    id="roi-leads"
                    type="range"
                    min={20}
                    max={500}
                    step={10}
                    value={leadsPerManager}
                    onChange={(e) => setLeadsPerManager(Number(e.target.value))}
                  />
                </div>

                <div className={s.sliderRow}>
                  <label htmlFor="roi-check">
                    <span>{t.checkLabel}</span>
                    <strong>${avgCheck}</strong>
                  </label>
                  <input
                    id="roi-check"
                    type="range"
                    min={50}
                    max={5000}
                    step={50}
                    value={avgCheck}
                    onChange={(e) => setAvgCheck(Number(e.target.value))}
                  />
                </div>

                <div className={s.sliderRow}>
                  <label htmlFor="roi-conv">
                    <span>{t.conversionLabel}</span>
                    <strong>{conversion}%</strong>
                  </label>
                  <input
                    id="roi-conv"
                    type="range"
                    min={2}
                    max={50}
                    value={conversion}
                    onChange={(e) => setConversion(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className={s.roiSummary}>
                <div className={s.roiRow}>
                  <span>{t.currentRevenue}</span>
                  <strong>{fmt(currentMonthly)}</strong>
                </div>
                <div className={`${s.roiRow} ${s.highlight}`}>
                  <span>{t.potentialGain}</span>
                  <strong>+{fmt(monthlyGain)}</strong>
                </div>
                <div className={s.roiRow}>
                  <span>{t.yearlyGain}</span>
                  <strong style={{ color: "#5eead4" }}>+{fmt(yearlyGain)}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: "100%", marginTop: "6px" }}
                  onClick={() => setModalOpen(true)}
                >
                  {t.cta}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        lang={lang}
        t={modalDict}
        source="roi"
        serviceOrPlan={`ROI Audit (${managers} mgr, +${fmt(monthlyGain)}/mo potential)`}
      />
    </section>
  );
}
