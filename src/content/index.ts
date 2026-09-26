import type { Locale } from "@/lib/site";
import type { Dictionary, Doc } from "./types";
import * as en from "./en";
import * as ar from "./ar";

export type DocKey =
  | "terms"
  | "privacy"
  | "community-guidelines"
  | "child-safety"
  | "delete-account";

type LocaleContent = {
  dict: Dictionary;
  docs: Record<DocKey, Doc>;
};

function pack(m: typeof en): LocaleContent {
  return {
    dict: m.dict,
    docs: {
      terms: m.terms,
      privacy: m.privacy,
      "community-guidelines": m.communityGuidelines,
      "child-safety": m.childSafety,
      "delete-account": m.deleteAccount,
    },
  };
}

const content: Record<Locale, LocaleContent> = { en: pack(en), ar: pack(ar) };

export const getDict = (locale: Locale) => content[locale].dict;
export const getDoc = (locale: Locale, key: DocKey) => content[locale].docs[key];
