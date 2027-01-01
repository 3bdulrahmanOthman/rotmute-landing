"use client";

import * as React from "react";
import type { Locale } from "../../i18n";

export interface UseCasesBentoProps {
  readonly locale: Locale;
  readonly className?: string;
}

/* ------------------------------------------------------------------ */
/*  Data & helpers                                                     */
/* ------------------------------------------------------------------ */

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const COPY = {
  en: {
    topStatus: "Local-first",
    topBadge: "Chrome & Firefox · 7 feeds",
    heroTitle: "Less rot.",
    heroTitleAccent: "More you.",
    heroSubtitle: "Your feeds, shaped by rules you write — exam week to deep work.",
    heroStatLabel: "Noise muted this month",
    heroStatDelta: "+18.4% calmer",
    heroStatPeriod: "30d",
    heroStripLabel: "Daily calm ratio",
    heroToday: "Today",
    cardsTitle: "Preset rules",
    cardsAria: "Stacked rule presets. Click a card to bring it forward.",
    cardChipHint: "Rule card",
    gaugeTitle: "Filter mode",
    gaugeLive: "preview",
    gaugeUnit: "muted/hr",
    gaugeSub: (pct: number) => `≈ ${pct}% noise softened`,
    gaugeModes: [
      { id: "Balanced", label: "Balanced", value: 42, pct: 64 },
      { id: "Clean", label: "Clean", value: 78, pct: 91 },
      { id: "Review", label: "Review", value: 56, pct: 74 },
    ] as const,
    chartTitle: "Focus vs Unfiltered feed",
    chartSeriesA: "With Rot Mute",
    chartSeriesB: "Unfiltered feed",
    chartGain: (pct: string) => `+${pct}% calm time`,
    chartRanges: ["1W", "1M", "1Y"] as const,
    chartLabels: {
      "1W": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"],
      "1M": ["4w", "3w", "2w", "1w", "Today"],
      "1Y": ["Jan", "Mar", "May", "Jul", "Sep", "Nov", "Now"],
    },
    allocTitle: "Feed breakdown",
    allocSubtitle: "items evaluated",
    allocItems: [
      { key: "kept", label: "Kept", value: 482, color: "var(--color-kept)" },
      { key: "reduced", label: "Reduced", value: 318, color: "var(--color-reduced)" },
      { key: "blurred", label: "Blurred", value: 196, color: "var(--color-blur)" },
      { key: "hidden", label: "Hidden", value: 288, color: "var(--color-hidden)" },
    ],
    accentTitle: "Popup control",
    accentStatusActive: "Active",
    accentStatusPaused: "Paused",
    accentSubActive: "Filtering 7 supported platforms",
    accentSubPaused: "Original feed shown · rules kept",
    accentNextLabel: "Local sync",
    accentNextValue: "On-device",
    accentRows: [
      ["Saved rules", "12 active"],
      ["Network calls", "0 requests"],
      ["Fail-open", "Always on"],
    ] as const,
    accentStatLabel: "Items spared today",
    accentStatSub: "Restorable in one click",
    accentStripLabel: "Last 10 sessions",
    accentBtnActive: "Pause filtering",
    accentBtnPaused: "Resume filtering",
    customTitle: "Custom phrase",
    customBadge: "Kept",
    customPhrase: "“open studio”",
    customSub: "Exact match · Always shown",
    customMin: "Exact phrase",
    customMax: "Never filtered",
    customFootLabel: "Fallback rule",
    customFootValue: "No catalogue match needed",
    streamTitle: "On-device evaluation",
    streamAgo: (s: number) => `${s}s ago`,
    streamMain: "100% local",
    streamSub: "IndexedDB · rot-mute profile",
    streamTarget: "0 server calls",
    streamStats: [
      ["Evaluated", "2,418"],
      ["Network calls", "0"],
      ["Fail-open", "100%"],
    ] as const,
    activityTitle: "Recent rule decisions",
    restoreLabel: "Restore",
    restoredLabel: "Restored",
    activity: [
      {
        id: "a1",
        kind: "hide" as const,
        title: "Exam week · Cryptocurrency",
        detail: "Rule: Cryptocurrency → Hide",
        badge: "Hidden",
        time: "2m",
      },
      {
        id: "a2",
        kind: "reduce" as const,
        title: "Deep work · AI Tool Ads",
        detail: "Rule: AI Tool Advertising → Reduce",
        badge: "Reduced",
        time: "14m",
      },
      {
        id: "a3",
        kind: "keep" as const,
        title: "Keep your corner · “open studio”",
        detail: "Custom phrase → Always shown",
        badge: "Kept",
        time: "1h",
      },
      {
        id: "a4",
        kind: "pause" as const,
        title: "Pause on your terms",
        detail: "One switch pauses without deleting rules",
        badge: "Saved",
        time: "3h",
      },
    ],
    cards: [
      {
        id: "c3",
        label: "Open studio",
        tag: "Kept",
        rule: "“open studio” → Keep",
        meta: "Custom phrase · Always shown",
        stat: "100%",
        color: "var(--color-kept)",
        color2: "#22c55e",
        ink: "#ffffff",
      },
      {
        id: "c2",
        label: "Deep work",
        tag: "Reduced",
        rule: "AI Tool Ads → Reduce",
        meta: "Rage bait & sponsored dimmed",
        stat: "−68%",
        color: "var(--color-reduced)",
        color2: "#f59e0b",
        ink: "#ffffff",
      },
      {
        id: "c1",
        label: "Exam week",
        tag: "Hidden",
        rule: "Cryptocurrency → Hide",
        meta: "Focus preset · Restorable",
        stat: "−92%",
        color: "var(--color-primary)",
        color2: "var(--color-primary-deep)",
        ink: "#ffffff",
      },
    ],
  },
  ar: {
    topStatus: "محلي أولاً",
    topBadge: "Chrome وFirefox · 7 منصّات",
    heroTitle: "ضوضاء أقل.",
    heroTitleAccent: "تركيز أكثر.",
    heroSubtitle: "خلاصاتك، تشكّلها قواعد تكتبها أنت — من أسبوع الامتحانات إلى العمل العميق.",
    heroStatLabel: "الضوضاء المكتومة هذا الشهر",
    heroStatDelta: "+18.4% أهدأ",
    heroStatPeriod: "30 يوماً",
    heroStripLabel: "نسبة الهدوء اليومية",
    heroToday: "اليوم",
    cardsTitle: "قواعد جاهزة",
    cardsAria: "بطاقات قواعد متراكبة. انقر على أي بطاقة لإظهارها في المقدمة.",
    cardChipHint: "بطاقة قاعدة",
    gaugeTitle: "وضع التصفية",
    gaugeLive: "معاينة",
    gaugeUnit: "مكتوم/س",
    gaugeSub: (pct: number) => `≈ ${pct}% ضوضاء أقل`,
    gaugeModes: [
      { id: "Balanced", label: "متوازن", value: 42, pct: 64 },
      { id: "Clean", label: "نظيف", value: 78, pct: 91 },
      { id: "Review", label: "مراجعة", value: 56, pct: 74 },
    ] as const,
    chartTitle: "التركيز مقابل الخلاصة دون تصفية",
    chartSeriesA: "مع Rot Mute",
    chartSeriesB: "الخلاصة دون تصفية",
    chartGain: (pct: string) => `+${pct}% وقت هادئ`,
    chartRanges: ["1W", "1M", "1Y"] as const,
    chartLabels: {
      "1W": ["الإث", "الثل", "الأرب", "الخم", "الجم", "السب", "اليوم"],
      "1M": ["4 أس", "3 أس", "2 أس", "1 أس", "اليوم"],
      "1Y": ["يناير", "مارس", "مايو", "يوليو", "سبتمبر", "نوفمبر", "الآن"],
    },
    allocTitle: "توزيع الخلاصة",
    allocSubtitle: "عنصر تم تقييمه",
    allocItems: [
      { key: "kept", label: "مُبقى", value: 482, color: "var(--color-kept)" },
      { key: "reduced", label: "مقلّل", value: 318, color: "var(--color-reduced)" },
      { key: "blurred", label: "مموّه", value: 196, color: "var(--color-blur)" },
      { key: "hidden", label: "مخفي", value: 288, color: "var(--color-hidden)" },
    ],
    accentTitle: "تحكّم النافذة",
    accentStatusActive: "نشط",
    accentStatusPaused: "متوقف مؤقتاً",
    accentSubActive: "يُصفّي 7 منصّات مدعومة",
    accentSubPaused: "الخلاصة الأصلية ظاهرة · قواعدك محفوظة",
    accentNextLabel: "التخزين المحلي",
    accentNextValue: "على جهازك",
    accentRows: [
      ["القواعد المحفوظة", "12 نشطة"],
      ["اتصالات الشبكة", "0 طلبات"],
      ["الأمان عند الشك", "مفعّل دائماً"],
    ] as const,
    accentStatLabel: "عناصر تمت تصفيتها اليوم",
    accentStatSub: "قابلة للاستعادة بنقرة واحدة",
    accentStripLabel: "آخر 10 جلسات",
    accentBtnActive: "إيقاف التصفية مؤقتاً",
    accentBtnPaused: "استئناف التصفية",
    customTitle: "عبارة مخصّصة",
    customBadge: "مُبقى",
    customPhrase: "«مرسم مفتوح»",
    customSub: "تطابق حرفي · يظهر دائماً",
    customMin: "عبارة حرفية",
    customMax: "لا يُصفّى أبداً",
    customFootLabel: "قاعدة بديلة",
    customFootValue: "لا يشترط تطابقاً في الدليل",
    streamTitle: "تقييم محلي على الجهاز",
    streamAgo: (s: number) => `قبل ${s} ث`,
    streamMain: "100% محلي",
    streamSub: "IndexedDB · ملف rot-mute",
    streamTarget: "0 طلبات خادم",
    streamStats: [
      ["تم تقييمه", "2,418"],
      ["اتصالات الشبكة", "0"],
      ["إبقاء عند الشك", "100%"],
    ] as const,
    activityTitle: "أحدث قرارات القواعد",
    restoreLabel: "استعادة",
    restoredLabel: "تمت الاستعادة",
    activity: [
      {
        id: "a1",
        kind: "hide" as const,
        title: "أسبوع الامتحانات · العملات الرقمية",
        detail: "القاعدة: العملات الرقمية ← إخفاء",
        badge: "مخفي",
        time: "2 د",
      },
      {
        id: "a2",
        kind: "reduce" as const,
        title: "العمل العميق · إعلانات الذكاء الاصطناعي",
        detail: "القاعدة: إعلانات أدوات الذكاء الاصطناعي ← تقليل",
        badge: "مقلّل",
        time: "14 د",
      },
      {
        id: "a3",
        kind: "keep" as const,
        title: "احتفظ بمساحتك · «مرسم مفتوح»",
        detail: "عبارة مخصّصة ← يظهر دائماً",
        badge: "مُبقى",
        time: "1 س",
      },
      {
        id: "a4",
        kind: "pause" as const,
        title: "توقّف على هواك",
        detail: "مفتاح واحد يوقف التصفية دون حذف قواعدك",
        badge: "محفوظ",
        time: "3 س",
      },
    ],
    cards: [
      {
        id: "c3",
        label: "مرسم مفتوح",
        tag: "مُبقى",
        rule: "«مرسم مفتوح» ← إبقاء",
        meta: "عبارة مخصّصة · يظهر دائماً",
        stat: "100%",
        color: "var(--color-kept)",
        color2: "#22c55e",
        ink: "#ffffff",
      },
      {
        id: "c2",
        label: "العمل العميق",
        tag: "مقلّل",
        rule: "إعلانات AI ← تقليل",
        meta: "إعتام إثارة الغضب والمموّل",
        stat: "−68%",
        color: "var(--color-reduced)",
        color2: "#f59e0b",
        ink: "#ffffff",
      },
      {
        id: "c1",
        label: "أسبوع الامتحانات",
        tag: "مخفي",
        rule: "العملات الرقمية ← إخفاء",
        meta: "نمط تركيز · قابل للاستعادة",
        stat: "−92%",
        color: "var(--color-primary)",
        color2: "var(--color-primary-deep)",
        ink: "#ffffff",
      },
    ],
  },
} as const;

