import type { DemoMode, MediaKey, PlatformId, RuleAction } from "../components/mockup/types";
import type { FaqEntry } from "../data/faq";

export interface NavLink {
  readonly href: string;
  readonly label: string;
}

export interface PlatformCopy {
  readonly id: string;
  readonly name: string;
  readonly logo: string;
  readonly status: string;
}

export interface LegalTocItem {
  readonly id: string;
  readonly label: string;
}

export interface StoredDataRow {
  readonly data: string;
  readonly why: string;
  readonly where: string;
  readonly lifetime: string;
}

export interface MockupFeedItemCopy {
  readonly id: string;
  readonly platform: PlatformId;
  readonly kind: "post" | "video" | "short";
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

export interface Dictionary {
  readonly meta: {
    readonly siteTagline: string;
    readonly siteDescription: string;
    readonly ogImageAlt: string;
    readonly ogLocale: string;
    readonly ogLocaleAlternate: string;
    readonly legalEffectiveDate: string;
    readonly home: {
      readonly title: string;
      readonly description: string;
    };
    readonly privacy: {
      readonly title: string;
      readonly description: string;
    };
    readonly terms: {
      readonly title: string;
      readonly description: string;
    };
  };
  readonly common: {
    readonly skipToContent: string;
    readonly addToChrome: string;
    readonly addToFirefox: string;
    readonly home: string;
    readonly breadcrumbAriaLabel: string;
    readonly onThisPage: string;
    readonly effectiveLabel: string;
    readonly legalHandNote: string;
    readonly browserListText: string;
    readonly platformListText: string;
    readonly browserRequirements: string;
    readonly applicationSubCategory: string;
  };
  readonly nav: {
    readonly primaryAriaLabel: string;
    readonly sectionsAriaLabel: string;
    readonly cta: string;
    readonly toggleLabel: string;
    readonly toggleAriaLabel: string;
    readonly links: readonly NavLink[];
  };
  readonly footer: {
    readonly tagline: string;
    readonly description: string;
    readonly exploreHeading: string;
    readonly legalHeading: string;
    readonly contactHeading: string;
    readonly desktopNote: string;
    readonly localNote: string;
    readonly imageCredits: string;
    readonly copyright: string;
    readonly bottomNote: string;
    readonly exploreLinks: readonly NavLink[];
    readonly legalLinks: readonly NavLink[];
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2: string;
    readonly handNote: string;
    readonly body: string;
    readonly trustPoints: readonly string[];
    readonly mascotAriaLabel: string;
    readonly calmShield: string;
    readonly mascotHeadlineLine1: string;
    readonly mascotHeadlineLine2: string;
    readonly mascotSubline: string;
    readonly keptBadgeLabel: string;
    readonly keptBadgeStatus: string;
    readonly hiddenCardTitle: string;
    readonly hiddenCardStatus: string;
    readonly hiddenCardRule: string;
    readonly restore: string;
  };
  readonly platforms: {
    readonly heading: string;
    readonly body: string;
    readonly regionAriaLabel: string;
    readonly items: readonly PlatformCopy[];
  };
  readonly howItWorks: {
    readonly heading: string;
    readonly body: string;
    readonly previewNote: string;
    readonly stepLabel: string;
    readonly steps: readonly {
      readonly name: string;
      readonly body: string;
    }[];
  };
  readonly useCases: {
    readonly headingLine1: string;
    readonly headingLine2: string;
    readonly body: string;
    readonly handNote: string;
    readonly rulesCardAria: string;
    readonly rulesCardTitle: string;
    readonly ruleCryptoTitle: string;
    readonly ruleCryptoDesc: string;
    readonly ruleCryptoStatus: string;
    readonly ruleAiTitle: string;
    readonly ruleAiDesc: string;
    readonly ruleAiStatus: string;
    readonly previewCardAria: string;
    readonly hiddenRuleLine: string;
    readonly reducedRuleLine: string;
    readonly reducedSampleText: string;
    readonly restore: string;
    readonly keptCardAria: string;
    readonly keptCardHeading: string;
    readonly keptCardStatus: string;
    readonly keptCardText: string;
    readonly keptCardRule: string;
    readonly pauseCardAria: string;
    readonly pauseCardTitle: string;
    readonly pauseActive: string;
    readonly pausePaused: string;
    readonly pauseNote: string;
    readonly customCardAria: string;
    readonly customCardPhrase: string;
    readonly customCardType: string;
    readonly customCardAction: string;
    readonly customCardNote: string;
    readonly items: readonly {
      readonly title: string;
      readonly body: string;
    }[];
  };
  readonly comparison: {
    readonly headingLine1: string;
    readonly headingLine2: string;
    readonly handNote: string;
    readonly body: string;
    readonly caption: string;
    readonly colQuestion: string;
    readonly colBlockers: string;
    readonly colDiy: string;
    readonly colRotMute: string;
    readonly mobileBlockersLabel: string;
    readonly mobileDiyLabel: string;
    readonly rows: readonly {
      readonly label: string;
      readonly blockers: string;
      readonly diy: string;
      readonly rotMute: string;
    }[];
  };
  readonly release: {
    readonly heading: string;
    readonly body: string;
    readonly whatYouGet: string;
    readonly whatYouGetNote: string;
    readonly quietDetails: string;
    readonly quietDetailsNote: string;
    readonly features: readonly string[];
    readonly quietItems: readonly string[];
    readonly linkHowItWorks: string;
    readonly linkPlatforms: string;
  };
  readonly faq: {
    readonly heading: string;
    readonly body: string;
    readonly handNote: string;
    readonly contactPrefix: string;
    readonly contactSuffix: string;
    readonly entries: readonly FaqEntry[];
  };
  readonly finalCta: {
    readonly handNote: string;
    readonly body: string;
    readonly footnote: string;
  };
  readonly privacy: {
    readonly pageTitle: string;
    readonly intro: string;
    readonly toc: readonly LegalTocItem[];
    readonly tableHeaders: {
      readonly data: string;
      readonly why: string;
      readonly where: string;
      readonly lifetime: string;
    };
    readonly storedData: readonly StoredDataRow[];
    readonly sections: {
      readonly shortVersion: {
        readonly title: string;
        readonly items: readonly string[];
      };
      readonly scope: {
        readonly title: string;
        readonly p1: string;
        readonly p2Prefix: string;
        readonly p2Suffix: string;
      };
      readonly storedData: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
      };
      readonly permissions: {
        readonly title: string;
        readonly chromeLabel: string;
        readonly chromeBefore: string;
        readonly chromeAfter: string;
        readonly firefoxLabel: string;
        readonly firefoxBefore: string;
        readonly firefoxMiddle: string;
        readonly firefoxAfter: string;
        readonly feedLabel: string;
        readonly feedBody: string;
        readonly networkLabel: string;
        readonly networkBody: string;
      };
      readonly notCollected: {
        readonly title: string;
        readonly items: readonly string[];
      };
      readonly sharing: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
      };
      readonly retention: {
        readonly title: string;
        readonly p1Before: string;
        readonly p1ClearAll: string;
        readonly p1Middle: string;
        readonly p1ConfirmClear: string;
        readonly p1After: string;
        readonly p2: string;
      };
      readonly choices: {
        readonly title: string;
        readonly p1: string;
      };
      readonly website: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
      };
      readonly changes: {
        readonly title: string;
        readonly p1Before: string;
        readonly p1After: string;
      };
      readonly contact: {
        readonly title: string;
        readonly p1Before: string;
        readonly p1After: string;
      };
    };
  };
  readonly terms: {
    readonly pageTitle: string;
    readonly intro: string;
    readonly toc: readonly LegalTocItem[];
    readonly sections: {
      readonly acceptance: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
      };
      readonly whatItIs: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
      };
      readonly acceptableUse: {
        readonly title: string;
        readonly intro: string;
        readonly items: readonly string[];
        readonly outro: string;
      };
      readonly browsersPlatforms: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
      };
      readonly yourData: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
      };
      readonly disclaimers: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
        readonly p3: string;
      };
      readonly liability: {
        readonly title: string;
        readonly p1: string;
        readonly p2: string;
        readonly p3: string;
      };
      readonly changes: {
        readonly title: string;
        readonly p1Before: string;
        readonly p1After: string;
        readonly p2: string;
      };
      readonly governingLaw: {
        readonly title: string;
        readonly p1: string;
      };
      readonly contact: {
        readonly title: string;
        readonly p1Before: string;
        readonly p1After: string;
      };
    };
  };
  readonly mockup: {
    readonly handNote: string;
    readonly caption: string;
    readonly popupAriaLabel: string;
    readonly feedAriaLabel: string;
    readonly tabsAriaLabel: string;
    readonly active: string;
    readonly paused: string;
    readonly pauseFilteringAria: string;
    readonly resumeFilteringAria: string;
    readonly calmShield: string;
    readonly mascotHeadlineLine1: string;
    readonly mascotHeadlineLine2: string;
    readonly mascotSubline: string;
    readonly currentMode: string;
    readonly recommended: string;
    readonly modeOptionsAria: string;
    readonly modes: Record<DemoMode, { readonly title: string; readonly description: string }>;
    readonly activeRulesCount: (count: number) => string;
    readonly noActiveRules: string;
    readonly yourRules: string;
    readonly tapActionHint: string;
    readonly changeRuleActionAria: (label: string, action: string) => string;
    readonly enableRuleAria: (label: string) => string;
    readonly disableRuleAria: (label: string) => string;
    readonly activitySummary: string;
    readonly sessionStats: string;
    readonly stats: {
      readonly hidden: string;
      readonly blurred: string;
      readonly reduced: string;
      readonly boosted: string;
      readonly postsUnit: string;
      readonly itemsUnit: string;
    };
    readonly quickActions: {
      readonly showHidden: string;
      readonly adjustFilters: string;
      readonly platforms: string;
      readonly about: string;
    };
    readonly actions: Record<RuleAction, string>;
    readonly actionHelpers: Record<RuleAction, string>;
    readonly statusLabels: {
      readonly keep: string;
      readonly reduce: string;
      readonly hide: string;
      readonly none: string;
      readonly restored: string;
    };
    readonly statusDetails: {
      readonly keep: string;
      readonly reduce: string;
      readonly hide: string;
      readonly none: string;
    };
    readonly reasons: {
      readonly paused: string;
      readonly pausedDetail: string;
      readonly restored: string;
      readonly restoredDetail: string;
      readonly manual: (action: string) => string;
      readonly noRule: string;
      readonly noRuleDetail: string;
      readonly conflict: string;
      readonly conflictDetail: string;
      readonly rulePrefix: string;
    };
    readonly ruleLabels: Record<string, string>;
    readonly reset: string;
    readonly pausedBadge: string;
    readonly activeRulesSummary: (modeName: string, count: number) => string;
    readonly pausedSummary: (count: number) => string;
    readonly liveHint: string;
    readonly pausedBanner: string;
    readonly resume: string;
    readonly hiddenBy: string;
    readonly adBadge: string;
    readonly shortsBadge: string;
    readonly fbLike: string;
    readonly fbComment: string;
    readonly fbShare: string;
    readonly noRuleMatchedHint: string;
    readonly alwaysShownHint: string;
    readonly restoredHint: string;
    readonly useMyRules: string;
    readonly restore: string;
    readonly menuGroupAria: (author: string) => string;
    readonly menuHeading: string;
    readonly menuSubheading: string;
    readonly closeMenuAria: string;
    readonly currentlyNotChanged: string;
    readonly currentlyLabel: (label: string, reason: string) => string;
    readonly letRulesDecide: string;
    readonly feedItems: readonly MockupFeedItemCopy[];
  };
}
