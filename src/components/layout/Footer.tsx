import React from "react";
import Link from "next/link";
import Image from "next/image";
import { localizePath, type Locale } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import s from "./layout.module.scss";

interface FooterProps {
  lang: Locale;
  t: Dictionary["footer"];
}

function SocialSvg({ id }: { id: string }) {
  switch (id) {
    case "instagram":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "telegram":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      );
    case "facebook":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Footer({ lang, t }: FooterProps) {
  return (
    <footer className={s.footer}>
      <div className="container">
        <div className={s.footerGrid}>
          <div className={s.footerBrand}>
            <Link href={localizePath(lang, "/")} className={s.logo}>
              <Image src="/icon.png" alt="Smart Scriptolog" width={30} height={30} />
              <span>Smart Scriptolog</span>
            </Link>
            <p>
              © {siteConfig.founder} {new Date().getFullYear()}. {t.footerCopy}.
            </p>
          </div>

          <div className={s.footerCol}>
            <h3>{t.footerH1}</h3>
            <ul>
              {t.links.map((item) => (
                <li key={item.l}>
                  <Link href={localizePath(lang, item.l)}>{item.h}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.footerCol}>
            <h3>{t.footerH2}</h3>
            <div className={s.socialRow}>
              {siteConfig.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className={s.socialBtn}
                >
                  <SocialSvg id={soc.id} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
