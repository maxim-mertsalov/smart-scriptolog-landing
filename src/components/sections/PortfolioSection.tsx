"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Play,
  PhoneCall,
  ClipboardCheck,
  Handshake,
  Users,
  GraduationCap,
  FileCode2,
} from "lucide-react";
import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";
import type { Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { PortfolioMetric } from "@/types/cms";
import { Modal } from "@/components/ui/Modal";
import { AnimatedCounter, Reveal } from "@/components/ui/MotionPrimitives";
import { trackEvent } from "@/lib/analytics";
import s from "./sections.module.scss";

interface PortfolioSectionProps {
  lang: Locale;
  t: Dictionary["portfolio"];
  metrics: PortfolioMetric[];
  youtubeVideoId: string;
}

const STAT_ICON_MAP = [
  PhoneCall,
  ClipboardCheck,
  Handshake,
  Users,
  GraduationCap,
  FileCode2,
];

export function PortfolioSection({
  lang,
  t,
  metrics,
  youtubeVideoId,
}: PortfolioSectionProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="section" id="video">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2>{t.h1}</h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className={s.portfolioCard} data-theme-surface="frame">
            <div className={s.portfolioGrid}>
              <div className={s.founderPhoto}>
                <Image
                  src="/RomanSlepintsev.webp"
                  alt={t.name}
                  width={375}
                  height={475}
                  sizes="(max-width: 960px) 80vw, 320px"
                />
              </div>

              <div className={s.founderInfo}>
                <h3>{t.name}</h3>
                <div className={s.founderRole}>{t.desk}</div>
                <p className={s.founderLead}>{t.p1}</p>
                <p className={s.founderBio}>{t.p2}</p>

                <div className={s.statsGrid}>
                  {metrics.map((metric, idx) => {
                    const Icon = STAT_ICON_MAP[idx % STAT_ICON_MAP.length];
                    return (
                      <div key={metric.id} className={s.statItem} data-theme-surface="subcard">
                        <div
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "10px",
                            background: "rgba(46, 168, 95, 0.14)",
                            border: "1px solid rgba(46, 168, 95, 0.3)",
                            display: "grid",
                            placeItems: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={20} color="#4ade80" strokeWidth={1.9} />
                        </div>
                        <div style={{ minWidth: 0 }}>
                          {metric.prefix[lang] && (
                            <div className={s.statPrefix}>{metric.prefix[lang]}</div>
                          )}
                          <div className={s.statVal}>
                            <AnimatedCounter value={metric.value} />+
                          </div>
                          {metric.suffix[lang] && (
                            <div className={s.statLabel}>{metric.suffix[lang]}</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setVideoOpen(true);
                    trackEvent("video_open", { location: "portfolio", locale: lang });
                  }}
                >
                  <Play size={16} fill="currentColor" />
                  <span>{t.btn}</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Modal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={t.btn}
        showTitleInHeader
        maxWidth={840}
      >
        <div style={{ borderRadius: "12px", overflow: "hidden" }}>
          <LiteYouTubeEmbed
            id={youtubeVideoId}
            title="Smart Scriptolog — Roman Slepintsev"
            noCookie
            poster="hqdefault"
          />
        </div>
      </Modal>
    </section>
  );
}
