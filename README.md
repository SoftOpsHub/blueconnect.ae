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

## App share links

The app shares posts, events and cards as `https://blueconnect.ae/share/{post|event|card}/<id>`.
Two files tell phones to open those links in the app:

| File | Used by |
| --- | --- |
| `public/.well-known/assetlinks.json` | Android (App Links) |
| `public/.well-known/apple-app-site-association` (no `.json`) | iOS (Universal Links) |

- They list the **production app only** (`com.xflow.blueconnect`). Dev and staging builds use
  their own hosts.
- iOS claims `/share/*` only, so `/terms/`, `/privacy/` and `/support/` always open in the
  browser. `check-links` fails the build if a path outside `/share/` is added.
- Apple and Google fetch them directly: HTTPS, status 200, no redirect, no login. Use the apex
  `blueconnect.ae` in links — `www` redirects, and a redirect breaks verification.
- The deploy step sets `include-hidden-files: true`; without it GitHub Pages drops
  `.well-known/`.
- Without the app, a share link lands on `404.html`, which shows "Get the app" with store
  buttons for any `/share/` path (`src/app/global-not-found.tsx`).

The old files on `admin-web.blueconnect.ae` stay live for links shared by older app versions.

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
npm run build        # static export into ./out
npm run check-links  # verifies every store URL exists and links to support
npm start            # serve ./out
```

## Deployment (CI/CD)

`.github/workflows/deploy.yml`:

- **Pull requests to `main`** — type-check, build and run `check-links`. Nothing is deployed.
- **Push to `main`** (or *Run workflow*) — the same checks, then deploy to GitHub Pages and
  smoke-test the live URLs.

Repository settings: *Settings → Pages → Source: GitHub Actions*, custom domain
`blueconnect.ae`, *Enforce HTTPS* on.
