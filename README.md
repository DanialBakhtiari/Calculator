# Precision — Engineering Calculator

A fast, fully client-side toolkit for students and engineers, built as a static
SvelteKit site. It ships three focused tools behind a single, polished
interface, in English (LTR) and Persian (RTL):

- **Scientific** — an advanced scientific & engineering calculator with a
  caret-aware expression editor, degree/radian/gradian modes, live result
  preview, calculation history and full keyboard support.
- **Solver** — an algebra & calculus engine: solve equations, differentiate,
  integrate, simplify, expand and factor.
- **Probability** — combinatorics (factorial, permutations, combinations),
  simple/binomial/normal probability, plus an extensive unit converter across
  ten categories.

Everything runs in the browser — there is no backend and no tracking. The whole
site is prerendered to plain HTML, so it works on any static host. It is an
installable **PWA** that runs fully offline once loaded, and first-time visitors
get a short, bilingual "How to use" tour (reopenable from the header).

## Tech stack

| Area        | Choice                                                          |
| ----------- | -------------------------------------------------------------- |
| Framework   | SvelteKit (Svelte 5 runes) + Vite                              |
| Output      | `@sveltejs/adapter-static` — prerendered, no server            |
| Styling     | Tailwind CSS v4 (CSS-first theme tokens) + dark/light system   |
| Math        | [math.js](https://mathjs.org) (scientific), [nerdamer](https://nerdamer.com) (symbolic algebra & calculus) |
| i18n        | Custom lightweight message catalogs, `/en` + `/fa` routes, RTL |
| SEO         | Per-route meta, Open Graph, hreflang, JSON-LD, sitemap         |
| PWA         | Web manifest + service worker (offline precache of app & engines) |

A full breakdown of the skills and libraries behind the project lives in
[`required_skills.md`](./required_skills.md). The original build brief is kept
verbatim in [`master_prompt.md`](./master_prompt.md).

## Getting started

Requires Node.js 20+.

```sh
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
```

## Building

```sh
npm run build    # prerender the site into ./build
npm run preview  # serve the production build locally
npm run check    # type-check with svelte-check
```

The `build/` folder is a self-contained static site — upload its contents to any
web host.

## Project structure

```
src/
  app.html                     document shell (lang/dir placeholders, fonts, no-FOUC theme)
  app.css                      Tailwind + design tokens (dark default, .light override)
  hooks.server.ts              stamps lang/dir onto each prerendered page
  params/locale.ts             route matcher limiting [lang] to en | fa
  lib/
    config.ts                  site URL, author, links (edit before deploy)
    theme.ts                   dark/light store, persisted to localStorage
    i18n/                       locale helpers + EN/FA message catalogs
    math/                      format, scientific, solver, probability, units
    components/                Header, Footer, Seo, ThemeToggle, LangToggle + the 3 modes
  routes/
    +page.svelte               root: redirect to the visitor's locale
    [lang=locale]/             per-locale layout + the three mode pages
static/                        robots.txt, sitemap.xml
.github/workflows/deploy.yml   CI/CD (FTP or SSH)
```

## Internationalization

`en` is the source of truth for the message catalog; `fa` is typed against it so
a missing translation is a compile error. Each locale is a real, prerendered URL
tree (`/en/…`, `/fa/…`) with correct `lang`/`dir`, hreflang alternates and
Perso-Arabic digit formatting. The heavy math libraries are code-split and load
only on the route that needs them.

## Configuration

Before deploying, set the canonical origin and links in
[`src/lib/config.ts`](./src/lib/config.ts):

```ts
export const SITE = {
  url: 'https://calculator.danialbakhtiari.ir', // canonical origin
  author: 'Danial Bakhtiari',
  authorUrl: 'https://danialbakhtiari.ir',
  github: 'https://github.com/DanialBakhtiari/calculator'
};
```

The same origin is referenced in `static/robots.txt` and `static/sitemap.xml`.
If you change the deployment path, also update `paths.base` in `svelte.config.js`
and `start_url` / `scope` in `static/manifest.webmanifest`.

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys it on every push to
`main`, or on demand from the Actions tab.

- **FTP/FTPS** (default) — set `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, and
  optionally `FTP_SERVER_DIR`.
- **SSH/rsync** — run the workflow manually with method `ssh` and set
  `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY`, `SSH_TARGET_DIR`, and optionally
  `SSH_PORT`.

Add these as repository secrets under **Settings → Secrets and variables →
Actions**.

## License

© Danial Bakhtiari. All rights reserved.
