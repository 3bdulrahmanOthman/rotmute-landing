import { useState } from "react";
import { getDictionary } from "../../i18n";
import { AvatarFace } from "./AvatarFace";
import { useDemo } from "./DemoContext";
import { itemsForPlatform, MEDIA_URLS, PLATFORM_LOGOS } from "./fixtures";
import type { FeedItem, ItemEvaluation, PlatformId, RuleAction } from "./types";

const ICON_128_URL = "/assets/brand/icon-128.png";

const TABS: readonly { readonly id: PlatformId; readonly name: string; readonly logo: string }[] = [
  { id: "x", name: "X", logo: PLATFORM_LOGOS.x },
  { id: "youtube", name: "YouTube", logo: PLATFORM_LOGOS.youtube },
  { id: "facebook", name: "Facebook", logo: PLATFORM_LOGOS.facebook },
];

const ACTION_META: readonly {
  readonly action: RuleAction;
  readonly icon: string;
  readonly style: string;
}[] = [
  {
    action: "keep",
    icon: "icon-[lucide--arrow-up]",
    style: "border-kept-line bg-kept-bg text-kept hover:bg-kept-bg/70",
  },
  {
    action: "reduce",
    icon: "icon-[lucide--trending-down]",
    style: "border-reduced-line bg-reduced-bg text-reduced hover:bg-reduced-bg/70",
  },
  {
    action: "hide",
    icon: "icon-[lucide--eye-off]",
    style: "border-hidden-line bg-hidden-bg text-hidden hover:bg-hidden-bg/70",
  },
];

const BADGE_TONE: Record<string, string> = {
  keep: "border-kept-line bg-kept-bg text-kept",
  reduce: "border-reduced-line bg-reduced-bg text-reduced",
  hide: "border-hidden-line bg-hidden-bg text-hidden",
  none: "border-line bg-panel text-muted",
  restored: "border-line-strong bg-surface text-surface-foreground",
};

function HiddenPlaceholder({
  item,
  evaluation,
}: {
  readonly item: FeedItem;
  readonly evaluation: ItemEvaluation;
}) {
  const { locale } = useDemo();
  const copy = getDictionary(locale).mockup;
  return (
    <div className="flex items-center gap-3 rounded-card border border-dashed border-line-strong bg-surface px-3 py-2.5">
      <img src={ICON_128_URL} alt="" width="32" height="32" className="size-8 shrink-0 rounded-field" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[14px] font-bold text-surface-foreground">{copy.hiddenBy}</span>
          <span className={`rounded-pill border px-2 py-0.5 text-[11px] font-bold leading-none ${BADGE_TONE.hide}`}>
            {copy.statusLabels.hide}
          </span>
        </div>
        <p className="mt-1 text-[12px] leading-snug text-muted">
          {item.author} · {evaluation.reason}
        </p>
      </div>
    </div>
  );
}

function StatusRibbon({ evaluation }: { readonly evaluation: ItemEvaluation }) {
  const { locale } = useDemo();
  const copy = getDictionary(locale).mockup;
  const restored = evaluation.manual && evaluation.status === "none";
  const badgeLabel = restored ? copy.statusLabels.restored : evaluation.label;
  const tone = restored ? "restored" : evaluation.status;
  return (
    <div className="mb-1.5 flex flex-wrap items-center gap-2 px-1">
      <span className={`rounded-pill border px-2 py-0.5 text-[11px] font-bold leading-none ${BADGE_TONE[tone]}`}>
        {badgeLabel}
      </span>
      <span className="text-[12px] font-medium leading-snug text-dark-muted">{evaluation.reason}</span>
    </div>
  );
}

function XArticle({ item, dimmed }: { readonly item: FeedItem; readonly dimmed: boolean }) {
  const { locale } = useDemo();
  const copy = getDictionary(locale).mockup;
  return (
    <article
      className={`rounded-card border border-line bg-paper px-3.5 py-3 text-surface-foreground ${
        dimmed ? "opacity-45" : ""
      }`}
    >
      <div className="flex items-start gap-2.5">
        <AvatarFace name={item.author} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 text-[13px] leading-tight">
            <span className="font-bold">{item.author}</span>
            {item.handle && (
              <span dir="ltr" className="text-muted">
                {item.handle}
              </span>
            )}
            <span className="text-faint">·</span>
            <span className="text-muted">{item.meta}</span>
            {item.promoted && (
              <span className="rounded-pill border border-line bg-panel px-1.5 py-0.5 text-[10px] font-bold text-muted">
                {copy.adBadge}
              </span>
            )}
          </div>
          <p className="mt-1.5 text-[14px] leading-[1.6]">{item.text}</p>
          {item.media && (
            <img
              src={MEDIA_URLS[item.media]}
              alt=""
              className="mt-2.5 h-[150px] w-full rounded-field object-cover"
              loading="lazy"
            />
          )}
          <div className="mt-3 flex items-center gap-7 text-faint" aria-hidden="true">
            <span className="icon-[lucide--message-circle] size-[15px]" />
            <span className="icon-[lucide--repeat-2] size-[15px]" />
            <span className="icon-[lucide--heart] size-[15px]" />
            <span className="icon-[lucide--chart-no-axes-column] size-[15px]" />
          </div>
        </div>
        <img src={PLATFORM_LOGOS.x} alt="" dir="ltr" className="mt-1 size-4 shrink-0 opacity-70" />
      </div>
    </article>
  );
}

