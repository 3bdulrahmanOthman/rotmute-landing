import { ar } from "./ar";
import { en } from "./en";
import type { Dictionary } from "./types";
import type { Locale } from "./utils";

const DICTIONARIES: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export type { Dictionary } from "./types";
export * from "./utils";
