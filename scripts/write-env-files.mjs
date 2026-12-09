// Runs after `next build`. Writes the files that differ per deployment
// (SITE_ENV = prod | stag | dev) into the static export:
//   .well-known/assetlinks.json               Android App Links
//   .well-known/apple-app-site-association    iOS Universal Links (no .json)
//   CNAME, robots.txt
// Each host lists only its own app, so a dev or staging build never opens prod
// links. iOS claims /share/* only, so policy and support pages stay in the browser.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT = "out";
const config = JSON.parse(readFileSync("src/lib/environments.json", "utf8"));
const name = process.env.SITE_ENV || "prod";
const env = config.environments[name];
if (!env) {
  console.error(`Unknown SITE_ENV "${name}". Use one of: ${Object.keys(config.environments).join(", ")}`);
  process.exit(1);
}

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

const assetlinks = [
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: env.appPackage,
      // Play signing key for every app, plus the pipeline upload key for
      // staging and dev, whose APKs come from Firebase and not from Play.
      sha256_cert_fingerprints: [...config.androidCertSha256, ...(env.extraAndroidCertSha256 ?? [])],
    },
  },
];

const aasa = {
  applinks: {
    apps: [],
    details: [{ appID: `${config.appleTeamId}.${env.appPackage}`, paths: ["/share/*"] }],
  },
};

// Dev and staging stay out of search results, but Apple and Google must
// still be able to read /.well-known/.
const robots = env.indexable
  ? `User-agent: *\nAllow: /\n\nSitemap: https://${env.host}/sitemap.xml\n`
  : "User-agent: *\nAllow: /.well-known/\nDisallow: /\n";

mkdirSync(`${OUT}/.well-known`, { recursive: true });
writeFileSync(`${OUT}/.well-known/assetlinks.json`, json(assetlinks));
writeFileSync(`${OUT}/.well-known/apple-app-site-association`, json(aasa));
writeFileSync(`${OUT}/CNAME`, `${env.host}\n`);
writeFileSync(`${OUT}/robots.txt`, robots);
console.log(`✓ ${name}: ${env.host} → ${env.appPackage}`);
