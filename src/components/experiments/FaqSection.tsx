"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./experiments.module.scss";

export function FaqSection({ t }: { t: Dictionary["faq"] }) {
  const { flags } = useFeatureFlags();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!flags.showFaq) return null;

  return (
    <section className="section" id="faq">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2>{t.title}</h2>
          </div>
        </Reveal>

        <div className={s.faqList}>
          {t.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={`${s.faqItem} ${isOpen ? s.open : ""}`}>
                <button
                  type="button"
                  className={s.faqTrigger}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={20}
                    color="#4ade80"
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                    }}
                  />
                </button>
                {isOpen && <div className={s.faqAnswer}>{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
