"use client";

import React from "react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./experiments.module.scss";

export function CaseStudiesSection({ t }: { t: Dictionary["cases"] }) {
  const { flags } = useFeatureFlags();
  if (!flags.showCaseStudies) return null;

  return (
    <section className="section" id="cases">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2>{t.title}</h2>
            <p>{t.subtitle}</p>
          </div>
        </Reveal>

        <div className={s.casesGrid}>
          {t.items.map((item, idx) => (
            <Reveal key={item.niche} delay={idx * 0.08}>
              <div className={`card-surface ${s.caseCard}`}>
                <div className={s.caseNiche}>{item.niche}</div>
                <div className={s.caseTop}>
                  <div className={s.caseMetric}>{item.metric}</div>
                  <div className={s.casePeriod}>{item.period}</div>
                </div>
                <div className={`${s.caseDiff} ${s.before}`}>
                  <strong>{t.beforeLabel}</strong>
                  {item.before}
                </div>
                <div className={`${s.caseDiff} ${s.after}`}>
                  <strong>{t.afterLabel}</strong>
                  {item.after}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
