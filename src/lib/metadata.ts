import type { Metadata } from "next";
import { getDict, getDoc, type DocKey } from "@/content";
import { ENV, SITE, href, type Locale, type PageKey } from "./site";

/** Dev and staging copies stay out of search results. */
export const envRobots: Metadata["robots"] = ENV.indexable ? undefined : { index: false, follow: false };

/** Safari's "Open in app" banner points at the App Store app, so only prod shows it. */
export const appBanner: Metadata["other"] = ENV.name === "prod" ? { "apple-itunes-app": "app-id=6752240142" } : undefined;

export function pageMetadata(locale: Locale, page?: PageKey): Metadata {
  const t = getDict(locale);
  let title: string;
  let description: string;
  if (!page) {
    title = t.home.metaTitle;
    description = t.home.metaDescription;
  } else if (page === "support") {
    title = `${t.pageTitles.support} | BlueConnect`;
    description = t.helpBanner.body;
  } else {
    const doc = getDoc(locale, page as DocKey);
    title = `${doc.title} | BlueConnect`;
    description = doc.summary;
  }
  const path = href(locale, page);
  return {
    metadataBase: new URL(SITE.url),
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: { en: href("en", page), ar: href("ar", page), "x-default": href("en", page) },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "BlueConnect",
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      type: "website",
      images: [{ url: "/images/og.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/og.png"] },
    robots: envRobots,
    other: appBanner,
  };
}
