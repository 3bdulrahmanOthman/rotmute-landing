export interface Platform {
  readonly name: string;
  readonly logo: string;
  readonly status: string;
}

/** Confirmed platforms with an enabled adapter in the shipped extension. */
export const PLATFORMS: readonly Platform[] = [
  { name: "X", logo: "/assets/logos/x.svg", status: "Custom rules & topic overrides" },
  { name: "YouTube", logo: "/assets/logos/youtube.svg", status: "Shorts muter · Clickbait blur" },
  { name: "Facebook", logo: "/assets/logos/facebook.svg", status: "News Feed, minus the noise" },
  { name: "TikTok", logo: "/assets/logos/tiktok.svg", status: "Scroll pacer · Shop mute" },
  { name: "Threads", logo: "/assets/logos/threads.svg", status: "Engagement bait & follow pods" },
  { name: "LinkedIn", logo: "/assets/logos/linkedin.svg", status: "Humblebrags & AI guides" },
  { name: "Instagram", logo: "/assets/logos/instagram.svg", status: "Feed & Reels, turned down" },
];

/** Single phrasing used across copy, metadata, and structured data. */
export const PLATFORM_LIST_TEXT = "X, YouTube, Facebook, TikTok, Threads, LinkedIn, and Instagram";
export const BROWSER_LIST_TEXT = "Chrome and Firefox";
