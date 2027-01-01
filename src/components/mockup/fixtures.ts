import { getDictionary, type Locale } from "../../i18n";
import type { DemoRule, FeedItem, MediaKey, PlatformId } from "./types";

/** Typed sample fixtures for the client-side mockup. No network data. */

export function getBalancedRules(locale: Locale = "en"): readonly DemoRule[] {
  const labels = getDictionary(locale).mockup.ruleLabels;
  return [
    { id: "balanced-crypto", topic: "cryptocurrency", label: labels.cryptocurrency, action: "hide", enabled: true },
    {
      id: "balanced-ai-ads",
      topic: "ai-tool-advertising",
      label: labels["ai-tool-advertising"],
      action: "reduce",
      enabled: true,
    },
  ];
}

export function getDefaultCustomRules(locale: Locale = "en"): readonly DemoRule[] {
  const labels = getDictionary(locale).mockup.ruleLabels;
  return [
    { id: "custom-crypto", topic: "cryptocurrency", label: labels.cryptocurrency, action: "hide", enabled: true },
    {
      id: "custom-ai-ads",
      topic: "ai-tool-advertising",
      label: labels["ai-tool-advertising"],
      action: "reduce",
      enabled: true,
    },
    { id: "custom-politics", topic: "politics", label: labels.politics, action: "hide", enabled: true },
    { id: "custom-open-studio", topic: "open studio", label: labels["open studio"], action: "keep", enabled: true },
  ];
}

export const MEDIA_URLS: Record<MediaKey, string> = {
  cat: "/assets/images/feed-cat.jpg",
  crypto: "/assets/images/feed-crypto.jpg",
  earth: "/assets/images/feed-earth.jpg",
  market: "/assets/images/feed-market.jpg",
  studio: "/assets/images/feed-studio.jpg",
  tech: "/assets/images/feed-tech.jpg",
};

export const PLATFORM_LOGOS: Record<PlatformId, string> = {
  x: "/assets/logos/x.svg",
  youtube: "/assets/logos/youtube.svg",
  facebook: "/assets/logos/facebook.svg",
};

export function getFeedItems(locale: Locale = "en"): readonly FeedItem[] {
  return getDictionary(locale).mockup.feedItems;
}

export function itemsForPlatform(platform: PlatformId, locale: Locale = "en"): FeedItem[] {
  return getFeedItems(locale).filter((item) => item.platform === platform);
}
