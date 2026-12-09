import config from "./environments.json";

/**
 * Which deployment this build is for: prod (blueconnect.ae), stag or dev.
 * Set SITE_ENV at build time; see src/lib/environments.json.
 */
export type SiteEnv = keyof typeof config.environments;
const siteEnv = (process.env.SITE_ENV || "prod") as SiteEnv;
if (!(siteEnv in config.environments)) {
  throw new Error(`Unknown SITE_ENV "${siteEnv}". Use one of: ${Object.keys(config.environments).join(", ")}`);
}
export const ENV = { name: siteEnv, ...config.environments[siteEnv] };

export const SITE = {
  name: "BlueConnect",
  appName: "BlueConnect Fun",
  url: `https://${ENV.host}`,
  supportEmail: "support@blueconnect.ae",
  appStoreUrl: "https://apps.apple.com/app/id6752240142",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.xflow.blueconnect",
  // Shown as "Last updated" on every legal page. Change it when the text changes.
  legalUpdated: "2026-09-27",
} as const;

export type Locale = "en" | "ar";

export const LOCALES: Locale[] = ["en", "ar"];

export const PAGES = [
  "support",
  "terms",
  "privacy",
  "community-guidelines",
  "child-safety",
  "delete-account",
] as const;

export type PageKey = (typeof PAGES)[number];

/** Path for a page in a locale. English lives at the root, Arabic under /ar/. */
export function href(locale: Locale, page?: PageKey): string {
  const base = locale === "ar" ? "/ar/" : "/";
  return page ? `${base}${page}/` : base;
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
