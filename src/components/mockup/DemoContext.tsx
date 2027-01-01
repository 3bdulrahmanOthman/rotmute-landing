import { createContext, useContext, useState, type ReactNode } from "react";
import type { Locale } from "../../i18n";
import { evaluateItem } from "./evaluate";
import { getDefaultCustomRules, getFeedItems } from "./fixtures";
import type { DemoMode, DemoRule, FeedItem, ItemEvaluation, OverrideValue, RuleAction } from "./types";

interface DemoContextValue {
  readonly locale: Locale;
  readonly active: boolean;
  readonly setActive: (active: boolean) => void;
  readonly mode: DemoMode;
  readonly setMode: (mode: DemoMode) => void;
  readonly rules: readonly DemoRule[];
  readonly cycleRuleAction: (ruleId: string) => void;
  readonly toggleRule: (ruleId: string) => void;
  readonly overrides: Readonly<Record<string, OverrideValue>>;
  readonly setItemOverride: (itemId: string, action: RuleAction) => void;
  readonly restoreItem: (itemId: string) => void;
  readonly clearOverride: (itemId: string) => void;
  readonly resetDemo: () => void;
  readonly evaluate: (item: FeedItem) => ItemEvaluation;
  readonly counts: { readonly hidden: number; readonly reduced: number; readonly kept: number };
}

const DemoContext = createContext<DemoContextValue | null>(null);

const NEXT_ACTION: Record<RuleAction, RuleAction> = {
  keep: "reduce",
  reduce: "hide",
  hide: "keep",
};

/**
 * Client-side mockup state only: no extension APIs, storage, or network calls.
 * The popup mockup and the sample feeds share this provider.
 */
export function DemoProvider({
  locale = "en",
  children,
}: {
  readonly locale?: Locale;
  readonly children: ReactNode;
}) {
  const [active, setActive] = useState(true);
  const [mode, setMode] = useState<DemoMode>("balanced");
  const [rules, setRules] = useState<DemoRule[]>(() => [...getDefaultCustomRules(locale)]);
  const [overrides, setOverrides] = useState<Record<string, OverrideValue>>({});

  function cycleRuleAction(ruleId: string) {
    setRules((current) =>
      current.map((rule) => (rule.id === ruleId ? { ...rule, action: NEXT_ACTION[rule.action] } : rule)),
    );
  }

  function toggleRule(ruleId: string) {
    setRules((current) =>
      current.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule)),
    );
  }

  function setItemOverride(itemId: string, action: RuleAction) {
    setOverrides((current) => ({ ...current, [itemId]: action }));
  }

  function restoreItem(itemId: string) {
    setOverrides((current) => ({ ...current, [itemId]: "visible" }));
  }

  function clearOverride(itemId: string) {
    setOverrides((current) => {
      const next = { ...current };
      delete next[itemId];
      return next;
    });
  }

  function resetDemo() {
    setActive(true);
    setMode("balanced");
    setRules([...getDefaultCustomRules(locale)]);
    setOverrides({});
  }

  function evaluate(item: FeedItem): ItemEvaluation {
    return evaluateItem(item, active, mode, rules, overrides, locale);
  }

  let hidden = 0;
  let reduced = 0;
  let kept = 0;
  if (active) {
    for (const item of getFeedItems(locale)) {
      const result = evaluate(item);
      if (result.status === "hide") hidden += 1;
      if (result.status === "reduce") reduced += 1;
      if (result.status === "keep") kept += 1;
    }
  }

  return (
    <DemoContext.Provider
      value={{
        locale,
        active,
        setActive,
        mode,
        setMode,
        rules,
        cycleRuleAction,
        toggleRule,
        overrides,
        setItemOverride,
        restoreItem,
        clearOverride,
        resetDemo,
        evaluate,
        counts: { hidden, reduced, kept },
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemo must be used inside DemoProvider");
  }
  return ctx;
}
