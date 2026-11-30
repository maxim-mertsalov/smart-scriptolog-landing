export const i18n = {
  defaultLocale: "uk",
  locales: ["uk", "ru", "en"],
} as const;

export type Locale = (typeof i18n)["locales"][number];

export function isValidLocale(value: string): value is Locale {
  return (i18n.locales as readonly string[]).includes(value);
}

/**
 * Generates canonical locale-aware paths:
 * - Default locale ('uk') has no URL prefix: `/blog`, `/`
 * - Other locales have a prefix: `/ru/blog`, `/en/blog`
 */
export function localizePath(lang: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (lang === i18n.defaultLocale) {
    return normalized;
  }
  return normalized === "/" ? `/${lang}` : `/${lang}${normalized}`;
}

export const LOCALE_LABELS: Record<Locale, string> = {
  uk: "UA",
  ru: "RU",
  en: "EN",
};

export const INTL_LOCALE_MAP: Record<Locale, string> = {
  uk: "uk-UA",
  ru: "ru-RU",
  en: "en-US",
};
