export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "rotmute-lang";

export const LOCALE_DIR: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl",
};

export const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  ar: "ar_AR",
};

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "ar";
}

export function getLocaleFromPath(pathname: string): Locale {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized === "/ar" || normalized.startsWith("/ar/")) {
    return "ar";
  }
  return "en";
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

/**
 * Maps any localized pathname to its bare route path (e.g. `/ar/privacy` -> `/privacy`,
 * `/ar` -> `/`, `/terms` -> `/terms`).
 */
export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized === "/ar") return "/";
  if (normalized.startsWith("/ar/")) return normalized.slice(3) || "/";
  return normalized;
}

/**
 * Builds the canonical localized path matching `trailingSlash: "never"` and
 * `prefixDefaultLocale: false`.
 */
export function getLocalizedPath(locale: Locale, path = "/"): string {
  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const rawBase = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const base = rawBase === "" ? "/" : rawBase.startsWith("/") ? rawBase : `/${rawBase}`;
  const cleanBase = base.replace(/\/+$/, "") || "/";

  if (locale === "en") {
    return `${cleanBase}${hash}`;
  }

  if (cleanBase === "/") {
    return `/ar${hash}`;
  }
  return `/ar${cleanBase}${hash}`;
}

export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  return getLocalizedPath(targetLocale, stripLocalePrefix(pathname));
}

export function getLocaleAlternates(site: URL, pathname: string): {
  readonly en: string;
  readonly ar: string;
  readonly xDefault: string;
  readonly canonical: string;
} {
  const baseRoute = stripLocalePrefix(pathname);
  const enPath = getLocalizedPath("en", baseRoute);
  const arPath = getLocalizedPath("ar", baseRoute);
  const activeLocale = getLocaleFromPath(pathname);
  const canonicalPath = activeLocale === "ar" ? arPath : enPath;

  return {
    en: new URL(enPath, site).href,
    ar: new URL(arPath, site).href,
    xDefault: new URL(enPath, site).href,
    canonical: new URL(canonicalPath, site).href,
  };
}
