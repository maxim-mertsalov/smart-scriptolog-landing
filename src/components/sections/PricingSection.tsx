"use client";

import React, { useState } from "react";
import { Check, Minus } from "lucide-react";
import type { Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { PricingTier } from "@/types/cms";
import { LeadModal } from "@/components/ui/LeadModal";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./sections.module.scss";

interface PricingSectionProps {
  lang: Locale;
  t: Dictionary["pricing"];
  modalDict: Dictionary["modal"];
  plans: PricingTier[];
}

export function PricingSection({ lang, t, modalDict, plans }: PricingSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activePlan, setActivePlan] = useState("");

  function openPlan(planName: string) {
    setActivePlan(planName);
    setModalOpen(true);
  }

  return (
    <section className="section" id="price">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2>{t.h1}</h2>
            <p>{t.p}</p>
          </div>
        </Reveal>

        <div className={s.pricingGrid}>
          {plans.map((plan, idx) => {
            const features = plan.features[lang] || plan.features.uk || [];
            const description = plan.description[lang] || plan.description.uk || "";

            return (
              <Reveal key={plan.id} delay={idx * 0.08}>
                <div
                  className={`${s.priceCard} ${plan.isPopular ? s.popular : ""}`}
                  data-theme-surface="price-card"
                >
                  {plan.isPopular && <span className={s.popularBadge}>{t.markBest}</span>}

                  <h3 style={{ fontSize: "22px", fontWeight: 700 }}>{plan.name}</h3>
                  {plan.oldPrice > plan.price && (
                    <div className={s.oldPrice}>
                      {plan.oldPrice}
                      {plan.currency}
                    </div>
                  )}
                  <div className={s.currentPrice}>
                    {plan.price}
                    {plan.currency}
                  </div>

                  <button
                    type="button"
                    className={`btn ${plan.isPopular ? "btn-primary" : "btn-secondary"}`}
                    style={{ width: "100%" }}
                    onClick={() => openPlan(`${plan.name} (${plan.price}${plan.currency})`)}
                  >
                    {t.btn}
                  </button>

                  <p className={s.planDesc}>{description}</p>

                  <ul className={s.planFeatures}>
                    {features.map((feat, featIdx) => {
                      const included = featIdx < plan.includedCount;
                      return (
                        <li key={feat} className={included ? "" : s.excluded}>
                          {included ? (
                            <Check
                              size={16}
                              color="#4ade80"
                              style={{ flexShrink: 0, marginTop: "3px" }}
                            />
                          ) : (
                            <Minus
                              size={16}
                              color="#64748b"
                              style={{ flexShrink: 0, marginTop: "3px" }}
                            />
                          )}
                          <span>{feat}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        lang={lang}
        t={modalDict}
        source="pricing"
        serviceOrPlan={activePlan}
      />
    </section>
  );
}
