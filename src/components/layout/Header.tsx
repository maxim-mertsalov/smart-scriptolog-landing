"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { useFeatureFlags, useScrollLock } from "@/hooks";
import { LocaleSwitcher } from "./LocaleSwitcher";
import s from "./layout.module.scss";

interface HeaderProps {
  lang: Locale;
  t: Dictionary["header"];
}

export function Header({ lang, t }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { flags } = useFeatureFlags();
  useScrollLock(menuOpen);

  const resolveHref = (link: string) => {
    if (link.startsWith("#")) {
      const home = localizePath(lang, "/");
      return home === "/" ? `/${link}` : `${home}${link}`;
    }
    return localizePath(lang, link);
  };

  const announcement = flags.announcementText?.[lang];

  return (
    <header className={s.header}>
      {announcement && (
        <div className={s.announcementBar}>
          <div className="container">{announcement}</div>
        </div>
      )}

      <div className="container">
        <div className={s.headerInner}>
          <Link href={localizePath(lang, "/")} className={s.logo} onClick={() => setMenuOpen(false)}>
            <Image src="/icon.png" alt="Smart Scriptolog" width={30} height={30} priority />
            <span>Smart Scriptolog</span>
          </Link>

          <nav className={s.desktopNav} aria-label="Main navigation">
            <ul>
              {t.navLinks.map((item) => (
                <li key={item.link}>
                  <Link href={resolveHref(item.link)}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={s.headerActions}>
            {flags.showHeaderCta && (
              <Link href={localizePath(lang, "/consultation")} className={`btn btn-primary ${s.headerCta}`}>
                {t.cta}
              </Link>
            )}
            <Suspense fallback={null}>
              <LocaleSwitcher currentLocale={lang} />
            </Suspense>
            <button
              type="button"
              className={s.burgerBtn}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className={s.mobileDrawer}>
          <div className="container">
            <nav aria-label="Mobile navigation">
              <ul className={s.mobileLinks}>
                {t.navLinks.map((item) => (
                  <li key={item.link}>
                    <Link href={resolveHref(item.link)} onClick={() => setMenuOpen(false)}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Link
              href={localizePath(lang, "/consultation")}
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "20px" }}
              onClick={() => setMenuOpen(false)}
            >
              {t.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
