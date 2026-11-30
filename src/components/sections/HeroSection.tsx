import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, PlayCircle } from "lucide-react";
import { localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { Eyebrow } from "@/components/ui/Eyebrow";
import s from "./sections.module.scss";

interface HeroSectionProps {
  lang: Locale;
  t: Dictionary["intro"];
}

export function HeroSection({ lang, t }: HeroSectionProps) {
  return (
    <section className={s.hero} data-section="hero">
      <div className="container">
        <div className={s.heroGrid}>
          <div className={s.heroContent}>
            <Eyebrow>{t.badge}</Eyebrow>
            <h1>{t.h1}</h1>
            <p className={s.heroLead}>{t.p1}</p>
            <p className={s.heroDesc}>{t.p2}</p>
            <div className={s.heroActions}>
              <Link href={localizePath(lang, "/consultation")} className="btn btn-primary">
                <span>{t.btn}</span>
                <ArrowRight size={17} />
              </Link>
              <a href="#video" className="btn btn-secondary">
                <PlayCircle size={18} color="#4ade80" />
                <span>{t.sbtn}</span>
              </a>
            </div>
          </div>

          <div className={s.heroVisual} data-hero-visual="true">
            <Image
              src="/whyweelem/7.jpg"
              alt={t.h1}
              width={720}
              height={540}
              priority
              fetchPriority="high"
              sizes="(max-width: 960px) 100vw, 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
