import { getDictionary, type Locale } from "../../i18n";
import { getBalancedRules } from "./fixtures";
import type { DemoMode, DemoRule, FeedItem, ItemEvaluation, OverrideValue, RuleAction } from "./types";

export function actionLabel(action: RuleAction, locale: Locale = "en"): string {
  return getDictionary(locale).mockup.actions[action];
}

/**
 * Mirrors the shipped decision grammar for the sample feeds: manual overrides
 * win, conflicting rules fail open, and nothing is hidden without a reason.
 */
export function evaluateItem(
  item: FeedItem,
  active: boolean,
  mode: DemoMode,
  rules: readonly DemoRule[],
  overrides: Readonly<Record<string, OverrideValue>>,
  locale: Locale = "en",
): ItemEvaluation {
  const copy = getDictionary(locale).mockup;
  const arrow = locale === "ar" ? "←" : "→";

  if (!active) {
    return {
      status: "none",
      label: copy.statusLabels.none,
      reason: copy.reasons.paused,
      detail: copy.reasons.pausedDetail,
      manual: false,
    };
  }

  const override = overrides[item.id];
  if (override === "visible") {
    return {
      status: "none",
      label: copy.statusLabels.none,
      reason: copy.reasons.restored,
      detail: copy.reasons.restoredDetail,
      manual: true,
    };
  }
  if (override) {
    return {
      status: override,
      label: copy.statusLabels[override],
      reason: copy.reasons.manual(copy.actions[override]),
      detail: copy.statusDetails[override],
      manual: true,
    };
  }

  const balancedRules = getBalancedRules(locale);
  const activeRules = (mode === "custom" ? rules : balancedRules).filter((rule) => rule.enabled);
  const matches = activeRules.filter((rule) => item.tags.includes(rule.topic));

  if (matches.length === 0) {
    return {
      status: "none",
      label: copy.statusLabels.none,
      reason: copy.reasons.noRule,
      detail: copy.reasons.noRuleDetail,
      manual: false,
    };
  }

  if (new Set(matches.map((rule) => rule.action)).size > 1) {
    return {
      status: "none",
      label: copy.statusLabels.none,
      reason: copy.reasons.conflict,
      detail: copy.reasons.conflictDetail,
      manual: false,
    };
  }

  const rule = matches[0];
  let effectiveAction: RuleAction = rule.action;
  if (mode === "clean" && effectiveAction === "reduce") effectiveAction = "hide";
  if (mode === "review" && effectiveAction === "hide") effectiveAction = "reduce";
  const modeNote =
    mode === "clean" ? ` · ${copy.modes.clean.title}` : mode === "review" ? ` · ${copy.modes.review.title}` : "";

  return {
    status: effectiveAction,
    label: copy.statusLabels[effectiveAction],
    reason: `${copy.reasons.rulePrefix} ${rule.label} ${arrow} ${copy.actions[rule.action]}${modeNote}`,
    detail: copy.statusDetails[effectiveAction],
    manual: false,
    ruleId: rule.id,
  };
}
