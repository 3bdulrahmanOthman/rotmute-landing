import { useEffect, useRef, useState } from "react";
import { getDictionary, LOCALE_DIR } from "../../i18n";
import { useDemo } from "./DemoContext";
import { actionLabel } from "./evaluate";
import type { DemoMode, RuleAction } from "./types";

const MASCOT_URL = "/assets/brand/mascot.webp";
const LOGO_LIGHT_URL = "/assets/brand/logo-light.webp";

const MODE_IDS: readonly { readonly id: DemoMode; readonly icon: string }[] = [
  { id: "balanced", icon: "icon-[lucide--shield]" },
  { id: "clean", icon: "icon-[lucide--leaf]" },
  { id: "review", icon: "icon-[lucide--eye]" },
  { id: "custom", icon: "icon-[lucide--sliders-horizontal]" },
];

const RULE_TONES: Record<RuleAction, { badge: string }> = {
  keep: { badge: "border-kept-line bg-kept-bg text-kept" },
  reduce: { badge: "border-reduced-line bg-reduced-bg text-reduced" },
  hide: { badge: "border-hidden-line bg-hidden-bg text-hidden" },
};

export interface PopupMockupProps {
  readonly className?: string;
  readonly compact?: boolean;
}

/**
 * Clickable local mockup of the Rot Mute popup. Every control works on local
 * demo state only; there are no browser-extension APIs or network calls.
 */
