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

if (failed) {
  console.error(`\n${failed} check(s) failed.`);
  process.exit(1);
}
console.log(`✓ ${required.length} files present; every policy page links to support.`);
