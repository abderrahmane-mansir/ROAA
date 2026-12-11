# ROAA — رؤى · Website

A lightweight, static, single-page website for ROAA, a multidisciplinary student
community in Morocco. Built with Vite + TypeScript (no framework, no backend):
semantic HTML in `index.html`, one stylesheet in `src/style.css`, and small
progressive-enhancement scripts in `src/main.ts`. Content is readable without
JavaScript; JS only adds the menu, scroll effects, and config-driven links.

## Run locally

```bash
npm install
npm run dev        # development server
npm run build      # type-check + production build into dist/
npm run preview    # preview the production build
```

## Configure the Join section

All external links live in **`src/config.ts`** — the single place to edit:

- `recruitmentFormUrl` — interest/recruitment form URL (e.g. a Google Form).
- `contactEmail` — public contact email (used as a mailto fallback when no
  form URL is set, or shown alongside the form).
- `socials` — Instagram / LinkedIn / Facebook / X URLs.

Empty values are never rendered as dead buttons: with no form or email set,
the Join section honestly shows an “opening soon” notice instead.

## Logo placeholder

No logo files existed in `brand/` when this site was built (only a README spec).
The eye-with-X mark used across the site is a **provisional drawing of the
described concept**, marked as such in the files. To use the final artwork:

1. Replace the `<symbol id="roaa-eye">` contents in `index.html` with the final
   SVG paths (keep the same `viewBox="0 0 64 40"` or adjust it), **or** drop the
   final exports into `brand/` and `public/` and point the `<use>`/favicon
   references at them.
2. Replace `public/favicon.svg` with the final symbol/favicon export.

Do not redesign the mark — only swap in the approved artwork.

## Project structure

```
website/
├── index.html          # all page content + sections (semantic HTML)
├── vite.config.ts      # base './' so any GitHub Pages path works
├── public/
│   └── favicon.svg     # provisional mark (replace with final export)
└── src/
    ├── config.ts       # form / email / social links — edit this
    ├── main.ts         # menu, hero eye, reveals, join rendering
    └── style.css       # monochrome editorial design system
```

## Deploy to GitHub Pages

Deployment is automated by `.github/workflows/deploy-website.yml`
(at the repository root). The Vite `base: './'` setting makes the build work
from the project path `https://<user>.github.io/ROAA/` as well as a custom
domain — no path rewriting needed.

1. **Enable Pages first (required, once):** on GitHub, open the repo →
   *Settings → Pages → Build and deployment → Source: **GitHub Actions***,
   then save. This must be done **before** the first workflow run — if the
   run fails at “Configure Pages” with
   `HttpError: Not Found … Get Pages site failed`, that 404 simply means
   Pages is not enabled yet (the workflow’s `enablement` option cannot
   create the site with the default `GITHUB_TOKEN`; it would need a
   personal access token with Pages/admin rights). After enabling via
   Settings, go to *Actions → Deploy ROAA website to GitHub Pages →
   Re-run all jobs* (or push again) and the same workflow succeeds.
2. **Push to `main`** (changes under `website/` trigger the workflow), or run
   the workflow manually from the *Actions* tab (*Deploy ROAA website to
   GitHub Pages → Run workflow*).
3. When the run finishes, the site is live at
   `https://<your-username>.github.io/ROAA/` (the URL is also shown in the
   workflow’s `github-pages` environment).

Manual alternative: `npm run build`, then publish the contents of `dist/`
with any static host, or push `dist/` to a `gh-pages` branch and select it
under *Settings → Pages → Source: Deploy from a branch*.
