import Link from "next/link";
import { getDict } from "@/content";
import { SITE, href, type Locale, type PageKey } from "@/lib/site";

export function SiteHeader({ locale, page }: { locale: Locale; page?: PageKey }) {
  const t = getDict(locale);
  const other: Locale = locale === "en" ? "ar" : "en";
  return (
    <>
      <a className="skip" href="#main">
        {t.skipToContent}
      </a>
      <header className="site-header">
        <div className="wrap header-row">
          <Link href={href(locale)} className="brand" aria-label="BlueConnect">
            <img src="/images/logo-mark.png" alt="" width={30} height={34} />
            <span className="brand-word" dir="ltr">
              <b>blue</b>connect
            </span>
          </Link>
          <nav aria-label="Main" className="nav">
            <Link href={href(locale, "support")} aria-current={page === "support" ? "page" : undefined}>
              {t.nav.support}
            </Link>
            <Link href={href(locale, "terms")} aria-current={page === "terms" ? "page" : undefined}>
              {t.nav.terms}
            </Link>
            <Link href={href(locale, "privacy")} aria-current={page === "privacy" ? "page" : undefined}>
              {t.nav.privacy}
            </Link>
            <Link href={href(other, page)} hrefLang={other} lang={other} className="lang">
              {t.otherLangLabel}
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const year = new Date().getUTCFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/images/logo-lockup.png" alt="BlueConnect" width={140} height={80} className="footer-logo" />
          <p className="muted">{t.footer.tagline}</p>
          <p>
            <a href={`mailto:${SITE.supportEmail}`} dir="ltr">
              {SITE.supportEmail}
            </a>
          </p>
        </div>
        <div>
          <h2>{t.footer.help}</h2>
          <ul>
            <li><Link href={href(locale, "support")}>{t.pageTitles.support}</Link></li>
            <li><Link href={href(locale, "delete-account")}>{t.pageTitles["delete-account"]}</Link></li>
            <li><Link href={href(locale, "child-safety")}>{t.pageTitles["child-safety"]}</Link></li>
          </ul>
        </div>
        <div>
          <h2>{t.footer.legal}</h2>
          <ul>
            <li><Link href={href(locale, "terms")}>{t.pageTitles.terms}</Link></li>
            <li><Link href={href(locale, "privacy")}>{t.pageTitles.privacy}</Link></li>
            <li><Link href={href(locale, "community-guidelines")}>{t.pageTitles["community-guidelines"]}</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base muted">
        © {year} BlueConnect. {t.footer.rights}
      </div>
    </footer>
  );
}

export function StoreButtons({ locale }: { locale: Locale }) {
  const t = getDict(locale).store;
  return (
    <div className="stores">
      <a className="store" href={SITE.appStoreUrl} rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" width="26" height="26">
          <path fill="currentColor" d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-2.99-.79-1.54.02-2.96.9-3.75 2.27-1.6 2.78-.41 6.89 1.15 9.14.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 2.99.72 1.24-.02 2.02-1.12 2.77-2.23.88-1.28 1.24-2.52 1.26-2.59-.03-.01-2.4-.92-2.43-3.65ZM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.05-.51 2.69-1.28Z"/>
        </svg>
        <span><small>{t.appStoreSub}</small>{t.appStore}</span>
      </a>
      <a className="store" href={SITE.playStoreUrl} rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24">
          <path fill="currentColor" d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l.1.1 9.7-9.7v-.2L3.7 2.2l-.1.1Zm12.9 12.9-3.2-3.2v-.2l3.2-3.2.1.1 3.8 2.2c1.1.6 1.1 1.6 0 2.2l-3.8 2.2-.1-.1Zm.1 0L13.3 12l-9.7 9.7c.4.4 1 .4 1.7 0l11.3-6.5M16.6 8.8 5.3 2.3c-.7-.4-1.3-.3-1.7.1l9.7 9.6 3.3-3.2Z"/>
        </svg>
        <span><small>{t.playSub}</small>{t.play}</span>
      </a>
    </div>
  );
}

export function ContactCard({ locale }: { locale: Locale }) {
  const t = getDict(locale).contact;
  return (
    <section className="card contact" aria-labelledby="contact-title">
      <h2 id="contact-title">{t.title}</h2>
      <p className="contact-email">
        <span className="muted">{t.emailLabel}: </span>
        <a href={`mailto:${SITE.supportEmail}`} dir="ltr">
          {SITE.supportEmail}
        </a>
      </p>
      <p className="muted">{t.responseTime}</p>
      <p>{t.include}</p>
      <ul>
        {t.includeList.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </section>
  );
}

/** Support details shown on every policy page, so any policy URL doubles as a support URL. */
export function HelpBanner({ locale }: { locale: Locale }) {
  const t = getDict(locale).helpBanner;
  return (
    <aside className="help-banner" aria-label={t.title}>
      <div>
        <strong>{t.title}</strong>
        <p>
          {t.body}{" "}
          <a href={`mailto:${SITE.supportEmail}`} dir="ltr">
            {SITE.supportEmail}
          </a>
        </p>
      </div>
      <Link className="btn" href={href(locale, "support")}>
        {t.cta}
      </Link>
    </aside>
  );
}