type BentoCopy = (typeof COPY)["en"] | (typeof COPY)["ar"];

function walk(seed: number, n: number, start: number, drift: number, vol: number) {
  let h = seed;
  const rnd = () => {
    h = (h * 16807) % 2147483647;
    return h / 2147483647;
  };
  const out: number[] = [];
  let v = start;
  for (let i = 0; i < n; i++) {
    v *= 1 + drift + (rnd() - 0.5) * vol;
    out.push(v);
  }
  return out.map((_, i) => {
    const w = out.slice(Math.max(0, i - 3), i + 1);
    return w.reduce((s, x) => s + x, 0) / w.length;
  });
}

const FOCUS_HISTORY = walk(13, 365, 42, 0.0022, 0.055);
const UNFILTERED_HISTORY = walk(19, 365, 42, 0.0005, 0.048);

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function useReducedMotion() {
  const [r, setR] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setR(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return r;
}

function useMounted() {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return on;
}

function useCountUp(target: number, enabled: boolean, duration = 1200) {
  const [v, setV] = React.useState(enabled ? 0 : target);
  React.useEffect(() => {
    if (!enabled) {
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setV(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled, duration]);
  return v;
}

function smooth(pts: ReadonlyArray<readonly [number, number]>) {
  return pts
    .map(([x, y], i) => {
      if (i === 0) return `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      const [px, py] = pts[i - 1];
      const m = (px + x) / 2;
      return `C ${m.toFixed(1)} ${py.toFixed(1)}, ${m.toFixed(1)} ${y.toFixed(1)}, ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

/* ------------------------------------------------------------------ */
/*  Shell                                                              */
/* ------------------------------------------------------------------ */

function Tile({
  title,
  action,
  className,
  style,
  children,
}: {
  title?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cx(
        "relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-line bg-paper p-5 text-surface-foreground shadow-panel transition-colors",
        className
      )}
      style={style}
    >
      {(title || action) && (
        <header className="mb-4 flex items-center justify-between gap-3">
          {title && <h3 className="text-[13px] font-semibold text-muted">{title}</h3>}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

function Pills<T extends string>({
  value,
  options,
  labels,
  onChange,
  ariaLabel,
}: {
  value: T;
  options: readonly T[];
  labels?: Record<string, string>;
  onChange: (v: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex rounded-full border border-line bg-surface p-0.5"
    >
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          className={cx(
            "rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            o === value
              ? "bg-surface-foreground text-paper"
              : "text-muted hover:text-surface-foreground"
          )}
        >
          {labels ? labels[o] : o}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero Tile                                                          */
/* ------------------------------------------------------------------ */

function HeroTile({
  copy,
  locale,
  reduced,
}: {
  copy: BentoCopy;
  locale: Locale;
  reduced: boolean;
}) {
  const mounted = useMounted();
  const target = 1284;
  const shown = useCountUp(target, !reduced);
  const [hover, setHover] = React.useState<number | null>(null);

  const daily = React.useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => {
        const raw = Math.sin(i * 0.7 + 1.1) * 0.4 + Math.cos(i * 1.9) * 0.3;
        return Math.round(52 + raw * 38);
      }),
    []
  );
  const maxVal = Math.max(...daily);

  const dayLabel = (i: number) => {
    const d = new Date(2026, 11, 29);
    d.setDate(d.getDate() - (daily.length - 1 - i));
    return d.toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Tile className="sm:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-1">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-surface-foreground sm:text-[34px]">
            {copy.heroTitle}{" "}
            <span className="text-primary">{copy.heroTitleAccent}</span>
          </p>
          <p className="mt-1.5 max-w-[38ch] text-[14px] leading-relaxed text-muted">
            {copy.heroSubtitle}
          </p>
        </div>
        <div className="text-start sm:text-end">
          <p className="text-[12px] font-medium text-muted">{copy.heroStatLabel}</p>
          <p className="font-mono text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-surface-foreground sm:text-[40px]">
            {Math.round(shown).toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}
          </p>
          <p className="mt-1.5 font-mono text-[12px] tabular-nums">
            <span className="font-semibold text-primary">{copy.heroStatDelta}</span>
            <span className="text-muted"> · {copy.heroStatPeriod}</span>
          </p>
        </div>
      </div>

      {/* 30-day calm strip */}
      <div className="mt-6 flex flex-1 flex-col">
        <div
          className="flex flex-1 items-end gap-[3px]"
          style={{ minHeight: 68 }}
          onPointerLeave={() => setHover(null)}
        >
          {daily.map((d, i) => {
            const h = 20 + (d / maxVal) * 80;
            const highCalm = d >= 56;
            return (
              <button
                key={i}
                type="button"
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                aria-label={`${dayLabel(i)}: ${d}%`}
                className="relative flex-1 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                style={{
                  height: mounted ? `${h}%` : "8%",
                  background: highCalm ? "var(--color-primary)" : "var(--color-lilac)",
                  opacity:
                    hover === null
                      ? highCalm
                        ? 0.52 + (d / maxVal) * 0.48
                        : 0.55
                      : hover === i
                        ? 1
                        : 0.25,
                  transition: `height 850ms ${EASE} ${i * 14}ms, opacity 200ms ease`,
                }}
              />
            );
          })}
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-muted">
          <span>{dayLabel(0)}</span>
          <span className="font-medium text-surface-foreground" aria-live="polite">
            {hover !== null ? `${dayLabel(hover)} · ${daily[hover]}%` : copy.heroStripLabel}
          </span>
          <span>{copy.heroToday}</span>
        </div>
      </div>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Stacked Rule Preset Cards                                          */
/* ------------------------------------------------------------------ */

function CardsTile({ copy, reduced }: { copy: BentoCopy; reduced: boolean }) {
  const [order, setOrder] = React.useState(() => copy.cards.map((c) => c.id));
  const mounted = useMounted();
  const PEEK = 44;
  const depth = order.length - 1;
  const front = copy.cards.find((c) => c.id === order[order.length - 1])!;
  const [glare, setGlare] = React.useState(30);
  const dragGlare = React.useRef(false);

  React.useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      setGlare((g) => (dragGlare.current ? g : 30 + Math.sin((now - t0) / 2600) * 30));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <Tile
      title={
        <span>
          {copy.cardsTitle}{" "}
          <sup className="font-mono text-[10px] text-primary">{copy.cards.length}</sup>
        </span>
      }
      className="lg:col-start-3 lg:row-start-1"
    >
      <div
        className="relative -mx-5 -mb-5 flex flex-1 flex-col justify-end overflow-hidden pt-1"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          dragGlare.current = true;
          setGlare(((e.clientX - r.left) / r.width) * 100);
        }}
        onPointerLeave={() => {
          dragGlare.current = false;
        }}
        aria-label={copy.cardsAria}
      >
        <div className="relative">
          {order.map((id, pos) => {
            const c = copy.cards.find((x) => x.id === id)!;
            const fromFront = order.length - 1 - pos;
            const isFront = fromFront === 0;
            return (
              <button
                key={id}
                type="button"
                onClick={() => !isFront && setOrder((o) => [...o.filter((x) => x !== id), id])}
                aria-label={`${c.label} — ${c.tag}${isFront ? "" : ""}`}
                aria-pressed={isFront}
                className="group absolute left-1/2 block w-[calc(100%-32px)] max-w-[300px] rounded-[14px] p-0 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                style={{
                  top: (depth - fromFront) * PEEK,
                  zIndex: pos + 1,
                  transform: `translateX(-50%) scale(${1 - fromFront * 0.055}) translateY(${mounted ? 0 : 18}px)`,
                  transformOrigin: "top center",
                  opacity: mounted ? 1 : 0,
                  color: c.ink,
                  boxShadow: "0 -10px 26px -14px rgba(20, 17, 38, 0.55)",
                  transition: reduced
                    ? "none"
                    : `top 600ms cubic-bezier(0.34, 1.35, 0.64, 1), transform 600ms cubic-bezier(0.34, 1.35, 0.64, 1), opacity 480ms ease ${pos * 80}ms`,
                  cursor: isFront ? "default" : "pointer",
                }}
              >
                <span className="relative block w-full" style={{ paddingTop: "62%" }}>
                  <span
                    className="absolute inset-0 overflow-hidden rounded-[14px]"
                    style={{
                      backgroundImage: [
                        "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 36%)",
                        `linear-gradient(135deg, ${c.color} 0%, ${c.color2} 100%)`,
                      ].join(", "),
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.38), inset 0 0 0 1px rgba(255,255,255,0.12)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          "linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.38) 38%, rgba(216,180,254,0.32) 52%, transparent 72%)",
                        backgroundSize: "240% 100%",
                        backgroundPosition: `${glare + fromFront * 18}% 0`,
                        mixBlendMode: "soft-light",
                        transition: "background-position 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                  </span>

                  <span className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-4 pt-3.5">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 2 4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3Z" />
                        </svg>
                      </span>
                      <span className="truncate text-[13px] font-bold">{c.label}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">
                      {c.tag}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}

          <div
            aria-hidden="true"
            className="invisible mx-auto w-[calc(100%-32px)] max-w-[300px] shrink-0"
            style={{ marginTop: depth * PEEK }}
          >
            <div style={{ paddingTop: "32%" }} />
          </div>
        </div>

        {/* Frosted footer panel */}
        <div
          className="relative z-10 flex shrink-0 items-end justify-between gap-3 border-t border-line bg-paper/80 px-5 pb-4"
          style={{
            height: 86,
            backdropFilter: "blur(16px) saturate(1.25)",
            WebkitBackdropFilter: "blur(16px) saturate(1.25)",
          }}
          aria-live="polite"
        >
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-surface-foreground">{front.rule}</p>
            <p className="mt-0.5 truncate text-[11px] text-muted">{front.meta}</p>
          </div>
          <p className="shrink-0 font-mono text-[15px] font-semibold tabular-nums text-primary">
            {front.stat}
          </p>
        </div>
      </div>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Noise Filter Semicircle Gauge                                      */
/* ------------------------------------------------------------------ */

function GaugeTile({ copy, reduced }: { copy: BentoCopy; reduced: boolean }) {
  const [modeId, setModeId] = React.useState<"Balanced" | "Clean" | "Review">("Balanced");
  const mode = copy.gaugeModes.find((m) => m.id === modeId) ?? copy.gaugeModes[0];
  const t = Math.min(1, mode.pct / 100);
  const R = 62;
  const len = Math.PI * R;
  const angle = -90 + t * 180;
  const labelsMap = Object.fromEntries(copy.gaugeModes.map((m) => [m.id, m.label]));

  return (
    <Tile
      title={copy.gaugeTitle}
      className="lg:col-start-4 lg:row-start-1"
      action={
        <span className="rounded-full bg-primary-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-primary">
          {copy.gaugeLive}
        </span>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative" style={{ width: 150, height: 86 }}>
          <svg width="150" height="86" viewBox="0 0 150 86" aria-hidden="true">
            <path
              d="M 13 78 A 62 62 0 0 1 137 78"
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              style={{ stroke: "var(--color-panel-strong)" }}
            />
            <path
              d="M 13 78 A 62 62 0 0 1 137 78"
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={len}
              style={{
                stroke: "var(--color-primary)",
                strokeDashoffset: len * (1 - t),
                transition: reduced ? "none" : `stroke-dashoffset 800ms ${EASE}`,
              }}
            />
            <g
              style={{
                transform: `rotate(${angle}deg)`,
                transformOrigin: "75px 78px",
                transition: reduced ? "none" : `transform 800ms ${EASE}`,
              }}
            >
              <line
                x1="75"
                y1="78"
                x2="75"
                y2="30"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ stroke: "var(--color-surface-foreground)" }}
              />
            </g>
            <circle cx="75" cy="78" r="5" style={{ fill: "var(--color-surface-foreground)" }} />
          </svg>
        </div>
        <p className="mt-2 font-mono text-[26px] font-semibold leading-none tabular-nums text-surface-foreground">
          {mode.value}{" "}
          <span className="text-[12px] font-medium text-muted">{copy.gaugeUnit}</span>
        </p>
        <p className="mt-1 font-mono text-[11px] tabular-nums text-muted">
          {copy.gaugeSub(mode.pct)}
        </p>
      </div>
      <div className="mt-4 flex justify-center">
        <Pills
          ariaLabel={copy.gaugeTitle}
          value={modeId}
          options={["Balanced", "Clean", "Review"] as const}
          labels={labelsMap}
          onChange={setModeId}
        />
      </div>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Focus vs Unfiltered Feed Area Chart                                */
/* ------------------------------------------------------------------ */

type Range = "1W" | "1M" | "1Y";

function ChartTile({ copy, reduced }: { copy: BentoCopy; reduced: boolean }) {
  const uid = React.useId().replace(/:/g, "");
  const [range, setRange] = React.useState<Range>("1M");
  const [hover, setHover] = React.useState<number | null>(null);
  const mounted = useMounted();

  const take = { "1W": 8, "1M": 31, "1Y": FOCUS_HISTORY.length }[range];
  const step = range === "1Y" ? 7 : 1;
  const pick = (arr: number[]) =>
    arr.slice(-take).filter((_, i, a) => i % step === 0 || i === a.length - 1);

  const a = pick(FOCUS_HISTORY);
  const b = pick(UNFILTERED_HISTORY);
  const W = 640;
  const H = 220;
  const lo = Math.min(...a, ...b);
  const hi = Math.max(...a, ...b);
  const y = (v: number) => H - 16 - ((v - lo) / (hi - lo || 1)) * (H - 40);
  const pa = a.map((v, i) => [(i / (a.length - 1)) * W, y(v)] as const);
  const pb = b.map((v, i) => [(i / (b.length - 1)) * W, y(v)] as const);
  const la = smooth(pa);
  const lb = smooth(pb);
  const idx = hover ?? a.length - 1;
  const gain = (((a[a.length - 1] / b[b.length - 1]) - 1) * 100).toFixed(1);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHover(
      Math.max(
        0,
        Math.min(a.length - 1, Math.round(((e.clientX - r.left) / r.width) * (a.length - 1)))
      )
    );
  };

  const left = `${(pa[idx][0] / W) * 100}%`;

  return (
    <Tile
      title={copy.chartTitle}
      className="sm:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-span-2 lg:row-start-2"
      action={
        <Pills
          ariaLabel={copy.chartTitle}
          value={range}
          options={copy.chartRanges}
          onChange={setRange}
        />
      }
    >
      <div className="flex flex-wrap items-end gap-x-8 gap-y-2">
        <div>
          <p className="flex items-center gap-2 text-[12px] text-muted">
            <span className="h-[3px] w-4 rounded-full bg-primary" aria-hidden="true" />
            {copy.chartSeriesA}
          </p>
          <p className="mt-1 font-mono text-[22px] font-semibold tabular-nums text-surface-foreground">
            {Math.round(a[idx])} <span className="text-[12px] text-muted">pts</span>
          </p>
        </div>
        <div>
          <p className="flex items-center gap-2 text-[12px] text-muted">
            <span className="h-0 w-4 border-t-2 border-dashed border-faint" aria-hidden="true" />
            {copy.chartSeriesB}
          </p>
          <p className="mt-1 font-mono text-[22px] font-semibold tabular-nums text-muted">
            {Math.round(b[idx])} <span className="text-[12px] text-faint">pts</span>
          </p>
        </div>
        <span className="ms-auto rounded-full bg-primary-soft px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-primary">
          {copy.chartGain(gain)}
        </span>
      </div>

      <div
        dir="ltr"
        className="relative mt-4 flex-1 touch-pan-y"
        style={{ minHeight: 220 }}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        role="img"
        aria-label={`${copy.chartSeriesA} vs ${copy.chartSeriesB}`}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-f`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--color-primary)" stopOpacity="0.22" />
              <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <line
              key={f}
              x1={0}
              x2={W}
              y1={H * f}
              y2={H * f}
              vectorEffect="non-scaling-stroke"
              strokeDasharray="1 5"
              style={{ stroke: "var(--color-line-strong)" }}
            />
          ))}
          <path
            d={`${la} L ${W} ${H} L 0 ${H} Z`}
            fill={`url(#${uid}-f)`}
            style={{ opacity: mounted ? 1 : 0, transition: "opacity 800ms ease 300ms" }}
          />
          <path
            d={lb}
            fill="none"
            strokeWidth={1.6}
            strokeDasharray="4 5"
            vectorEffect="non-scaling-stroke"
            style={{ stroke: "var(--color-faint)" }}
          />
          <path
            key={range}
            d={la}
            fill="none"
            strokeWidth={2.5}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            style={{
              stroke: "var(--color-primary)",
              strokeDasharray: 1,
              strokeDashoffset: mounted || reduced ? 0 : 1,
              transition: reduced ? "none" : `stroke-dashoffset 1200ms ${EASE}`,
            }}
          />
        </svg>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-line-strong"
          style={{ left, opacity: hover !== null ? 1 : 0 }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-primary"
          style={{ left, top: `${(pa[idx][1] / H) * 100}%` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-faint"
          style={{ left, top: `${(pb[idx][1] / H) * 100}%`, opacity: hover !== null ? 1 : 0 }}
        />
      </div>
      <div className="mt-3 flex justify-between font-mono text-[11px] text-muted" aria-hidden="true">
        {copy.chartLabels[range].map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Feed Breakdown (Segmented Allocation Bar)                          */
/* ------------------------------------------------------------------ */

function BreakdownTile({ copy, locale }: { copy: BentoCopy; locale: Locale }) {
  const mounted = useMounted();
  const total = copy.allocItems.reduce((s, a) => s + a.value, 0);
  const [hover, setHover] = React.useState<number | null>(null);

  return (
    <Tile title={copy.allocTitle} className="lg:col-start-3 lg:row-start-2">
      <div className="flex items-baseline gap-2">
        <p className="font-mono text-[22px] font-semibold tabular-nums text-surface-foreground">
          {total.toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}
        </p>
        <span className="text-[11px] text-muted">{copy.allocSubtitle}</span>
      </div>
      <div className="mt-4 flex h-9 gap-1" onPointerLeave={() => setHover(null)}>
        {copy.allocItems.map((a, i) => (
          <span
            key={a.key}
            onPointerEnter={() => setHover(i)}
            className="rounded-[8px]"
            style={{
              flexBasis: mounted ? `${(a.value / total) * 100}%` : `${100 / copy.allocItems.length}%`,
              background: a.color,
              opacity: hover === null || hover === i ? 1 : 0.28,
              transition: `flex-basis 950ms ${EASE} ${160 + i * 60}ms, opacity 200ms ease`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {copy.allocItems.map((a, i) => (
          <li
            key={a.key}
            className="flex cursor-default items-center justify-between gap-2 text-[12px]"
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
          >
            <span className="flex items-center gap-2 text-surface-foreground">
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ background: a.color }}
                aria-hidden="true"
              />
              {a.label}
            </span>
            <span className="font-mono tabular-nums text-muted">
              {((a.value / total) * 100).toFixed(0)}%
            </span>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Solid Brand Accent Tile — Pause / Resume Control                   */
/* ------------------------------------------------------------------ */

function AccentControlTile({ copy }: { copy: BentoCopy }) {
  const [paused, setPaused] = React.useState(false);
  const sessions = [0.62, 0.72, 0.54, 0.84, 0.76, 0.9, 0.86, 0.96, 0.82, 1];

  return (
    <section className="relative flex min-w-0 flex-col overflow-hidden rounded-[26px] bg-primary p-5 text-primary-foreground shadow-panel lg:col-start-4 lg:row-span-2 lg:row-start-2">
      <header className="flex items-center justify-between gap-2">
        <h3 className="text-[13px] font-semibold text-white/80">{copy.accentTitle}</h3>
        <span
          className={cx(
            "flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold",
            paused ? "bg-reduced-bg text-reduced" : "bg-white/15 text-white"
          )}
        >
          <span
            className={cx("size-1.5 rounded-full", paused ? "bg-reduced" : "bg-kept-bg")}
            aria-hidden="true"
          />
          {paused ? copy.accentStatusPaused : copy.accentStatusActive}
        </span>
      </header>

      <p className="mt-5 font-mono text-[48px] font-semibold leading-none tracking-[-0.05em] tabular-nums">
        {paused ? "0" : "7"}
        <span className="ms-1.5 text-[20px] font-medium text-lilac">/7</span>
      </p>
      <p className="mt-1.5 text-[12.5px] font-medium text-white/80">
        {paused ? copy.accentSubPaused : copy.accentSubActive}
      </p>

      <div className="mt-5 rounded-2xl bg-white/10 p-3">
        <div className="flex items-baseline justify-between text-[12px] font-semibold">
          <span className="text-white/75">{copy.accentNextLabel}</span>
          <span className="font-mono text-white">{copy.accentNextValue}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-lilac transition-all duration-500"
            style={{ width: paused ? "18%" : "100%" }}
          />
        </div>
      </div>

      <dl className="mt-4 space-y-2 text-[12px]">
        {copy.accentRows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-2">
            <dt className="text-white/75">{k}</dt>
            <dd className="font-mono font-semibold tabular-nums text-white">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto pt-6">
        <p className="text-[12px] font-semibold text-white/75">{copy.accentStatLabel}</p>
        <p className="mt-0.5 font-mono text-[22px] font-semibold tabular-nums text-white">
          {paused ? "0" : "46"}
        </p>
        <p className="text-[11.5px] text-white/70">{copy.accentStatSub}</p>

        <div className="mt-5 flex h-11 items-end gap-1" aria-hidden="true">
          {sessions.map((s, i) => (
            <span
              key={i}
              className="flex-1 rounded-[4px] bg-white transition-opacity"
              style={{
                height: `${s * 100}%`,
                opacity: paused ? 0.14 : 0.18 + (i / sessions.length) * 0.62,
              }}
            />
          ))}
        </div>
        <p className="mt-1.5 font-mono text-[10px] text-white/65">{copy.accentStripLabel}</p>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="mt-4 w-full cursor-pointer rounded-2xl bg-dark py-3 text-[13.5px] font-bold text-paper transition-transform hover:bg-dark-panel active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilac focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          {paused ? copy.accentBtnPaused : copy.accentBtnActive}
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Custom Phrase & Keep Rule Tile                                     */
/* ------------------------------------------------------------------ */

function CustomPhraseTile({ copy }: { copy: BentoCopy }) {
  return (
    <Tile
      title={copy.customTitle}
      className="lg:col-start-3 lg:row-start-3"
      action={
        <span className="rounded-full border border-kept-line bg-kept-bg px-2.5 py-0.5 text-[10.5px] font-bold text-kept">
          {copy.customBadge}
        </span>
      }
    >
      <p className="text-[21px] font-bold leading-tight text-surface-foreground">
        {copy.customPhrase}
      </p>
      <p className="mt-1 text-[11.5px] text-muted">{copy.customSub}</p>

      <div className="relative mt-6 h-9" aria-hidden="true">
        <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-panel-strong" />
        <div
          className="absolute top-1/2 h-9 w-[64%] -translate-y-1/2 rounded-[10px] start-[18%]"
          style={{
            background:
              "repeating-linear-gradient(135deg, rgba(21,128,61,0.18) 0 6px, rgba(21,128,61,0.08) 6px 12px)",
            boxShadow: "inset 0 0 0 1px rgba(21,128,61,0.45)",
          }}
        />
        <div className="absolute start-1/2 top-1/2 h-12 w-[3px] -translate-y-1/2 rounded-full bg-kept" />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10.5px] text-muted">
        <span>{copy.customMin}</span>
        <span>{copy.customMax}</span>
      </div>
      <p className="mt-auto pt-4 text-[12px] text-muted">
        {copy.customFootLabel}{" "}
        <span className="font-semibold text-surface-foreground">{copy.customFootValue}</span>
      </p>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Local-First Evaluation Stream Tile                                 */
/* ------------------------------------------------------------------ */

function StreamTile({ copy, reduced }: { copy: BentoCopy; reduced: boolean }) {
  const seed = React.useMemo(
    () =>
      Array.from(
        { length: 38 },
        (_, i) => 0.35 + ((((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1) * 0.65
      ),
    []
  );
  const [bars, setBars] = React.useState(() => seed.map((f, i) => ({ id: i, fill: f })));
  const [ago, setAgo] = React.useState(1);

  React.useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setBars((b) => [
        ...b.slice(1),
        { id: b[b.length - 1].id + 1, fill: 0.3 + Math.random() * 0.7 },
      ]);
      setAgo(0);
    }, 3000);
    const t = window.setInterval(() => setAgo((a) => a + 1), 1000);
    return () => {
      window.clearInterval(id);
      window.clearInterval(t);
    };
  }, [reduced]);

  return (
    <Tile
      title={copy.streamTitle}
      className="sm:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-4"
      action={
        <span className="font-mono text-[11px] text-muted">{copy.streamAgo(ago)}</span>
      }
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[22px] font-semibold text-surface-foreground">
            {copy.streamMain}
          </p>
          <p className="font-mono text-[11px] text-muted">{copy.streamSub}</p>
        </div>
        <p className="rounded-full bg-kept-bg px-2.5 py-0.5 font-mono text-[11px] font-semibold text-kept">
          {copy.streamTarget}
        </p>
      </div>
      <div className="mt-4 flex flex-1 items-end gap-[3px]" style={{ minHeight: 62 }} aria-hidden="true">
        {bars.map((b, i) => {
          const isLast = i === bars.length - 1;
          return (
            <span
              key={b.id}
              className="flex-1 rounded-[3px]"
              style={{
                height: `${b.fill * 100}%`,
                background: isLast ? "var(--color-primary)" : "var(--color-faint)",
                opacity: isLast ? 1 : 0.16 + (i / bars.length) * 0.45,
                animation:
                  isLast && !reduced ? "rm-bento-pop 480ms cubic-bezier(.3,1.5,.6,1)" : undefined,
                transformOrigin: "bottom",
              }}
            />
          );
        })}
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-3">
        {copy.streamStats.map(([k, v]) => (
          <div key={k} className="min-w-0">
            <dt className="text-[11px] text-muted">{k}</dt>
            <dd className="mt-0.5 font-mono text-[13px] font-semibold tabular-nums text-surface-foreground">
              {v}
            </dd>
          </div>
        ))}
      </dl>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Activity Tile                                                      */
/* ------------------------------------------------------------------ */

function ActionIcon({ kind }: { kind: "hide" | "reduce" | "keep" | "pause" }) {
  const props = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (kind === "hide")
    return (
      <svg {...props}>
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" x2="22" y1="2" y2="22" />
      </svg>
    );
  if (kind === "reduce")
    return (
      <svg {...props}>
        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
        <polyline points="16 17 22 17 22 11" />
      </svg>
    );
  if (kind === "keep")
    return (
      <svg {...props}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    );
  return (
    <svg {...props}>
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function ActivityTile({ copy }: { copy: BentoCopy }) {
  const mounted = useMounted();
  const [restored, setRestored] = React.useState<Record<string, boolean>>({});

  const iconStyles = {
    hide: "bg-hidden-bg text-hidden",
    reduce: "bg-reduced-bg text-reduced",
    keep: "bg-kept-bg text-kept",
    pause: "bg-primary-soft text-primary",
  };

  const badgeStyles = {
    hide: "border-hidden-line bg-hidden-bg text-hidden",
    reduce: "border-reduced-line bg-reduced-bg text-reduced",
    keep: "border-kept-line bg-kept-bg text-kept",
    pause: "border-line bg-panel text-primary",
  };

  return (
    <Tile
      title={copy.activityTitle}
      className="sm:col-span-2 lg:col-span-2 lg:col-start-3 lg:row-start-4"
    >
      <ul className="-mx-2 -my-1 flex flex-col gap-0.5">
        {copy.activity.map((a, i) => {
          const isRestored = !!restored[a.id];
          const canRestore = a.kind === "hide" || a.kind === "reduce";
          return (
            <li
              key={a.id}
              className="flex items-center gap-3 rounded-2xl px-2 py-2.5 transition-colors hover:bg-surface"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "none" : "translateY(6px)",
                transition: `opacity 460ms ease ${200 + i * 65}ms, transform 460ms ${EASE} ${200 + i * 65}ms`,
              }}
            >
              <span
                className={cx(
                  "grid size-9 shrink-0 place-items-center rounded-xl",
                  iconStyles[a.kind]
                )}
              >
                <ActionIcon kind={a.kind} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-surface-foreground">
                  {a.title}
                </p>
                <p className="truncate text-[11px] text-muted">
                  {a.detail} · {a.time}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {canRestore && (
                  <button
                    type="button"
                    onClick={() => setRestored((r) => ({ ...r, [a.id]: !r[a.id] }))}
                    className="cursor-pointer rounded-full px-2 py-0.5 text-[10.5px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {isRestored ? copy.restoredLabel : copy.restoreLabel}
                  </button>
                )}
                <span
                  className={cx(
                    "rounded-full border px-2 py-0.5 text-[10px] font-bold",
                    isRestored
                      ? "border-kept-line bg-kept-bg text-kept"
                      : badgeStyles[a.kind]
                  )}
                >
                  {isRestored ? copy.restoredLabel : a.badge}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/*  Root Bento Grid                                                    */
/* ------------------------------------------------------------------ */

export function UseCasesBento({ locale, className }: UseCasesBentoProps) {
  const reduced = useReducedMotion();
  const copy = COPY[locale];

  return (
    <div className={cx("w-full", className)}>
      <style>{`
        @keyframes rm-bento-pop { 0% { transform: scaleY(0) } 100% { transform: scaleY(1) } }
      `}</style>

      {/* Top status bar */}
      <div className="mb-3 flex flex-wrap items-center justify-end gap-2 px-1">
        <span className="flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-[12px] font-medium text-surface-foreground shadow-panel">
          <span className="size-2 rounded-full bg-kept" aria-hidden="true" />
          {copy.topStatus}
        </span>
        <span className="rounded-full bg-surface-foreground px-3 py-1.5 font-mono text-[11.5px] font-semibold text-paper">
          {copy.topBadge}
        </span>
      </div>

      {/* 4-column asymmetric bento grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <HeroTile copy={copy} locale={locale} reduced={reduced} />
        <CardsTile copy={copy} reduced={reduced} />
        <GaugeTile copy={copy} reduced={reduced} />
        <ChartTile copy={copy} reduced={reduced} />
        <BreakdownTile copy={copy} locale={locale} />
        <AccentControlTile copy={copy} />
        <CustomPhraseTile copy={copy} />
        <StreamTile copy={copy} reduced={reduced} />
        <ActivityTile copy={copy} />
      </div>
    </div>
  );
}

export default UseCasesBento;
