import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { getDict } from "@/content";
import { StoreButtons } from "@/components/Site";
import { inter, plexArabic } from "@/lib/fonts";
import { appBanner } from "@/lib/metadata";
import { SITE } from "@/lib/site";

const en = getDict("en");
const ar = getDict("ar");

// Link previews (WhatsApp, iMessage …) read these tags without running the
// script below, so they describe a shared link rather than a missing page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { absolute: SITE.name },
  description: en.share.body,
  robots: { index: false },
  openGraph: {
    title: en.share.title,
    description: en.share.body,
    siteName: SITE.name,
    type: "website",
    images: [{ url: "/images/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: en.share.title, description: en.share.body, images: ["/images/og.png"] },
  other: appBanner,
};

// App share links look like https://blueconnect.ae/share/{post|event|card}/<id>.
// The phone opens them in the app when it is installed (see
// public/.well-known/). Without the app they land here, because GitHub Pages
// serves 404.html for every path it has no file for. The script picks the
// "get the app" view for /share/ paths before the page paints.
const pickView = `if(/^\\/share\\//.test(location.pathname))document.documentElement.setAttribute("data-view","share");`;

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${plexArabic.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: pickView }} />
        <main id="main" className="not-found wrap narrow">
          <img src="/images/logo-lockup.png" alt="BlueConnect" width={160} height={92} />

          <section className="view-share">
            <h1>{en.share.title}</h1>
            <p>{en.share.body}</p>
            <StoreButtons locale="en" />
            <p className="hint">{en.share.hint}</p>
            <div lang="ar" dir="rtl">
              <h2>{ar.share.title}</h2>
              <p>{ar.share.body}</p>
              <p className="hint">{ar.share.hint}</p>
            </div>
          </section>

          <section className="view-missing">
            <h1>{en.notFound.title}</h1>
            <p>{en.notFound.body}</p>
            <p>
              <Link className="btn" href="/">{en.notFound.home}</Link>
            </p>
            <div lang="ar" dir="rtl">
              <h2>{ar.notFound.title}</h2>
              <p>{ar.notFound.body}</p>
              <p>
                <Link href="/ar/">{ar.notFound.home}</Link>
              </p>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
