"use client";

import React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { i18n, LOCALE_LABELS, localizePath, type Locale } from "@/config/i18n";
import { CustomSelect } from "@/components/ui/CustomSelect";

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

  const options = i18n.locales.map((loc) => ({
    value: loc,
    label: LOCALE_LABELS[loc],
  }));

  return (
    <CustomSelect
      ariaLabel="Select language"
      value={currentLocale}
      options={options}
      onChange={handleChange}
      compact
    />
  );
}
