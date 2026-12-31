# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

`AGENTS.md` (imported above) holds the Angular/TypeScript coding rules. This file covers commands and architecture only; don't duplicate the rules here.

## Project

New version of the owner's personal portfolio: Angular 22, PrimeNG 22, Tailwind 4, Transloco, Vitest. UI text is Spanish first (`es-MX`), with `en-US` as the second language.

Sibling directories are useful references and are separate repositories:

- `../mjodlanding`: same stack and same folder layout, already built out. Look there first for a working example of a repository port, use case, provider wiring or Transloco setup.
- `../davidmctf.github.io` (Angular 20) and `../portafolio-vue`: previous portfolios, the source for content (projects, CV, images).

## Commands

Use pnpm (set in `angular.json`).

```bash
pnpm start                                          # dev server, http://localhost:4200
pnpm build                                          # production build (default configuration)
pnpm test --no-watch                                # all tests once
pnpm test --no-watch --include src/app/app.spec.ts  # one file
pnpm test --no-watch --filter "should render"       # by test name (regex)
pnpm icons                                          # rebuild the icon font (start and build run it)
pnpm format                                         # Prettier; there is no ESLint
```

Husky runs lint-staged (Prettier) on commit and `format:check && build && test` on push. There is no e2e framework.

## Architecture

Clean Architecture, guideline A (layer-first) of `../Clean_Architecture_FrontEnd.md`. Layers under `src/app/`, dependencies pointing inward to `core/`; each has a path alias (`@core/*`, `@data/*`, ...):

- `core/`: `models`, `repositories` (ports: abstract classes used as DI tokens) and `usecases`. Add a use case only when it holds logic; no pass-through use cases.
- `data/repositories/`: implementations of the ports.
- `infrastructure/`: app-wide setup (PrimeNG, Transloco, WhatsApp, providers).
- `presentation/`: `layouts`, `pages` (lazy loaded from `app.routes.ts`), `components` and `store` (signal state: theme, language, contact).
- `shared/`: components and utilities with no knowledge of a page.

Bind ports to implementations, and register use cases, in `provideCoreFeature()` (`infrastructure/providers/core.providers.ts`).

The site is fully static: `outputMode: "static"` makes `pnpm build` write one HTML file per route, and nothing runs on a server (`@angular/ssr` is only used during the build). So components also run in Node while building: use `DOCUMENT`, and touch `window`, `localStorage` and similar only in `afterNextRender` or event handlers. `app.config.server.ts` holds what only applies to the build.

URLs are real paths. A script in `index.html` redirects links of the previous site (`/#/sfd-project`). When adding a route, add it to that script and to `public/sitemap.xml`. In-page links use `routerLink` + `fragment`; a plain `href="#id"` would go to the home page. Unknown URLs, including those of the previous site, redirect to home.

`<app-moving-squares>` draws the animated background of a section. Its parent must be `relative isolate`.

### Translations

Transloco loads `public/i18n/<lang>.json`; both languages are preloaded before the first render. Every key must exist in `es-MX.json` and `en-US.json`. The SFD page has its own files in `public/i18n/sfd/`, loaded by a route resolver (`sfd-texts.ts`); its lists are matched by position with the code in `sfd-samples.ts` and the constants of each section. The agents, rules, skill and hooks shown there are imported from `plugins/sfd`. `LanguageService` owns the active language, its localStorage key and the `lang` attribute of `<html>`.

Each route's `title` is a key of `meta` in the translation files; `PageMetaStrategy` writes the title, description, canonical URL and link preview from it. The preview image is `public/images/og.png`; the structured data about the author is in `index.html`.

### Icon fonts

`src/assets/material-symbols.woff2` holds only the icons in use (the full font is 4 MB). `scripts/icon-font.mjs` generates it from the icon names it finds in `src/app`, so names must be written whole, never built by concatenation. After adding an icon while the dev server runs, run `pnpm icons`; commit the generated files. Only the brand icons (`fa-brands`) of Font Awesome are loaded.

### SFD plugin

`plugins/sfd/` is a plugin for Claude Code and GitHub Copilot, not part of the Angular app; `.claude-plugin/marketplace.json` publishes it from this repository. Its `agents/*.agent.md` are the source of the agents in `../.claude/agents`, which differ only in the path of the session scripts. After a change, run `claude plugin validate plugins/sfd` and raise `version` in `plugin.json`, or installed copies do not update.

### Theming

- Dark mode is the `app-dark` class on `<html>`. Three places must agree on it: `darkModeSelector` in `prime-ng.config.ts`, `@custom-variant dark` in `styles.css`, and `ThemeService`.
- The inline script in `index.html` sets the class before Angular starts, to avoid a flash. It reads the same `portafolio-theme` localStorage key as `ThemeService`; change both together.
- PrimeNG styles sit in the `primeng` CSS layer, ordered before `utilities`, so Tailwind classes override PrimeNG components.
- Colors come from the PrimeNG preset (cyan primary, slate surfaces). Use `tailwindcss-primeui` classes such as `bg-surface-50` or the `--p-*` variables, not hardcoded colors.
- Do not change the PrimeNG theme preset. Solve contrast per element with Tailwind classes, e.g. `text-primary-700! dark:text-primary-300!`: the default primary color fails WCAG AA on white, so every outlined, text or filled PrimeNG button needs checking in light mode.
