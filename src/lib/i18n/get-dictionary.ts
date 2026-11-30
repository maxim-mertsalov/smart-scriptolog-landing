import type { Locale } from "@/config/i18n";
import ukDict from "./dictionaries/uk.json";
import ruDict from "./dictionaries/ru.json";
import enDict from "./dictionaries/en.json";

export type Dictionary = typeof ukDict;

const dictionaries: Record<Locale, Dictionary> = {
  uk: ukDict,
  ru: ruDict,
  en: enDict,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.uk;
}
