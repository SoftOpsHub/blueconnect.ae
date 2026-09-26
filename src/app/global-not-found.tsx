import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { getDict } from "@/content";
import { inter, plexArabic } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Page not found | BlueConnect",
  robots: { index: false },
};

// GitHub Pages serves this as 404.html for every unknown path, in both languages.
export default function GlobalNotFound() {
  const en = getDict("en").notFound;
  const ar = getDict("ar").notFound;
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${plexArabic.variable}`}>
      <body>
        <main id="main" className="not-found wrap narrow">
          <img src="/images/logo-lockup.png" alt="BlueConnect" width={160} height={92} />
          <h1>{en.title}</h1>
          <p>{en.body}</p>
          <p>
            <Link className="btn" href="/">{en.home}</Link>
          </p>
          <div lang="ar" dir="rtl">
            <h2>{ar.title}</h2>
            <p>{ar.body}</p>
            <p>
              <Link href="/ar/">{ar.home}</Link>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
