export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

/**
 * Visible FAQ copy on `/`. The same strings feed the FAQPage JSON-LD, so the
 * structured data always matches the rendered text verbatim.
 */
export const FAQ_ENTRIES: readonly FaqEntry[] = [
  {
    question: "Which platforms does Rot Mute work on?",
    answer:
      "Rot Mute works on X, YouTube, Facebook, TikTok, Threads, LinkedIn, and Instagram. The same rules travel with you across those platforms. On any other site, no rules run and Rot Mute leaves the page alone.",
  },
  {
    question: "Which browsers are supported?",
    answer:
      "Rot Mute is supported on Chrome and Firefox for desktop. Both builds share the same modes, Smart Topic Rules, popup, and Settings sidebar, so your rules behave the same way whichever browser you use.",
  },
  {
    question: "Does Rot Mute send anything to a server?",
    answer:
      "No. Rot Mute has no accounts, no telemetry, and no network calls: feed items are evaluated in your browser and your rules stay in your browser profile. Chrome uses the sidePanel permission for its native Settings sidebar, and Firefox declares no data collection.",
  },
  {
    question: "What does Rot Mute store on my device?",
    answer:
      "Rot Mute stores your confirmed rules (topic or custom phrase, action, scope, and enabled state), your Pause state, and your theme preference in an IndexedDB database named rot-mute inside your browser profile. The Settings panel stages which view to open in browser session storage and deletes it once read, while the Hidden and Reduced counters for the Activity Summary stay in memory only.",
  },
  {
    question: "How do I see why a post changed?",
    answer:
      "Every hidden or reduced item names the rule behind it. Hidden items become a small placeholder with a Restore control, and reduced items are dimmed or blurred. Kept and Not changed are separate outcomes and never share a label.",
  },
  {
    question: "What happens when Rot Mute is unsure?",
    answer:
      "Rot Mute fails open. Unsupported content, low confidence, conflicting rules, timeouts, and evaluation failures leave the item visible as Not changed, and a failed evaluation never becomes a hidden item.",
  },
  {
    question: "How is Rot Mute different from a standard blocker?",
    answer:
      "A standard blocker usually decides with a URL or keyword blocklist and rarely explains itself. Rot Mute applies your own topic rules — Keep, Reduce, Blur, or Hide — names the rule behind every change, and fails open when it is unsure. It runs locally with no account, telemetry, or network calls.",
  },
  {
    question: "What do the modes do?",
    answer:
      "Balanced is the default mode and reduces noise while hiding spam, while Clean Feed is stricter and hides all matched distractions. Review Mode blurs matched items instead of hiding them, and Custom uses your confirmed Smart Topic Rules. You can switch modes from the Current mode menu in the popup.",
  },
  {
    question: "Does Boost move posts to the top?",
    answer:
      "No. Boost is the picker label for the Keep action, which means the item is always shown and never filtered. A Keep rule does not reorder the feed.",
  },
  {
    question: "How do I clear my data?",
    answer:
      "Open Settings → Advanced → Local Data and press Clear All, then Confirm Clear? within three seconds. That resets your preferences and theme, restores filtered posts, and deliberately leaves your Pause state exactly as it was. Removing the extension or clearing its browser data also deletes the local storage.",
  },
];
