export const SITE_NAME = "Rot Mute";
export const SITE_TAGLINE = "Mute the rot. Keep what matters.";
export const SITE_EMAIL = "rotmute@gmail.com";

/** Default meta description and WebSite schema description. */
export const SITE_DESCRIPTION =
  "Rot Mute is a local-first browser extension for Chrome and Firefox that hides, reduces, or blurs feed posts you don't want, using rules you write.";

export const LEGAL_EFFECTIVE_DATE = "December 29, 2026";

export const OG_IMAGE = {
  path: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Rot Mute — Mute the rot. Keep what matters.",
} as const;

/** Install destinations for the Chrome Web Store and Firefox Add-ons listings. */
export const STORE_LINKS = {
  chrome: "https://chromewebstore.google.com/",
  firefox: "https://addons.mozilla.org/en-US/firefox/",
} as const;

export const NAV_LINKS = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#platforms", label: "Platforms" },
  { href: "/#compare", label: "Compare" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const FOOTER_EXPLORE_LINKS = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#platforms", label: "Platforms" },
  { href: "/#compare", label: "Compare" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;
