# Required Skills & Competencies

A comprehensive breakdown of the technical skills, libraries, and disciplines needed to build and maintain this project.

## 1. Frontend Architecture

- **SvelteKit** — file-based routing, layouts, load functions, static-site generation (`adapter-static`, `prerender`).
- **Svelte 5** — runes-based reactivity, component composition, stores, transitions.
- **Vite** — build tooling, dev server, code-splitting, environment configuration.
- **TypeScript** — typed math engine boundaries, shared interfaces for calculator state.
- **Component architecture** — designing reusable, framework-agnostic UI primitives (keypad, display, tabs, toggle switches, dialogs).

## 2. Styling & Design Systems

- **TailwindCSS v4** — utility-first styling, design tokens, dark-mode variants, container queries.
- **Responsive & mobile-first design** — fluid layouts for phone, tablet, and desktop.
- **Motion/animation design** — CSS transitions and Svelte transitions for tactile keypad feedback and view changes.
- **Accessible color systems** — WCAG 2.1 AA contrast ratios in both light and dark themes.
- **Iconography** — consistent icon set for calculator functions and navigation.

## 3. Internationalization (i18n) & RTL

- **Locale routing** — parallel `en` (LTR) and `fa` (RTL) routes/content trees.
- **RTL layout engineering** — logical CSS properties (`inset-inline`, `margin-inline`), `dir` attribute handling, mirrored iconography.
- **Persian typography & digit formatting** — correct Perso-Arabic numeral rendering, font stacks (e.g. Vazirmatn) for Persian text.
- **Translation management** — structured message catalogs, pluralization, locale-aware number formatting.

## 4. Mathematics & Computation Engine

- **math.js** — expression parsing/evaluation, matrix operations, unit conversion primitives, numeric precision handling.
- **Numerical methods** — root-finding (bisection/Newton-Raphson), quadratic/polynomial formulas, linear system solving (Gaussian elimination).
- **Computer algebra systems (CAS)** — symbolic differentiation, integration, and simplification (e.g. nerdamer) for calculus-level equation solving.
- **Combinatorics & probability theory** — permutations, combinations, binomial/normal distribution calculations.
- **Unit conversion domain knowledge** — length, mass, temperature, area, volume, speed, time, data storage, and their correct conversion factors.
- **Floating-point precision handling** — avoiding rounding artifacts in a calculator UI.

## 5. UX/UI Design

- **Interaction design** — keypad ergonomics, keyboard-shortcut parity, calculation history, error states.
- **Information architecture** — clear mode-switching between Scientific, Equation Solver, and Probability/Conversion tools.
- **Visual design** — premium, modern aesthetic (elevation, spacing rhythm, typography scale) comparable to polished consumer apps.
- **Dark/light theme systems** — token-based theming with persisted user preference.

## 6. SEO & Structured Data

- **Technical SEO** — per-route meta titles/descriptions, canonical URLs, Open Graph/Twitter cards.
- **Schema.org / JSON-LD** — `SoftwareApplication` and `WebApplication` structured data for calculator tooling.
- **Sitemap & robots.txt generation** for a static, prerendered site.
- **Core Web Vitals optimization** — bundle-size discipline, lazy-loading, minimal layout shift.

## 7. DevOps & CI/CD

- **GitHub Actions** — workflow YAML authoring, job/step configuration, secrets management.
- **Static-site deployment** — FTP and SSH/rsync deployment pipelines to shared hosting.
- **Build reproducibility** — lockfile discipline, Node version pinning, artifact caching.

## 8. Quality & Verification

- **Manual/automated testing of numeric edge cases** — division by zero, complex roots, invalid domains (e.g. log of a negative number), unit-conversion boundary values.
- **Cross-browser and RTL/LTR visual verification.**
- **Performance auditing** — Lighthouse scoring, bundle analysis.

## 9. Branding & Content

- **Copywriting** — concise UX copy per locale, calculator instructions/help text.
- **Attribution/footer implementation** per project branding requirements.
