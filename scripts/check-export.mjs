// Fails the build if any URL that App Store Connect / Google Play point at is
// missing from the static export, or if it lost the support contact details.
// Apple rejected a build because https://blueconnect.ae/terms/ was down
// (Guideline 1.5), so this runs in CI before every deploy.
import { existsSync, readFileSync } from "node:fs";

const OUT = "out";
const EMAIL = "support@blueconnect.ae";
const config = JSON.parse(readFileSync("src/lib/environments.json", "utf8"));
const ENV_NAME = process.env.SITE_ENV || "prod";
const ENV = config.environments[ENV_NAME];
if (!ENV) {
  console.error(`✗ unknown SITE_ENV "${ENV_NAME}"`);
  process.exit(1);
}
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

if (existsSync(`${OUT}/CNAME`) && readFileSync(`${OUT}/CNAME`, "utf8").trim() !== ENV.host) {
  fail(`CNAME must contain ${ENV.host}`);
}

// Dev and staging must stay out of search results.
if (!ENV.indexable) {
  if (!readFileSync(`${OUT}/robots.txt`, "utf8").includes("Disallow: /\n")) fail("robots.txt must disallow crawling outside prod");
  if (!/<meta name="robots" content="noindex/.test(readFileSync(`${OUT}/index.html`, "utf8"))) fail("index.html must be noindex outside prod");
}

// App share links (https://<host>/share/…) open the app only while these two
// files are served as-is, each listing this deployment's app only. iOS must
// claim /share/ paths only, or links to /terms/, /privacy/ and /support/
// would open the app instead.
const APP_PACKAGE = ENV.appPackage;
const APP_ID = `${config.appleTeamId}.${APP_PACKAGE}`;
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
  const app = assetlinks.find((s) => s?.target?.package_name === APP_PACKAGE);
  if (!app) fail(`assetlinks.json has no entry for ${APP_PACKAGE}`);
  else if (!app.relation?.includes("delegate_permission/common.handle_all_urls"))
    fail(`assetlinks.json entry for ${APP_PACKAGE} lacks handle_all_urls`);
  else if (!app.target.sha256_cert_fingerprints?.length)
    fail(`assetlinks.json entry for ${APP_PACKAGE} has no certificate fingerprint`);
  const others = assetlinks.map((s) => s?.target?.package_name).filter((p) => p !== APP_PACKAGE);
  if (others.length) fail(`assetlinks.json must list ${APP_PACKAGE} only, also has: ${others.join(", ")}`);
}

if (existsSync(`${OUT}/.well-known/apple-app-site-association.json`)) {
  fail("apple-app-site-association must have no .json extension");
}
const aasa = readJson(".well-known/apple-app-site-association");
if (aasa) {
  const details = aasa.applinks?.details ?? [];
  if (!details.some((d) => d.appID === APP_ID)) fail(`apple-app-site-association has no entry for ${APP_ID}`);
  const others = details.map((d) => d.appID).filter((id) => id !== APP_ID);
  if (others.length) fail(`apple-app-site-association must list ${APP_ID} only, also has: ${others.join(", ")}`);
  for (const d of details) {
    for (const p of d.paths ?? []) {
      if (!p.startsWith("/share/")) fail(`apple-app-site-association path "${p}" is outside /share/`);
    }
  }
}

if (failed) {
  console.error(`\n${failed} check(s) failed.`);
  process.exit(1);
}
console.log(`✓ ${ENV_NAME} (${ENV.host}): ${required.length} files present; every policy page links to support; app links list ${APP_PACKAGE} only.`);
