import type { MetadataRoute } from "next";
import { LOCALES, PAGES, SITE, href } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [undefined, ...PAGES];
  return LOCALES.flatMap((locale) =>
    pages.map((page) => ({
      url: `${SITE.url}${href(locale, page)}`,
      lastModified: SITE.legalUpdated,
      alternates: {
        languages: {
          en: `${SITE.url}${href("en", page)}`,
          ar: `${SITE.url}${href("ar", page)}`,
        },
      },
    })),
  );
}
