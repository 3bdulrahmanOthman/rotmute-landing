import type { FaqEntry } from "../../data/faq";
import { OG_IMAGE, SITE_EMAIL, SITE_NAME } from "../../data/site";
import { getDictionary, getLocalizedPath, type Locale } from "../../i18n";

export const SCHEMA_CONTEXT = "https://schema.org" as const;

interface OfferSchema {
  readonly "@type": "Offer";
  readonly price: string;
  readonly priceCurrency: string;
}

interface PublisherSchema {
  readonly "@type": "Organization";
  readonly name: string;
  readonly email: string;
}

export interface WebSiteSchema {
  readonly "@context": typeof SCHEMA_CONTEXT;
  readonly "@type": "WebSite";
  readonly "@id": string;
  readonly name: string;
  readonly alternateName: string;
  readonly url: string;
  readonly description: string;
  readonly inLanguage: Locale;
}

export interface SoftwareApplicationSchema {
  readonly "@context": typeof SCHEMA_CONTEXT;
  readonly "@type": "SoftwareApplication";
  readonly "@id": string;
  readonly name: string;
  readonly url: string;
  readonly description: string;
  readonly applicationCategory: string;
  readonly applicationSubCategory: string;
  readonly operatingSystem: string;
  readonly browserRequirements: string;
  readonly isAccessibleForFree: boolean;
  readonly inLanguage: Locale;
  readonly offers: OfferSchema;
  readonly featureList: readonly string[];
  readonly softwareHelp: string;
  readonly publisher: PublisherSchema;
}

export interface QuestionSchema {
  readonly "@type": "Question";
  readonly name: string;
  readonly acceptedAnswer: {
    readonly "@type": "Answer";
    readonly text: string;
  };
}

export interface FaqPageSchema {
  readonly "@context": typeof SCHEMA_CONTEXT;
  readonly "@type": "FAQPage";
  readonly "@id": string;
  readonly url: string;
  readonly inLanguage: Locale;
  readonly mainEntity: readonly QuestionSchema[];
}

export interface WebPageSchema {
  readonly "@context": typeof SCHEMA_CONTEXT;
  readonly "@type": "WebPage";
  readonly "@id": string;
  readonly url: string;
  readonly name: string;
  readonly description: string;
  readonly inLanguage: Locale;
  readonly isPartOf: { readonly "@id": string };
}

export interface ListItemSchema {
  readonly "@type": "ListItem";
  readonly position: number;
  readonly name: string;
  readonly item: string;
}

export interface BreadcrumbListSchema {
  readonly "@context": typeof SCHEMA_CONTEXT;
  readonly "@type": "BreadcrumbList";
  readonly "@id": string;
  readonly itemListElement: readonly ListItemSchema[];
}

export type JsonLdSchema =
  | WebSiteSchema
  | SoftwareApplicationSchema
  | FaqPageSchema
  | WebPageSchema
  | BreadcrumbListSchema;

export interface BreadcrumbEntry {
  readonly name: string;
  readonly path: string;
}

const absoluteUrl = (site: URL, path: string): string => new URL(path, site).href;

export const nodeId = (site: URL, fragment: string, locale: Locale = "en"): string =>
  `${absoluteUrl(site, getLocalizedPath(locale, "/"))}#${fragment}`;

export function buildWebSiteSchema(site: URL, locale: Locale = "en"): WebSiteSchema {
  const dict = getDictionary(locale);
  const homeUrl = absoluteUrl(site, getLocalizedPath(locale, "/"));
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebSite",
    "@id": nodeId(site, "website", locale),
    name: SITE_NAME,
    alternateName: dict.meta.siteTagline,
    url: homeUrl,
    description: dict.meta.siteDescription,
    inLanguage: locale,
  };
}

export function buildSoftwareApplicationSchema(
  site: URL,
  featureList: readonly string[],
  locale: Locale = "en",
): SoftwareApplicationSchema {
  const dict = getDictionary(locale);
  const homeUrl = absoluteUrl(site, getLocalizedPath(locale, "/"));
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "SoftwareApplication",
    "@id": nodeId(site, "software", locale),
    name: SITE_NAME,
    url: homeUrl,
    description: dict.meta.siteDescription,
    applicationCategory: "BrowserApplication",
    applicationSubCategory: dict.common.applicationSubCategory,
    operatingSystem: "Chrome, Firefox",
    browserRequirements: dict.common.browserRequirements,
    isAccessibleForFree: true,
    inLanguage: locale,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [...featureList],
    softwareHelp: `${homeUrl}#faq`,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      email: SITE_EMAIL,
    },
  };
}

export function buildFaqPageSchema(
  site: URL,
  entries: readonly FaqEntry[],
  locale: Locale = "en",
): FaqPageSchema {
  const homeUrl = absoluteUrl(site, getLocalizedPath(locale, "/"));
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    "@id": `${homeUrl}#faq`,
    url: homeUrl,
    inLanguage: locale,
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}

export function buildWebPageSchema(
  site: URL,
  page: { readonly path: string; readonly title: string; readonly description: string },
  locale: Locale = "en",
): WebPageSchema {
  const url = absoluteUrl(site, page.path);
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: locale,
    isPartOf: { "@id": nodeId(site, "website", locale) },
  };
}

export function buildBreadcrumbSchema(site: URL, trail: readonly BreadcrumbEntry[]): BreadcrumbListSchema {
  const last = trail[trail.length - 1];
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(site, last?.path ?? "/")}#breadcrumb`,
    itemListElement: trail.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: absoluteUrl(site, entry.path),
    })),
  };
}

export { OG_IMAGE };
