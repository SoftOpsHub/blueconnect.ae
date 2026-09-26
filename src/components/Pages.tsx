import Link from "next/link";
import { getDict, getDoc, type DocKey } from "@/content";
import { SITE, formatDate, href, type Locale, type PageKey } from "@/lib/site";
import { Blocks } from "./RichText";
import { ContactCard, HelpBanner, SiteFooter, SiteHeader, StoreButtons } from "./Site";

function Shell({ locale, page, children }: { locale: Locale; page?: PageKey; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader locale={locale} page={page} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} />
    </>
  );
}

export function DocPage({ locale, doc: key }: { locale: Locale; doc: DocKey }) {
  const t = getDict(locale);
  const doc = getDoc(locale, key);
  return (
    <Shell locale={locale} page={key}>
      <div className="page-head">
        <div className="wrap narrow">
          <h1>{doc.title}</h1>
          <p className="updated">
            {t.lastUpdated}: <time dateTime={SITE.legalUpdated}>{formatDate(SITE.legalUpdated, locale)}</time>
          </p>
          <p className="lead">{doc.summary}</p>
        </div>
      </div>
      <div className="wrap narrow doc">
        <HelpBanner locale={locale} />
        {doc.sections.length > 4 && (
          <nav className="toc" aria-labelledby="toc-title">
            <h2 id="toc-title">{t.onThisPage}</h2>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {doc.sections.map((s) => (
          <section key={s.id} id={s.id} className="doc-section">
            <h2>{s.title}</h2>
            <Blocks blocks={s.blocks} />
          </section>
        ))}
      </div>
    </Shell>
  );
}

export function SupportPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const more: PageKey[] = ["delete-account", "terms", "privacy", "community-guidelines", "child-safety"];
  return (
    <Shell locale={locale} page="support">
      <div className="page-head">
        <div className="wrap narrow">
          <h1>{t.pageTitles.support}</h1>
          <p className="lead">{t.helpBanner.body}</p>
        </div>
      </div>
      <div className="wrap narrow doc">
        <ContactCard locale={locale} />
        <section className="doc-section" aria-labelledby="faq-title">
          <h2 id="faq-title">{t.support.faqTitle}</h2>
          <div className="faq">
            {t.support.faqs.map((f, i) => (
              <details key={i} open={i === 0}>
                <summary>{f.q}</summary>
                <div className="faq-body">
                  <Blocks blocks={f.a} />
                </div>
              </details>
            ))}
          </div>
        </section>
        <section className="doc-section" aria-labelledby="more-title">
          <h2 id="more-title">{t.support.moreTitle}</h2>
          <ul className="link-grid">
            {more.map((p) => (
              <li key={p}>
                <Link href={href(locale, p)}>{t.pageTitles[p]}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Shell>
  );
}

// 24px line icons, one per home-page feature (same order as dict.home.features).
const ICONS = [
  "M4 5h16v11H8l-4 4V5Z",
  "M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14",
  "M4 7a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4V7ZM14 5v14",
  "M5 4h14v14H5zM9 8h.01M15 8h.01M12 11h.01M9 14h.01M15 14h.01",
  "M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8M10 17h4",
  "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3ZM9 12l2 2 4-4",
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const h = t.home;
  return (
    <Shell locale={locale}>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{h.eyebrow}</p>
            <h1>{h.title}</h1>
            <p className="lead">{h.lead}</p>
            <StoreButtons locale={locale} />
          </div>
          <div className="hero-art" aria-hidden="true">
            <img src="/images/logo-mark.png" alt="" width={220} height={250} />
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2 className="section-title">{h.featuresTitle}</h2>
        <ul className="features">
          {h.features.map((f, i) => (
            <li key={f.title} className="card">
              <span className="feature-icon"><Icon d={ICONS[i]} /></span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap section two-col">
        <div className="card">
          <h2>{h.languagesTitle}</h2>
          <p>{h.languagesBody}</p>
        </div>
        <div className="card">
          <h2>{h.helpTitle}</h2>
          <p>{h.helpBody}</p>
          <ul className="link-list">
            <li><Link href={href(locale, "support")}>{t.pageTitles.support}</Link></li>
            <li><Link href={href(locale, "privacy")}>{t.pageTitles.privacy}</Link></li>
            <li><Link href={href(locale, "delete-account")}>{t.pageTitles["delete-account"]}</Link></li>
          </ul>
        </div>
      </section>
    </Shell>
  );
}
