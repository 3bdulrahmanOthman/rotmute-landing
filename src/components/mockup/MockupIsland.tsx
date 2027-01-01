import { getDictionary, LOCALE_DIR, type Locale } from "../../i18n";
import { DemoProvider } from "./DemoContext";
import { PlatformFeeds } from "./PlatformFeeds";
import { PopupMockup } from "./PopupMockup";

export interface MockupIslandProps {
  readonly locale?: Locale;
}

/**
 * The single interactive island on the site: the popup mockup and the three
 * sample feeds share one client-side state. Hydrated with `client:visible`.
 */
export default function MockupIsland({ locale = "en" }: MockupIslandProps) {
  const dict = getDictionary(locale).mockup;
  const dir = LOCALE_DIR[locale];
  const isAr = locale === "ar";

  return (
    <DemoProvider locale={locale}>
      <div
        dir={dir}
        lang={locale}
        className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-8"
      >
        <div className="flex flex-col items-center lg:sticky lg:top-6 lg:col-span-4">
          <div className="w-full max-w-[380px]">
            <PopupMockup />
          </div>
          <p
            className={`font-hand mt-5 text-center font-bold text-lilac ${
              isAr ? "text-[22px] leading-snug lg:text-[26px]" : "-rotate-2 text-[28px] leading-none lg:text-[32px]"
            }`}
          >
            {dict.handNote}
          </p>
          <p className="mt-3 max-w-[34ch] text-center text-[14px] leading-relaxed text-dark-muted">
            {dict.caption}
          </p>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <PlatformFeeds />
        </div>
      </div>
    </DemoProvider>
  );
}
