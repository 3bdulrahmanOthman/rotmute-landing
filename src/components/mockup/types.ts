export type RuleAction = "keep" | "reduce" | "hide";
export type FilterStatus = RuleAction | "none";
export type OverrideValue = RuleAction | "visible";
export type DemoMode = "balanced" | "custom" | "clean" | "review";
export type PlatformId = "x" | "youtube" | "facebook";
export type ItemKind = "post" | "video" | "short";
export type MediaKey = "cat" | "earth" | "tech" | "studio" | "market" | "crypto";

export interface DemoRule {
  readonly id: string;
  readonly topic: string;
  readonly label: string;
  readonly action: RuleAction;
  readonly enabled: boolean;
}

export interface FeedItem {
  readonly id: string;
  readonly platform: PlatformId;
  readonly kind: ItemKind;
  readonly author: string;
  readonly handle?: string;
  readonly meta: string;
  readonly text: string;
  readonly title?: string;
  readonly tags: readonly string[];
  readonly media?: MediaKey;
  readonly promoted?: boolean;
  readonly suggested?: boolean;
  readonly duration?: string;
}

export interface ItemEvaluation {
  readonly status: FilterStatus;
  readonly label: string;
  readonly reason: string;
  readonly detail: string;
  readonly manual: boolean;
  readonly ruleId?: string;
}
