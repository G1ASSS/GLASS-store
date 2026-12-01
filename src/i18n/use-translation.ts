"use client";

import { useUIStore } from "@/stores/ui-store";
import en from "./locales/en.json";
import mm from "./locales/mm.json";
import th from "./locales/th.json";
import zh from "./locales/zh.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";

type Locale = "en" | "mm" | "th" | "zh" | "es" | "fr";

type TranslationDict = Record<string, unknown>;
const locales: Record<Locale, TranslationDict> = { en, mm, th, zh, es, fr };

export const SUPPORTED_LOCALES: {
  code: Locale;
  label: string;
  flag: string;
}[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "mm", label: "မြန်မာ", flag: "🇲🇲" },
  { code: "th", label: "ไทย", flag: "🇹🇭" },
  { code: "zh", label: "中文", flag: "🇨🇳" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
];

function getNestedValue(obj: TranslationDict, path: string): string | null {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return null;
    }
  }
  return typeof current === "string" ? current : null;
}

export function useTranslation() {
  const locale = useUIStore((s) => s.activeLocale) as Locale;
  const dictionary = locales[locale] ?? locales.en;

  const t = (key: string): string => {
    return (
      getNestedValue(dictionary, key) ??
      getNestedValue(locales.en, key) ??
      key
    );
  };

  return { t, locale };
}
