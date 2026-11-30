import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./sections.module.scss";

interface WhyAndPainSectionProps {
  lang: Locale;
  why: Dictionary["why"];
  whywe: Dictionary["whywe"];
  way: Dictionary["way"];
  whyelems: Dictionary["whyelems"];
}

export function WhyAndPainSection({
  lang,
  why,
  whywe,
  way,
  whyelems,
}: WhyAndPainSectionProps) {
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
            {why.cards.map((card, i) => (
              <Reveal key={card.id} delay={i * 0.06}>
                <div className={`card-surface ${s.iconCard}`}>
                  <div className={s.iconBox}>
                    <Image src={card.icon} alt={card.h} width={28} height={28} />
                  </div>
                  <h3>{card.h}</h3>
                  <p>{card.p}</p>
                </div>
              </Reveal>
            ))}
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
            {whywe.cards.map((card, i) => (
              <Reveal key={card.id} delay={i * 0.04}>
                <div className={`card-surface ${s.painCard}`}>
                  <div className={s.iconBox}>
                    <Image src={card.icon} alt="" width={24} height={24} />
                  </div>
                  <p>{card.h}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Journey (9 unique steps, zero DOM duplication) */}
      <section className="section" id="way">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <h2>{way.h1}</h2>
              <p>{way.subtitle}</p>
            </div>
          </Reveal>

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