function YouTubeArticle({ item, dimmed }: { readonly item: FeedItem; readonly dimmed: boolean }) {
  const { locale } = useDemo();
  const copy = getDictionary(locale).mockup;
  if (item.kind === "short") {
    return (
      <article
        className={`flex gap-3 rounded-card border border-line bg-paper p-2.5 text-surface-foreground ${
          dimmed ? "opacity-45" : ""
        }`}
      >
        <div className="relative h-[168px] w-[104px] shrink-0 overflow-hidden rounded-card bg-surface-foreground">
          {item.media && <img src={MEDIA_URLS[item.media]} alt="" className="h-full w-full object-cover" />}
          <span className="absolute inset-0 flex items-center justify-center bg-dark/15">
            <span className="inline-flex size-9 items-center justify-center rounded-pill bg-paper/95 text-surface-foreground">
              <span className="icon-[lucide--play] size-4 translate-x-px rtl:-translate-x-px" aria-hidden="true" />
            </span>
          </span>
        </div>
        <div className="min-w-0 flex-1 py-0.5">
          <div className="flex items-center justify-between gap-2">
            <span
              dir="ltr"
              className="rounded-pill bg-surface-foreground px-2 py-1 text-[10px] font-bold uppercase tracking-[0.05em] text-surface"
            >
              {copy.shortsBadge}
            </span>
            <img src={PLATFORM_LOGOS.youtube} alt="" dir="ltr" className="size-5" />
          </div>
          <p className="mt-2 text-[15px] font-bold leading-snug">{item.title}</p>
          <p className="mt-1 text-[12px] leading-snug text-muted">{item.text}</p>
          <p className="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-muted">
            <AvatarFace name={item.author} size="sm" />
            {item.author}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`overflow-hidden rounded-card border border-line bg-paper text-surface-foreground ${
        dimmed ? "opacity-45" : ""
      }`}
    >
      <div className="flex flex-col sm:flex-row">
        <div className="relative h-[170px] shrink-0 bg-surface-foreground sm:h-auto sm:w-[42%]">
          {item.media && <img src={MEDIA_URLS[item.media]} alt="" className="h-full w-full object-cover" />}
          <span className="absolute inset-0 flex items-center justify-center bg-dark/10">
            <span className="inline-flex size-11 items-center justify-center rounded-pill bg-paper/95 text-surface-foreground">
              <span className="icon-[lucide--play] size-5 translate-x-px rtl:-translate-x-px" aria-hidden="true" />
            </span>
          </span>
          {item.duration && (
            <span
              dir="ltr"
              className="absolute bottom-2 end-2 rounded-field bg-dark/80 px-1.5 py-0.5 text-[11px] font-bold text-dark-foreground"
            >
              {item.duration}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[12px] font-semibold text-muted">{item.author}</p>
            <img src={PLATFORM_LOGOS.youtube} alt="" dir="ltr" className="size-5 shrink-0" />
          </div>
          <p className="mt-1 text-[15px] font-bold leading-snug">{item.title}</p>
          <p className="mt-1 text-[12px] leading-snug text-muted">{item.text}</p>
          <div className="mt-2.5 flex items-center gap-2">
            <AvatarFace name={item.author} size="sm" />
            <span className="text-[12px] font-semibold">{item.author}</span>
            <span className="text-[12px] text-muted">· {item.meta}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function FacebookArticle({ item, dimmed }: { readonly item: FeedItem; readonly dimmed: boolean }) {
  const { locale } = useDemo();
  const copy = getDictionary(locale).mockup;
  return (
    <article
      className={`rounded-card border border-line bg-paper px-3.5 py-3 text-surface-foreground ${
        dimmed ? "opacity-45" : ""
      }`}
    >
      <div className="flex items-center gap-2.5">
        <AvatarFace name={item.author} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold leading-tight">{item.author}</p>
          <p className="text-[12px] leading-tight text-muted">{item.meta}</p>
        </div>
        <img src={PLATFORM_LOGOS.facebook} alt="" dir="ltr" className="size-5 shrink-0" />
      </div>
      <p className="mt-2.5 text-[14px] leading-[1.6]">{item.text}</p>
      {item.media && (
        <img
          src={MEDIA_URLS[item.media]}
          alt=""
          className="mt-2.5 h-[160px] w-full rounded-field object-cover"
          loading="lazy"
        />
      )}
      <div className="mt-2.5 flex items-center justify-around border-t border-line pt-2 text-[12px] font-semibold text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="icon-[lucide--thumbs-up] size-4" aria-hidden="true" />
          {copy.fbLike}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="icon-[lucide--message-circle] size-4" aria-hidden="true" />
          {copy.fbComment}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="icon-[lucide--share-2] size-4" aria-hidden="true" />
          {copy.fbShare}
        </span>
      </div>
    </article>
  );
}

function FeedRow({ item }: { readonly item: FeedItem }) {
  const demo = useDemo();
  const copy = getDictionary(demo.locale).mockup;
  const evaluation = demo.evaluate(item);
  const [open, setOpen] = useState(false);
  const restored = evaluation.manual && evaluation.status === "none";
  const isHidden = evaluation.status === "hide";

  function chooseAction(action: RuleAction) {
    demo.setItemOverride(item.id, action);
    setOpen(false);
  }

  function restore() {
    demo.restoreItem(item.id);
    setOpen(false);
  }

  return (
    <div data-feed-item={item.id}>
      {evaluation.status !== "none" && evaluation.status !== "hide" && <StatusRibbon evaluation={evaluation} />}
      {restored && <StatusRibbon evaluation={evaluation} />}

      {isHidden ? (
        <HiddenPlaceholder item={item} evaluation={evaluation} />
      ) : item.platform === "x" ? (
        <XArticle item={item} dimmed={evaluation.status === "reduce"} />
      ) : item.platform === "youtube" ? (
        <YouTubeArticle item={item} dimmed={evaluation.status === "reduce"} />
      ) : (
        <FacebookArticle item={item} dimmed={evaluation.status === "reduce"} />
      )}

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((wasOpen) => !wasOpen)}
            className="inline-flex h-9 items-center gap-1.5 rounded-pill border border-dark-line bg-dark px-3 text-[13px] font-bold text-dark-foreground transition-colors hover:border-lilac"
          >
            <img src={ICON_128_URL} alt="" width="16" height="16" className="size-4 rounded-[4px]" />
            <span dir="ltr">Rot Mute</span>
            <span
              className={`icon-[lucide--chevron-down] size-3.5 text-dark-muted transition-transform ${
                open ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          {evaluation.status === "none" && !evaluation.manual && (
            <span className="text-[12px] text-dark-muted">{copy.noRuleMatchedHint}</span>
          )}
          {evaluation.status === "keep" && <span className="text-[12px] text-dark-muted">{copy.alwaysShownHint}</span>}
          {restored && <span className="text-[12px] text-dark-muted">{copy.restoredHint}</span>}
        </div>

        <div className="flex items-center gap-2">
          {evaluation.manual && (
            <button
              type="button"
              onClick={() => {
                demo.clearOverride(item.id);
                setOpen(false);
              }}
              className="inline-flex h-8 items-center rounded-pill border border-dark-line px-3 text-[12px] font-bold text-lilac transition-colors hover:border-lilac"
            >
              {copy.useMyRules}
            </button>
          )}
          {(evaluation.status === "reduce" ||
            evaluation.status === "hide" ||
            (evaluation.manual && evaluation.status !== "none")) && (
            <button
              type="button"
              onClick={restore}
              className="inline-flex h-8 items-center gap-1 rounded-pill bg-surface px-3 text-[12px] font-bold text-surface-foreground transition-colors hover:bg-primary-soft"
            >
              <span className="icon-[lucide--rotate-ccw] size-3.5" aria-hidden="true" />
              {copy.restore}
            </button>
          )}
        </div>
      </div>

      {open && (
        <div
          role="group"
          aria-label={copy.menuGroupAria(item.author)}
          className="mt-2 rounded-card border border-line-strong bg-paper p-3 text-surface-foreground shadow-pop"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2">
              <img src={ICON_128_URL} alt="" width="20" height="20" className="mt-0.5 size-5 shrink-0 rounded-[4px]" />
              <div>
                <p className="text-[14px] font-bold leading-snug">{copy.menuHeading}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-muted">{copy.menuSubheading}</p>
              </div>
            </div>
            <button
              type="button"
              aria-label={copy.closeMenuAria}
              onClick={() => setOpen(false)}
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-pill border border-line text-muted hover:bg-panel"
            >
              <span className="icon-[lucide--x] size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {ACTION_META.map((option) => {
              const selected = evaluation.manual && evaluation.status === option.action;
              return (
                <button
                  key={option.action}
                  type="button"
                  onClick={() => chooseAction(option.action)}
                  aria-pressed={selected}
                  className={`flex flex-col items-center gap-1 rounded-card border px-2 py-2.5 text-center transition-colors ${option.style} ${
                    selected ? "ring-2 ring-primary ring-offset-1" : ""
                  }`}
                >
                  <span className={`${option.icon} size-4`} aria-hidden="true" />
                  <span className="text-[13px] font-bold leading-none">{copy.actions[option.action]}</span>
                  <span className="text-[11px] font-medium leading-none opacity-80">
                    {copy.actionHelpers[option.action]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[12px] text-muted">
              {evaluation.status === "none" && !evaluation.manual
                ? copy.currentlyNotChanged
                : copy.currentlyLabel(evaluation.label, evaluation.reason)}
            </p>
            {evaluation.manual && (
              <button
                type="button"
                onClick={() => {
                  demo.clearOverride(item.id);
                  setOpen(false);
                }}
                className="text-[12px] font-bold text-primary hover:text-primary-strong"
              >
                {copy.letRulesDecide}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function PlatformFeeds() {
  const demo = useDemo();
  const copy = getDictionary(demo.locale).mockup;
  const [platform, setPlatform] = useState<PlatformId>("x");
  const items = itemsForPlatform(platform, demo.locale);
  const activeRuleCount = demo.mode === "custom" ? demo.rules.filter((rule) => rule.enabled).length : 2;

  return (
    <div
      data-ui
      aria-label={copy.feedAriaLabel}
      className="rounded-poster border border-dark-line bg-dark-panel p-3 text-dark-foreground lg:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label={copy.tabsAriaLabel} className="flex flex-wrap items-center gap-1.5">
          {TABS.map((tab) => {
            const selected = platform === tab.id;
            return (
              <button
                key={tab.id}
                id={`feed-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`feed-panel-${tab.id}`}
                onClick={() => setPlatform(tab.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-pill border px-3 text-[13px] font-bold transition-colors ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-dark-line bg-dark text-dark-muted hover:text-dark-foreground"
                }`}
              >
                <span
                  dir="ltr"
                  className="inline-flex size-5 items-center justify-center rounded-pill bg-paper"
                  aria-hidden="true"
                >
                  <img src={tab.logo} alt="" className="h-3.5 w-3.5 object-contain" />
                </span>
                <span dir="ltr">{tab.name}</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={demo.resetDemo}
          className="inline-flex h-9 items-center gap-1.5 rounded-pill border border-dark-line bg-dark px-3 text-[12px] font-bold text-dark-muted transition-colors hover:border-lilac hover:text-dark-foreground"
        >
          <span className="icon-[lucide--refresh-cw] size-3.5" aria-hidden="true" />
          {copy.reset}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
        <span className="inline-flex items-center gap-1.5 rounded-pill border border-dark-line bg-dark px-2.5 py-1 font-semibold text-dark-muted">
          <span className={`size-1.5 rounded-pill ${demo.active ? "bg-kept" : "bg-reduced"}`} aria-hidden="true" />
          {demo.active
            ? copy.activeRulesSummary(copy.modes[demo.mode].title, activeRuleCount)
            : copy.pausedSummary(0)}
        </span>
        <span className="text-dark-muted">{copy.liveHint}</span>
      </div>

      {!demo.active && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-card border border-reduced-line/50 bg-reduced-bg px-3 py-2.5 text-reduced">
          <p className="text-[13px] font-semibold">{copy.pausedBanner}</p>
          <button
            type="button"
            onClick={() => demo.setActive(true)}
            className="inline-flex h-8 items-center gap-1 rounded-pill bg-reduced px-3 text-[12px] font-bold text-paper"
          >
            <span className="icon-[lucide--play] size-3" aria-hidden="true" />
            {copy.resume}
          </button>
        </div>
      )}

      <div
        id={`feed-panel-${platform}`}
        role="tabpanel"
        aria-labelledby={`feed-tab-${platform}`}
        className="mt-3 flex flex-col gap-4"
      >
        {items.map((item) => (
          <FeedRow key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
