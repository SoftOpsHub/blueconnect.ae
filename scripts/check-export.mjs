// Fails the build if any URL that App Store Connect / Google Play point at is
// missing from the static export, or if it lost the support contact details.
// Apple rejected a build because https://blueconnect.ae/terms/ was down
// (Guideline 1.5), so this runs in CI before every deploy.
import { existsSync, readFileSync } from "node:fs";

const OUT = "out";
const EMAIL = "support@blueconnect.ae";
const pages = ["support", "terms", "privacy", "community-guidelines", "child-safety", "delete-account"];
const required = [
  "index.html",
  "ar/index.html",
  "404.html",
  "CNAME",
  ".nojekyll",
  "sitemap.xml",
  "robots.txt",
  ".well-known/assetlinks.json",
  ".well-known/apple-app-site-association",
  ...pages.flatMap((p) => [`${p}/index.html`, `ar/${p}/index.html`]),
];

let failed = 0;
const fail = (msg) => {
  console.error(`✗ ${msg}`);
  failed++;
};

for (const f of required) {
  if (!existsSync(`${OUT}/${f}`)) fail(`missing ${OUT}/${f}`);
}

for (const p of pages) {
  for (const prefix of ["", "ar/"]) {
    const file = `${OUT}/${prefix}${p}/index.html`;
    if (!existsSync(file)) continue;
    const html = readFileSync(file, "utf8");
    if (!html.includes(`mailto:${EMAIL}`)) fail(`${file} has no mailto:${EMAIL} link`);
    if (!html.includes(`href="/${prefix}support/"`)) fail(`${file} has no link to /${prefix}support/`);
  }
}

if (existsSync(`${OUT}/CNAME`) && readFileSync(`${OUT}/CNAME`, "utf8").trim() !== "blueconnect.ae") {
  fail("CNAME must contain blueconnect.ae");
}

// App share links (https://blueconnect.ae/share/…) open the app only while
// these two files are served as-is. iOS must claim /share/ paths only, or
// links to /terms/, /privacy/ and /support/ would open the app instead.
const PROD_PACKAGE = "com.xflow.blueconnect";
const PROD_APP_ID = `NFFKL7W76Y.${PROD_PACKAGE}`;
const readJson = (file) => {
  try {
    return JSON.parse(readFileSync(`${OUT}/${file}`, "utf8"));
  } catch (e) {
    fail(`${OUT}/${file} is missing or not valid JSON (${e.message})`);
    return null;
  }
};

const assetlinks = readJson(".well-known/assetlinks.json");
if (assetlinks) {
  const prod = assetlinks.find((s) => s?.target?.package_name === PROD_PACKAGE);
  if (!prod) fail(`assetlinks.json has no entry for ${PROD_PACKAGE}`);
  else if (!prod.relation?.includes("delegate_permission/common.handle_all_urls"))
    fail("assetlinks.json entry for the prod app lacks handle_all_urls");
  else if (!prod.target.sha256_cert_fingerprints?.length)
    fail("assetlinks.json entry for the prod app has no certificate fingerprint");
}

if (existsSync(`${OUT}/.well-known/apple-app-site-association.json`)) {
  fail("apple-app-site-association must have no .json extension");
}
const aasa = readJson(".well-known/apple-app-site-association");
if (aasa) {
  const prod = aasa.applinks?.details?.find((d) => d.appID === PROD_APP_ID);
  if (!prod) fail(`apple-app-site-association has no entry for ${PROD_APP_ID}`);
  for (const d of aasa.applinks?.details ?? []) {
    for (const p of d.paths ?? []) {
      if (!p.startsWith("/share/")) fail(`apple-app-site-association path "${p}" is outside /share/`);
    }
  }
}

if (failed) {
  console.error(`\n${failed} check(s) failed.`);
  process.exit(1);
}
console.log(`✓ ${required.length} files present; every policy page links to support.`);
