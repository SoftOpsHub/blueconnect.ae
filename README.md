# blueconnect.ae

Public website for the **BlueConnect Fun** app: home page, Help & Support, Terms & Conditions,
Privacy Policy, Community Guidelines, Child Safety Standards and Delete Account. Every page
is available in English (`/`) and Arabic (`/ar/`).

These URLs are registered in App Store Connect and Google Play, so they must always load:

| Store field | URL |
| --- | --- |
| Support URL | https://blueconnect.ae/support/ |
| Privacy Policy URL | https://blueconnect.ae/privacy/ |
| Terms / EULA | https://blueconnect.ae/terms/ |
| Account deletion (Google Play) | https://blueconnect.ae/delete-account/ |
| Child safety standards (Google Play) | https://blueconnect.ae/child-safety/ |

Every policy page also shows the support email and a link to `/support/`, so any of them
passes App Review Guideline 1.5 if it is used as the Support URL.

## Environments and app share links

One codebase builds three sites. `SITE_ENV` picks the host and app from
`src/lib/environments.json`:

| `SITE_ENV` | Site | GitHub repo (Pages) | App |
| --- | --- | --- | --- |
| `prod` (default) | https://blueconnect.ae | this repo | `com.xflow.blueconnect` |
| `stag` | https://stag.blueconnect.ae | `SoftOpsHub/stag.blueconnect.ae` | `com.staging.blueconnect` |
| `dev` | https://dev.blueconnect.ae | `SoftOpsHub/dev.blueconnect.ae` | `com.dev.blueconnect` |

GitHub Pages allows one custom domain per repository, so dev and staging are published from
their own repos. Those repos hold only a workflow; they build this repo.

The app shares posts, events and cards as `https://<site>/share/{post|event|card}/<id>`.
`scripts/write-env-files.mjs` runs after `next build` and writes the files that differ per site:

| File in `out/` | Used by |
| --- | --- |
| `.well-known/assetlinks.json` | Android (App Links) |
| `.well-known/apple-app-site-association` (no `.json`) | iOS (Universal Links) |
| `CNAME`, `robots.txt` | GitHub Pages, search engines |

- Each site lists **its own app only**, so a dev or staging build never opens prod links.
- Android: every app is listed with the Play signing key (`androidCertSha256`). Staging and dev
  also list the pipeline upload key (`extraAndroidCertSha256`), because their APKs come from
  Firebase App Distribution, not from Play. Prod lists the Play key only.
- iOS claims `/share/*` only, so `/terms/`, `/privacy/` and `/support/` always open in the
  browser. `check-links` fails the build if a path outside `/share/` or another app is added.
- Apple and Google fetch the files directly: HTTPS, status 200, no redirect, no login. Use the
  apex `blueconnect.ae` in links — `www` redirects, and a redirect breaks verification.
- The upload step sets `include-hidden-files: true`; without it GitHub Pages drops
  `.well-known/`.
- Without the app, a share link lands on `404.html`, which shows "Get the app" with store
  buttons for any `/share/` path (`src/app/global-not-found.tsx`).
- Dev and staging pages are `noindex`, and their `robots.txt` blocks everything except
  `/.well-known/`.

The old files on `admin-web.blueconnect.ae` (and `-stag`, `-dev`) stay live for links shared by
older app versions.

## Stack

- Next.js (App Router) with `output: "export"` — plain static HTML, no server.
- Hosted on GitHub Pages, custom domain `blueconnect.ae`, DNS on Cloudflare.
- Two root layouts: `src/app/(en)` renders `<html lang="en" dir="ltr">`, `src/app/(ar)/ar`
  renders `<html lang="ar" dir="rtl">`.

## Editing content

All text lives in `src/content/en.ts` and `src/content/ar.ts`. Keep the two files in step.
Inline text supports `[label](/path/)` links and `**bold**`; email addresses link automatically.
When you change a policy, update `legalUpdated` in `src/lib/site.ts`.

## Local development

```bash
npm ci
npm run dev          # http://localhost:3000
npm run build        # static export into ./out (SITE_ENV=stag|dev for the other sites)
npm run check-links  # verifies every store URL exists and links to support
npm start            # serve ./out
```

## Deployment (CI/CD)

`.github/workflows/deploy.yml`:

- **Pull requests to `main`** — type-check, build and run `check-links` for prod, stag and dev.
  Nothing is deployed.
- **Push to `main`** (or *Run workflow*) — the same checks, then deploy prod to GitHub Pages and
  smoke-test the live URLs. It also force-pushes the `deploy` branch of the staging and dev repos
  (their `main` + `SOURCE` = this commit), which makes them build and publish this commit.
  This uses the `MIRROR_DEPLOY_KEY_STAG` and `MIRROR_DEPLOY_KEY_DEV` secrets (write deploy keys
  on those repos).

Repository settings: *Settings → Pages → Source: GitHub Actions*, custom domain
`blueconnect.ae`, *Enforce HTTPS* on.
