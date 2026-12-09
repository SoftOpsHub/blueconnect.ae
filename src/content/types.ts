/**
 * Page content is plain data so the English and Arabic versions stay in
 * step. Inline text supports [label](/path/) links and **bold**; email
 * addresses are linked automatically.
 */
export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { note: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type Doc = {
  title: string;
  /** Meta description and the lead paragraph under the title. */
  summary: string;
  sections: Section[];
};

export type Faq = { q: string; a: Block[] };

export type Dictionary = {
  langName: string;
  otherLangLabel: string;
  nav: Record<"support" | "terms" | "privacy", string>;
  pageTitles: Record<
    | "support"
    | "terms"
    | "privacy"
    | "community-guidelines"
    | "child-safety"
    | "delete-account",
    string
  >;
  skipToContent: string;
  lastUpdated: string;
  onThisPage: string;
  helpBanner: { title: string; body: string; cta: string };
  contact: {
    title: string;
    emailLabel: string;
    responseTime: string;
    include: string;
    includeList: string[];
  };
  footer: { tagline: string; legal: string; help: string; rights: string };
  store: { appStore: string; appStoreSub: string; play: string; playSub: string };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    featuresTitle: string;
    features: { title: string; body: string }[];
    languagesTitle: string;
    languagesBody: string;
    helpTitle: string;
    helpBody: string;
  };
  support: {
    faqTitle: string;
    faqs: Faq[];
    moreTitle: string;
  };
  notFound: { title: string; body: string; home: string };
  /** Shown for https://blueconnect.ae/share/… links opened on a phone without the app. */
  share: { title: string; body: string; hint: string };
};
