export const siteConfig = {
  name: "G1ASS",
  description: "Luxury Cross-Border AI-Driven E-Commerce",
  tagline: "Where Obsidian Meets Glass",
  url: "https://g1ass.store",
  locale: "en",
  supportedLocales: ["en", "mm", "th", "zh", "es", "fr"] as const,
  currency: {
    default: "MMK",
    supported: ["MMK", "THB", "CNY", "USD", "EUR"],
  },
} as const;

export type SupportedLocale = (typeof siteConfig.supportedLocales)[number];
