/** Shipped capabilities, copied from the extension's release notes. */
export const FEATURES = [
  "Four modes: Balanced, Clean Feed, Review Mode, and Custom.",
  "Smart Topic Rules with shipped catalogue topics and exact custom phrases.",
  "Keep, Reduce, Blur, and Hide — Boost marks a topic as always shown.",
  "Plain-language reasons, one-click Restore, and Pause / Resume from the popup.",
  "Adapters for X, YouTube, Facebook, TikTok, Threads, LinkedIn, and Instagram.",
  "Platform controls including Shorts muting, clickbait blur, scroll pacing, and topic overrides.",
  "Auto / Light / Dark themes, local data controls, and English + Arabic support.",
] as const;

/** What stays local and what Rot Mute will never do. */
export const QUIET_DETAILS = [
  "No account, no telemetry, no network calls.",
  "Rules, Pause state, and theme stay in your browser profile.",
  "Rot Mute acts only on the supported platforms and surfaces you use.",
  "Unsure, conflicting, or failed checks fail open and leave the item visible.",
  "Clear All resets preferences and restores filtered posts while keeping Pause intact.",
  "It never posts, likes, comments, follows, or messages on your behalf.",
] as const;