export function PopupMockup({ className = "", compact = false }: PopupMockupProps) {
  const demo = useDemo();
  const copy = getDictionary(demo.locale).mockup;
  const dir = LOCALE_DIR[demo.locale];
  const isAr = demo.locale === "ar";
  const [modeOpen, setModeOpen] = useState(false);
  const modeButtonRef = useRef<HTMLButtonElement>(null);
  const modePanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modeOpen) return;

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (!target) return;
      if (modeButtonRef.current?.contains(target) || modePanelRef.current?.contains(target)) return;
      setModeOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setModeOpen(false);
      modeButtonRef.current?.focus();
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modeOpen]);

  const activeRules = demo.rules.filter((rule) => rule.enabled).length;
  const selectedMeta = MODE_IDS.find((option) => option.id === demo.mode) ?? MODE_IDS[0];
  const selectedCopy = copy.modes[selectedMeta.id];
  const modeDescription =
    demo.mode === "custom"
      ? activeRules > 0
        ? copy.activeRulesCount(activeRules)
        : copy.noActiveRules
      : selectedCopy.description;

  function chooseMode(next: DemoMode) {
    demo.setMode(next);
    setModeOpen(false);
  }

  function summaryValue(key: "hidden" | "blurred" | "reduced" | "boosted"): number {
    if (key === "hidden") return demo.counts.hidden;
    if (key === "reduced") return demo.counts.reduced;
    if (key === "boosted") return demo.counts.kept;
    return 0;
  }

  return (
    <div
      data-ui
      aria-label={copy.popupAriaLabel}
      className={`w-full overflow-hidden rounded-poster border border-line bg-surface text-surface-foreground shadow-panel ${className}`}
    >
      <div className="flex h-[52px] items-center gap-2 border-b border-line bg-paper px-3">
        <span dir="ltr" className="inline-flex shrink-0 items-center">
          <img src={LOGO_LIGHT_URL} alt="" className="h-[26px] w-auto" />
        </span>
        <span className="flex-1" />
        <button
          type="button"
          role="switch"
          aria-checked={demo.active}
          aria-label={demo.active ? copy.pauseFilteringAria : copy.resumeFilteringAria}
          onClick={() => demo.setActive(!demo.active)}
          className={`inline-flex items-center gap-1.5 rounded-pill border py-1 pe-1 ps-2.5 text-[13px] font-bold transition-colors ${
            demo.active
              ? "border-kept-line bg-kept-bg text-kept hover:bg-kept-bg/70"
              : "border-reduced-line bg-reduced-bg text-reduced hover:bg-reduced-bg/70"
          }`}
        >
          {demo.active ? copy.active : copy.paused}
          <span
            className={`inline-flex h-4 w-7 items-center rounded-pill px-0.5 ${
              demo.active ? "justify-end bg-kept" : "justify-start bg-reduced"
            }`}
            aria-hidden="true"
          >
            <span
              className={`inline-flex size-3 items-center justify-center rounded-pill bg-paper ${
                demo.active ? "text-kept" : "text-reduced"
              }`}
            >
              <span
                className={`${demo.active ? "icon-[lucide--pause]" : "icon-[lucide--play]"} size-[8px]`}
                aria-hidden="true"
              />
            </span>
          </span>
        </button>
        <span
          className="inline-flex size-8 items-center justify-center rounded-pill border border-line bg-paper text-muted"
          aria-hidden="true"
        >
          <span className="icon-[lucide--settings-2] size-4" />
        </span>
      </div>

      <div className="flex flex-col gap-3 p-3">
        {/* Keep the mascot banner graphic container LTR so the cat illustration remains unobstructed. */}
        <div dir="ltr" className="calm-banner relative h-[176px] overflow-hidden rounded-card border">
          <span className="absolute right-12 top-2.5 text-banner-star" aria-hidden="true">
            <span className="icon-[lucide--sparkles] block size-3.5" />
          </span>
          <span className="absolute bottom-4 left-4 text-banner-star-soft" aria-hidden="true">
            <span className="icon-[lucide--sparkles] block size-3" />
          </span>
          <img
            src={MASCOT_URL}
            alt=""
            loading="lazy"
            className="absolute -bottom-3 -left-8 w-[272px] max-w-none"
            style={{ filter: "drop-shadow(0 8px 16px rgba(91,50,232,0.18))" }}
          />
          <div
            dir={dir}
            className="absolute right-3.5 top-3 z-10 flex w-[60%] flex-col items-end gap-1 text-end rtl:items-start rtl:text-start"
          >
            <span className="inline-flex items-center gap-1 rounded-card border border-banner-chip-line bg-paper/80 px-2 py-0.5 text-[13px] font-semibold text-primary">
              <span className="icon-[lucide--leaf] size-3" aria-hidden="true" />
              {copy.calmShield}
            </span>
            <p
              className={`font-hand font-bold text-banner-ink ${
                isAr ? "text-[23px] leading-[1.15]" : "-rotate-2 text-[29px] leading-[0.96]"
              }`}
            >
              {copy.mascotHeadlineLine1}
              <br />
              {copy.mascotHeadlineLine2}
            </p>
            <p className="text-[13px] font-medium text-banner-muted">{copy.mascotSubline}</p>
          </div>
        </div>

        <div className="relative rounded-card border border-line bg-paper p-3 shadow-panel">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-bold text-muted">{copy.currentMode}</span>
            <span className="rounded-pill bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
              {demo.mode === "balanced" ? copy.recommended : selectedCopy.title}
            </span>
          </div>
          <button
            ref={modeButtonRef}
            type="button"
            aria-haspopup="listbox"
            aria-expanded={modeOpen}
            onClick={() => setModeOpen((wasOpen) => !wasOpen)}
            className="flex w-full items-center gap-2 rounded-card border border-line-strong bg-surface px-3 py-2.5 text-start transition-colors hover:border-primary"
          >
            <span
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-pill bg-primary-soft text-primary"
              aria-hidden="true"
            >
              <span className={`${selectedMeta.icon} size-[17px]`} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-bold leading-tight text-surface-foreground">
                {selectedCopy.title}
              </span>
              <span className="block truncate text-[12px] leading-tight text-muted">{modeDescription}</span>
            </span>
            <span
              className={`icon-[lucide--chevron-down] size-5 shrink-0 text-muted transition-transform ${
                modeOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {modeOpen && (
            <div
              ref={modePanelRef}
              role="listbox"
              aria-label={copy.modeOptionsAria}
              className="absolute inset-x-3 top-[76px] z-30 flex flex-col gap-1 rounded-card border border-line-strong bg-paper p-2 shadow-pop"
            >
              {MODE_IDS.map((option) => {
                const optionCopy = copy.modes[option.id];
                const isSelected = demo.mode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => chooseMode(option.id)}
                    className={`flex items-center gap-2 rounded-field px-2 py-2 text-start ${
                      isSelected ? "bg-primary-soft text-primary" : "text-surface-foreground hover:bg-panel"
                    }`}
                  >
                    <span className={`${option.icon} size-4 shrink-0`} aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-bold">{optionCopy.title}</span>
                      <span className="block text-[12px] text-muted">{optionCopy.description}</span>
                    </span>
                    {isSelected && <span className="icon-[lucide--check] size-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {demo.mode === "custom" && (
          <div className="rounded-card border border-line bg-paper p-3 shadow-panel">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[13px] font-bold text-muted">{copy.yourRules}</span>
              <span className="text-[11px] text-muted">{copy.tapActionHint}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {demo.rules.map((rule) => {
                const tone = RULE_TONES[rule.action];
                const act = actionLabel(rule.action, demo.locale);
                return (
                  <div
                    key={rule.id}
                    className={`flex items-center gap-2 rounded-field border border-line bg-surface px-2 py-1.5 ${
                      rule.enabled ? "" : "opacity-55"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => demo.cycleRuleAction(rule.id)}
                      aria-label={copy.changeRuleActionAria(rule.label, act)}
                      className="flex min-w-0 flex-1 items-center gap-2 text-start"
                    >
                      <span className={`rounded-pill border px-2 py-0.5 text-[10px] font-bold leading-none ${tone.badge}`}>
                        {act}
                      </span>
                      <span className="truncate text-[13px] font-bold">{rule.label}</span>
                      <span className="icon-[lucide--refresh-cw] size-3 shrink-0 text-faint" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={rule.enabled}
                      aria-label={rule.enabled ? copy.disableRuleAria(rule.label) : copy.enableRuleAria(rule.label)}
                      onClick={() => demo.toggleRule(rule.id)}
                      className={`inline-flex h-4 w-7 shrink-0 items-center rounded-pill px-0.5 ${
                        rule.enabled ? "justify-end bg-primary" : "justify-start bg-line-strong"
                      }`}
                    >
                      <span className="size-3 rounded-pill bg-paper" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="rounded-card border border-line bg-paper p-3 shadow-panel">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-bold text-muted">{copy.activitySummary}</span>
            <span className="text-[11px] text-muted">{copy.sessionStats}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { key: "hidden", label: copy.stats.hidden, unit: copy.stats.postsUnit, icon: "icon-[lucide--eye-off]" },
                { key: "blurred", label: copy.stats.blurred, unit: copy.stats.postsUnit, icon: "icon-[lucide--eye]" },
                {
                  key: "reduced",
                  label: copy.stats.reduced,
                  unit: copy.stats.itemsUnit,
                  icon: "icon-[lucide--trending-down]",
                },
                { key: "boosted", label: copy.stats.boosted, unit: copy.stats.postsUnit, icon: "icon-[lucide--arrow-up]" },
              ] as const
            ).map((tile) => (
              <div key={tile.key} className="flex min-w-0 items-center gap-2 rounded-card border border-line bg-surface p-2">
                <span
                  className={`inline-flex size-7 shrink-0 items-center justify-center rounded-pill ${
                    tile.key === "hidden"
                      ? "bg-primary-soft text-primary"
                      : tile.key === "reduced" || tile.key === "blurred"
                        ? "bg-reduced-bg text-reduced"
                        : "bg-kept-bg text-kept"
                  }`}
                  aria-hidden="true"
                >
                  <span className={`${tile.icon} size-4`} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-medium leading-tight text-muted">{tile.label}</span>
                  <span className="block text-[15px] font-bold leading-none text-surface-foreground">
                    {summaryValue(tile.key)} <span className="text-[10px] font-normal text-muted">{tile.unit}</span>
                  </span>
                </span>
              </div>
            ))}
          </div>

          {!compact && (
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {[
                { label: copy.quickActions.showHidden, icon: "icon-[lucide--eye]" },
                { label: copy.quickActions.adjustFilters, icon: "icon-[lucide--sliders-horizontal]" },
                { label: copy.quickActions.platforms, icon: "icon-[lucide--globe]" },
                { label: copy.quickActions.about, icon: "icon-[lucide--info]" },
              ].map((action) => (
                <span
                  key={action.label}
                  className="flex flex-col items-center justify-center gap-1 rounded-field border border-line bg-surface px-1 py-2 text-primary"
                >
                  <span className={`${action.icon} size-[17px]`} aria-hidden="true" />
                  <span className="text-center text-[10px] font-semibold leading-[1.15] text-surface-foreground">
                    {action.label}
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
