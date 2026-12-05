# Huurbaken

Website for **Huurbaken**, a fictional German company that buys rented homes and apartment buildings directly from their owners. The site's one goal is to get property owners to leave their details so Huurbaken can contact them.

Built for the Marstark 24-hour build challenge. All content and data are fictional / test data.

- **Live:** _coming soon_
- **Languages:** Dutch (default) and English, with a language switch that keeps you on the same page

## Tech stack

| Area      | Choice                                                                                                                  |
| --------- | ----------------------------------------------------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components), React 19, TypeScript                                   |
| Styling   | Tailwind CSS 4                                                                                                          |
| i18n      | Built-in Next.js routing: `app/[lang]` root segment, `next/root-params`, JSON dictionaries, locale-detecting `proxy.ts` |
| Hosting   | Vercel (HTTPS)                                                                                                          |

## How the languages work

- Every page lives under `/nl/...` or `/en/...` and is pre-rendered for both locales.
- Visiting a URL without a locale (e.g. `/`) redirects to the visitor's saved choice, then their browser language, then Dutch ([`src/proxy.ts`](src/proxy.ts)).
- Texts live in [`src/i18n/messages/nl.json`](src/i18n/messages/nl.json) and [`en.json`](src/i18n/messages/en.json). The Dutch file is type-checked against the English one, so a missing translation fails the build.
- The switch ([`src/components/language-switcher.tsx`](src/components/language-switcher.tsx)) swaps the locale prefix of the current path and remembers the choice in a cookie.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. You'll be redirected to `/nl` or `/en`.

| Script              | What it does                       |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the dev server               |
| `npm run build`     | Production build                   |
| `npm run lint`      | ESLint                             |
| `npm run typecheck` | Generate route types and run `tsc` |
| `npm run format`    | Format everything with Prettier    |

## Project structure

```
src/
  app/[lang]/        pages and the root layout, one tree for both languages
  components/        shared UI
  i18n/              locale config, dictionary loader, nl/en messages
  proxy.ts           redirects locale-less URLs to /nl or /en
```

## Brand

Logo files, colors and fonts: _added in the next step_.
