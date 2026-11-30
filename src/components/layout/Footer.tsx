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
                  <Image src={soc.icon} alt={soc.label} width={22} height={22} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
