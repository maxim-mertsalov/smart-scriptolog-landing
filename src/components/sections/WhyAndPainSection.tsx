"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  Factory,
  ShoppingBag,
  Headphones,
  Landmark,
  TrendingDown,
  MessageSquareOff,
  PhoneMissed,
  TimerOff,
  FilterX,
  UserPlus,
  BarChart2,
  BatteryLow,
} from "lucide-react";
import { localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { m } from "motion/react";
import s from "./sections.module.scss";

interface WhyAndPainSectionProps {
  lang: Locale;
  why: Dictionary["why"];
  whywe: Dictionary["whywe"];
  way: Dictionary["way"];
  whyelems: Dictionary["whyelems"];
}

const INDUSTRY_ICONS = [Factory, ShoppingBag, Headphones, Landmark];
const PAIN_ICONS = [
  TrendingDown,
  MessageSquareOff,
  PhoneMissed,
  TimerOff,
  FilterX,
  UserPlus,
  BarChart2,
  BatteryLow,
];

/**
 * Desktop visual order for classic S-curve snake (1->2->3 / 6<-5<-4 / 7->8->9)
 * while preserving clean semantic 1..9 DOM order for SEO and screen readers!
 */
const SNAKE_DESKTOP_ORDER: Record<number, number> = {
  1: 1,
  2: 2,
  3: 3,
  4: 6,
  5: 5,
  6: 4,
  7: 7,
  8: 8,
  9: 9,
};

export function WhyAndPainSection({
  lang,
  why,
  whywe,
  way,
  whyelems,
}: WhyAndPainSectionProps) {
  const { flags } = useFeatureFlags();

  return (
    <>
      {/* Who needs sales scripts */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2>{why.h1}</h2>
              <p>{why.desc}</p>
            </div>
          </Reveal>

          <div className={s.grid4}>
            {why.cards.map((card, i) => {
              const Icon = INDUSTRY_ICONS[i % INDUSTRY_ICONS.length];
              return (
                <Reveal key={card.id} delay={i * 0.06}>
                  <div className={`card-surface ${s.iconCard}`}>
                    <div className={s.iconBox}>
                      <Icon size={25} color="#4ade80" strokeWidth={1.85} />
                    </div>
                    <h3>{card.h}</h3>
                    <p>{card.p}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <Link href={localizePath(lang, "/consultation")} className="btn btn-primary">
              <span>{why.btn}</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Pain Points ("If in your company") */}
      <section className="section" id="whywe">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2>{whywe.h}</h2>
            </div>
          </Reveal>

          <div className={s.painGrid}>
            {whywe.cards.map((card, i) => {
              const Icon = PAIN_ICONS[i % PAIN_ICONS.length];
              return (
                <Reveal key={card.id} delay={i * 0.04}>
                  <div className={`card-surface ${s.painCard}`}>
                    <div className={s.iconBox}>
                      <Icon size={22} color="#5eead4" strokeWidth={1.85} />
                    </div>
                    <p>{card.h}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Journey: supports BOTH Modern Cards AND Classic S-Curve Snake! */}
      <section className="section" id="way">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2>{way.h1}</h2>
              <p>{way.subtitle}</p>
            </div>
          </Reveal>

          {flags.wayLayout === "snake" ? (
            <div className={s.snakeGrid}>
              {way.steps.map((step) => {
                const n = step.id;
                const isRow1Arrow = n === 1 || n === 2;
                const isRow2LeftArrow = n === 4 || n === 5;
                const isRow3Arrow = n === 7 || n === 8;
                const isTurnDown = n === 3 || n === 6;

                return (
                  <m.div
                    key={n}
                    className={s.snakeNode}
                    data-theme-surface="snake-node"
                    style={{ "--snake-order": SNAKE_DESKTOP_ORDER[n] ?? n } as React.CSSProperties}
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: (n - 1) * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className={s.snakeCircle}>{n}</div>
                    <p className={s.snakeText}>{step.h}</p>

                    {(isRow1Arrow || isRow3Arrow) && (
                      <span className={`${s.snakeArrow} ${s.arrowRight}`} aria-hidden="true">
                        <ArrowRight size={18} />
                      </span>
                    )}
                    {isRow2LeftArrow && (
                      <span className={`${s.snakeArrow} ${s.arrowLeft}`} aria-hidden="true">
                        <ArrowLeft size={18} />
                      </span>
                    )}
                    {isTurnDown && (
                      <span className={`${s.snakeArrow} ${s.arrowDown}`} aria-hidden="true">
                        <ArrowDown size={18} />
                      </span>
                    )}
                  </m.div>
                );
              })}
            </div>
          ) : (
            <div className={s.stepsGrid}>
              {way.steps.map((step, i) => (
                <Reveal key={step.id} delay={i * 0.04}>
                  <div className={`card-surface ${s.stepCard}`}>
                    <span className={s.stepNum}>{String(step.id).padStart(2, "0")}</span>
                    <p>{step.h}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3 Value Showcase Blocks */}
      <section className="section">
        <div className="container">
          <div className={s.showcaseList}>
            {whyelems.map((item, idx) => (
              <Reveal key={item.h} delay={0.05}>
                <div
                  className={`card-surface ${s.showcaseRow} ${
                    idx % 2 === 1 ? s.reversed : ""
                  }`}
                >
                  <div className={s.showcaseText}>
                    <h3>{item.h}</h3>
                    <ul>
                      {item.list.map((point) => (
                        <li key={point}>
                          <CheckCircle2
                            size={18}
                            color="#4ade80"
                            style={{ flexShrink: 0, marginTop: "3px" }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={s.showcaseMedia}>
                    <Image
                      src={item.img}
                      alt={item.h}
                      width={640}
                      height={480}
                      sizes="(max-width: 900px) 100vw, 40vw"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
