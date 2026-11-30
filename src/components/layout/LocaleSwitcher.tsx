"use client";

import React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { i18n, LOCALE_LABELS, localizePath, type Locale } from "@/config/i18n";

interface LocaleSwitcherProps {
  currentLocale: Locale;
}

export function LocaleSwitcher({ currentLocale }: LocaleSwitcherProps) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const router = useRouter();

  function stripLocalePrefix(path: string): string {
    for (const loc of i18n.locales) {
      if (path === `/${loc}`) return "/";
      if (path.startsWith(`/${loc}/`)) return path.slice(loc.length + 1);
    }
    return path;
  }

  function handleChange(nextLocale: Locale) {
    const cleanPath = stripLocalePrefix(pathname);
    const targetPath = localizePath(nextLocale, cleanPath);
    const query = searchParams.toString();
    router.push(query ? `${targetPath}?${query}` : targetPath);
  }

  return (
    <select
      aria-label="Select language"
      value={currentLocale}
      onChange={(e) => handleChange(e.target.value as Locale)}
      style={{
        padding: "7px 26px 7px 10px",
        borderRadius: "8px",
        background: "rgba(35, 128, 72, 0.28)",
        border: "1px solid rgba(46, 168, 95, 0.55)",
        color: "#ffffff",
        fontSize: "13px",
        fontWeight: 600,
        cursor: "pointer",
        outline: "none",
      }}
    >
      {i18n.locales.map((loc) => (
        <option key={loc} value={loc} style={{ background: "#0a1636", color: "#fff" }}>
          {LOCALE_LABELS[loc]}
        </option>
      ))}
    </select>
  );
}
