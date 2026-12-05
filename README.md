# Huurbaken

Website for **Huurbaken**, a fictional German company that buys rented homes and apartment buildings directly from their owners. The site's one goal is to get property owners to leave their details so Huurbaken can contact them.

Built for the Marstark 24-hour build challenge. All content and data are fictional / test data.

- **Live:** [huurbaken-nine.vercel.app](https://huurbaken-nine.vercel.app)
- **Repository:** [github.com/nirobsmh/huurbaken](https://github.com/nirobsmh/huurbaken)
- **Languages:** Dutch (default) and English, with a language switch that keeps you on the same page

## For reviewers: try it in two minutes

| Page                      | Dutch                                                                             | English                                                               |
| ------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Home                      | [/nl](https://huurbaken-nine.vercel.app/nl)                                       | [/en](https://huurbaken-nine.vercel.app/en)                           |
| Lead form (the main goal) | [/nl/verkopen](https://huurbaken-nine.vercel.app/nl/verkopen)                     | [/en/sell](https://huurbaken-nine.vercel.app/en/sell)                 |
| How it works              | [/nl/zo-werkt-het](https://huurbaken-nine.vercel.app/nl/zo-werkt-het)             | [/en/how-it-works](https://huurbaken-nine.vercel.app/en/how-it-works) |
| Team's leads page         | [/admin](https://huurbaken-nine.vercel.app/admin) (English only, needs a sign-in) |                                                                       |

1. Open the home page and switch **NL ↔ EN** at the top: you stay on the same page, and the URL is translated too.
2. Pick a property type in the hero. The form opens with that type filled in. Send it with test data (it checks every step, in your language).
3. Sign in at [/admin](https://huurbaken-nine.vercel.app/admin) with the username `admin` and the password from the submission email. Your lead is at the top; change its status from the dropdown.
4. Resize the window or open it on a phone: every page works from 320 px wide.

## Brand at a glance

<p>
  <img src="brand/huurbaken-logo.svg" alt="Huurbaken logo" height="48">
  &nbsp;&nbsp;
  <img src="brand/huurbaken-icon.svg" alt="Huurbaken app icon" height="48">
</p>

- **Logo files:** [`brand/huurbaken-logo.svg`](brand/huurbaken-logo.svg) (primary), [`huurbaken-logo-reversed.svg`](brand/huurbaken-logo-reversed.svg) (on navy), [`huurbaken-mark.svg`](brand/huurbaken-mark.svg) (mark only), [`huurbaken-icon.svg`](brand/huurbaken-icon.svg) (app icon / SVG favicon), [`favicon.ico`](brand/favicon.ico) (16, 32, 48 px), [`apple-touch-icon.png`](brand/apple-touch-icon.png)
- **Colors:** Ink Navy `#13293D` · Brick `#B8492A` · Brick Dark `#9C3B21` · Ember `#E07A55` · Sand `#F6F1E9` · Stone `#E8DFD0` · Slate `#56677A` · Sage `#45704F`
- **Fonts:** [Fraunces](https://fonts.google.com/specimen/Fraunces) (headings, wordmark) and [Inter](https://fonts.google.com/specimen/Inter) (body, forms)

The idea behind them, every file and each color's role are in [Brand](#brand) below.

## Challenge deliverables

| Asked for                      | Where                                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Live link (HTTPS)              | [huurbaken-nine.vercel.app](https://huurbaken-nine.vercel.app), hosted on Vercel ([Deploy](#deploy))       |
| Git repository                 | This repository                                                                                            |
| Logo (SVG) and favicon         | [`brand/`](brand), see [Brand at a glance](#brand-at-a-glance) and [Logo files](#logo-files)               |
| Color codes and font names     | [Brand at a glance](#brand-at-a-glance), [Colors](#colors) and [Fonts](#fonts)                             |
| Bilingual NL / EN with switch  | [How the languages work](#how-the-languages-work)                                                          |
| Owners can leave their details | [The lead form](#the-lead-form): validated, saved in Supabase, shown on [/admin](#admin-page-and-supabase) |
| Responsive                     | Every page checked at 320, 375, 768, 1024 and 1280 px wide, with no sideways scrolling                     |

**The rules:**

- **Original work.** The logo, copy and design were made for this challenge; no existing website, company name, logo or text is copied.
- **Open source and free photos only.** Every library is open source (see [Tech stack](#tech-stack)); photos are free [Unsplash](https://unsplash.com/license) images.
- **Test data only.** Company details, reviews, team, numbers and leads are fictional. The legal pages are marked as demo, and email addresses use the reserved `.example` and `.test` domains.
- **Built with AI tools, as allowed.** See [How it was built](#how-it-was-built).

## Tech stack

| Area      | Choice                                                                                                                  |
| --------- | ----------------------------------------------------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components), React 19, TypeScript                                   |
| Forms     | React 19 server actions + [Zod 4](https://zod.dev) validation (shared by browser and server)                            |
| Database  | [Supabase](https://supabase.com) (Postgres + Auth) with row level security, for leads and the admin sign-in             |
| Styling   | Tailwind CSS 4, [Lucide](https://lucide.dev) icons                                                                      |
| Images    | Free [Unsplash](https://unsplash.com/license) photos, resized and served as AVIF/WebP by `next/image`                   |
| i18n      | Built-in Next.js routing: `app/[lang]` root segment, `next/root-params`, JSON dictionaries, locale-detecting `proxy.ts` |
| Hosting   | Vercel (HTTPS)                                                                                                          |

## How the languages work

- Every page lives under `/nl/...` or `/en/...` and is pre-rendered for both locales.
- Visiting a URL without a locale (e.g. `/`) redirects to the visitor's saved choice, then their browser language, then Dutch ([`src/proxy.ts`](src/proxy.ts)).
- Texts live in [`src/i18n/messages/nl.json`](src/i18n/messages/nl.json) and [`en.json`](src/i18n/messages/en.json). The Dutch file is type-checked against the English one, so a missing translation fails the build.
- URLs are translated too: `/nl/verkopen` ↔ `/en/sell`, `/nl/over-ons` ↔ `/en/about`. The map lives in [`src/i18n/routes.ts`](src/i18n/routes.ts); page folders use the English slug and `next.config.ts` rewrites the Dutch slugs onto them. A wrong-language slug (`/nl/sell`) redirects to the right one, so every page has exactly one URL per language.
- The switch ([`src/components/language-switcher.tsx`](src/components/language-switcher.tsx)) takes you to the same page in the other language (using that route map) and remembers the choice in a cookie.

## The home page

Everything on the home page points to one action: leaving your details.

- The hero is step 1 of the lead form. Picking a property type (apartment, house, apartment building, portfolio) opens the form with that type already filled in (`/nl/verkopen?type=building`).
- The sections below answer the questions an owner has before they fill it in: how it works, what you buy, why sell to you, who has sold before, and the top FAQs. Each ends in a way to the form.
- On phones a "Get a free offer" bar stays at the bottom of the screen.

Reviews, numbers and names are fictional test data.

## The lead form

The form at `/nl/verkopen` (`/en/sell`) is the site's main goal. It has three short steps: the property, the owner's plans, and contact details.

- **Validation:** one Zod schema ([`src/lib/leads/schema.ts`](src/lib/leads/schema.ts)) runs in the browser before each step and again in the server action. Errors are shown next to the field, in the visitor's language, and focus moves to the first problem.
- **Submission:** a Next.js server action ([`src/lib/leads/actions.ts`](src/lib/leads/actions.ts)) validates the lead, **saves it in Supabase**, then redirects to the thank-you page. The team sees it on [`/admin`](#admin-page-and-supabase). If Supabase isn't configured or can't be reached, the lead is written to the server log instead (`[lead] …` in the terminal or Vercel's Logs tab), so it's never lost and the owner still gets the thank-you page.
- **Spam:** a hidden honeypot field plus a minimum fill-in time. Bots see the normal thank-you page, but their submission is dropped.
- **Without JavaScript:** all steps show as one long form and the server action still validates and accepts it.
- **Accessibility:** real labels, `aria-invalid` / `aria-describedby` on errors, grouped radio buttons, and focus moves to each new step's heading.

## The other pages

| Page (NL / EN)                                          | What's on it                                                                                              |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Zo werkt het / How it works                             | The five steps with timings, the documents we need, how the offer is calculated, who pays what            |
| Wat wij kopen / What we buy                             | Each property type with a "Get an offer" link into the form, common situations, cities, what we don't buy |
| Over ons / About                                        | Story, numbers, promises to owners and tenants, the (fictional) team                                      |
| Veelgestelde vragen / FAQ                               | 16 questions in four topics. Questions marked `featured` also appear on the home page                     |
| Contact                                                 | Phone, email and address, a way into the form, a note for tenants                                         |
| Privacyverklaring / Privacy policy, Impressum / Imprint | GDPR privacy policy and the imprint German law requires (§ 5 DDG), both marked as demo                    |

- Every page ends in a way to the lead form.
- Company details (address, phone, register number…) live once in [`src/lib/site.ts`](src/lib/site.ts). Legal texts use placeholders like `{email}` that are filled from there.
- **404:** unknown URLs get a real `404` status and a page that's fully rendered on the server ([`src/app/global-not-found.tsx`](src/app/global-not-found.tsx)). It holds both languages; a small inline script shows the one from the URL, and without JavaScript both are shown.

## Admin page and Supabase

`/admin` is where the team sees the leads. It's English-only, needs a sign-in, and is hidden from search engines.

- **Sign in** at `/admin/login` with the username `admin` and its password (a Supabase Auth account, see below). Nobody can sign up: admin accounts are only made with `npm run create-admin`.
- **The list** shows every lead, newest first: name, email and phone (click to mail or call), the property, rent, when they want to sell and their message. Times are Berlin time.
- **Status:** each lead moves through _New → Contacted → Offer sent → Closed_. Change it from the dropdown; it saves straight away. Filter the list by status with the buttons at the top.

**How it's protected.** The database itself decides who sees what, so a bug in a page can't leak leads ([`supabase/migrations`](supabase/migrations)):

| Who                                 | Can                                                              |
| ----------------------------------- | ---------------------------------------------------------------- |
| The website's server (secret key)   | Add leads. The key never leaves the server.                      |
| Anyone with the public key          | Nothing: can't read or add leads.                                |
| A signed-in user listed in `admins` | Read leads and change their **status**. Not the owner's details. |
| Any other signed-in user            | Nothing.                                                         |

On top of that, [`src/proxy.ts`](src/proxy.ts) sends visitors without a session to the sign-in page, and the admin page checks the session and admin role again before loading anything.

### Set up Supabase (once)

1. Create a project on [supabase.com](https://supabase.com). Pick the region **Frankfurt (eu-central-1)**, as the privacy policy says.
2. **SQL Editor:** paste and run [`supabase/migrations/20261205120000_leads.sql`](supabase/migrations/20261205120000_leads.sql). (Or with the Supabase CLI: `supabase link` then `supabase db push`.)
3. **Authentication → Sign In / Providers:** turn off **Allow new users to sign up**.
4. **Project Settings → API Keys:** copy the project URL, the **publishable** key and a **secret** key into the environment variables below (on Vercel, and in `.env.local`). Older projects show these as the `anon` and `service_role` keys; those work too.
5. **Create the admin account** from your computer:
   ```bash
   npm run create-admin
   ```
   It creates the user `admin` with a random 16-character password, makes it an admin, and prints the password in your terminal (only there). Run it again for a new password; the old one stops working. `npm run create-admin -- maria` makes another admin called `maria`.

| Variable                   | Value                                       |
| -------------------------- | ------------------------------------------- |
| `SUPABASE_URL`             | `https://<project-ref>.supabase.co`         |
| `SUPABASE_PUBLISHABLE_KEY` | Publishable key (`sb_publishable_…`)        |
| `SUPABASE_SECRET_KEY`      | Secret key (`sb_secret_…`). Keep it secret. |

**How usernames work:** Supabase Auth accounts need an email address, so the username `admin` is stored as `admin@huurbaken.test`. `.test` is a reserved domain, so no mail is ever sent there ([`src/lib/supabase/admin-login.ts`](src/lib/supabase/admin-login.ts)).

All three are server-only: the browser never talks to Supabase directly. See [`.env.example`](.env.example).

### Supabase on your own computer (optional)

With Docker running and the [Supabase CLI](https://supabase.com/docs/guides/local-development) installed:

```bash
supabase start
```

This starts a local Supabase on ports 553xx, applies the migration and loads [`supabase/seed.sql`](supabase/seed.sql): four sample leads and a local `admin` account (its password is at the top of that file). Put the URL and keys from `supabase status` into `.env.local`, run `npm run dev`, and open http://localhost:3000/admin. `supabase db reset` starts over with fresh sample data; `supabase stop` shuts it down.

## Search engines and sharing

- **Titles and descriptions:** every page has its own, in its own language ([`src/lib/seo.ts`](src/lib/seo.ts)).
- **One URL per page:** each page names itself as the canonical URL and links to its translation with `hreflang` (`nl`, `en`, and `x-default` → Dutch). `/nl/verkopen?type=house` points to `/nl/verkopen`, so search engines see one form page.
- **Sitemap and robots:** [`/sitemap.xml`](src/app/sitemap.ts) lists every page in both languages with its translation; [`/robots.txt`](src/app/robots.ts) points to it. The thank-you page is `noindex` and left out.
- **Link previews:** sharing a link (WhatsApp, LinkedIn, X, Slack…) shows a branded image in the page's language, built at build time ([`src/app/[lang]/opengraph-image.tsx`](src/app/[lang]/opengraph-image.tsx)).
- **Structured data:** the home page describes the company (schema.org `Organization` + `WebSite`), the FAQ page lists its questions (`FAQPage`).
- **Absolute URLs** come from `NEXT_PUBLIC_SITE_URL`, or on Vercel from the production domain automatically. Locally they fall back to `http://localhost:3000`.

## Accessibility

- A "Skip to content" link, visible focus outlines everywhere, and `lang` set on every page (and on the language links).
- One `h1` per page and no skipped heading levels; landmarks (`header`, `nav`, `main`, `footer`) with labels where there are several.
- All text meets WCAG AA contrast. Checked on every page with a script that compares each text's color against its real background.
- The mobile menu closes with Escape and returns focus to its button; FAQ answers use native `<details>`, so they work with the keyboard and without JavaScript.
- Form: see [The lead form](#the-lead-form).

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. You'll be redirected to `/nl` or `/en`.

Without a `.env.local`, everything works except `/admin`, and sent leads are printed in the terminal. To save leads and use `/admin` locally, see [Admin page and Supabase](#admin-page-and-supabase).

| Script              | What it does                       |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the dev server               |
| `npm run build`     | Production build                   |
| `npm run lint`      | ESLint                             |
| `npm run typecheck` | Generate route types and run `tsc` |
| `npm run format`    | Format everything with Prettier    |

## Deploy

The site is a standard Next.js app and runs on [Vercel](https://vercel.com) with no extra setup:

1. On Vercel, choose **Add New → Project** and import this GitHub repository. The defaults (framework Next.js, `npm run build`) are correct.
2. Deploy. Vercel serves it over HTTPS and redeploys on every push to `main`.
3. **Settings → Environment Variables:** add the three Supabase variables from [Set up Supabase](#set-up-supabase-once), then **Redeploy** so the build picks them up.
4. Optional: with a custom domain, also set `NEXT_PUBLIC_SITE_URL` (e.g. `https://huurbaken.nl`) so canonical URLs, the sitemap and link previews use it. Without it, the Vercel production domain is used.

New leads then appear on `https://<your-domain>/admin`. Without the Supabase variables the site still works, and leads show up in the project's **Logs** tab as `[lead] …`.

## Project structure

```
brand/               logo SVGs, favicon and app icons (source of truth)
src/
  app/[lang]/        pages and the root layout, one tree for both languages
  app/admin/         the team's leads page and sign-in (its own root layout, English only)
  app/[lang]/opengraph-image.tsx  link preview image, one per language
  app/global-not-found.tsx  the 404 page
  app/sitemap.ts, robots.ts, manifest.ts  /sitemap.xml, /robots.txt, web app manifest
  app/icon.svg …     favicon / app icons served by Next.js
  components/
    home/            home page sections (hero, steps, what we buy, reviews, FAQ, …)
    layout/          header, mobile menu, footer, phone CTA bar
    lead-form/       the 3-step lead form and its field components
    ui/              buttons, container, section heading
    page-header.tsx  the top band of every content page
    legal-page.tsx   layout for the privacy policy and imprint
    faq-list.tsx, final-cta.tsx, json-ld.tsx, property-icon.tsx, logo.tsx   shared pieces
  i18n/              locale config, route map, dictionary loader, nl/en messages
  lib/               company details, SEO helpers, property types, photo URLs
  lib/leads/         lead schema (Zod), the server action, lead statuses
  lib/supabase/      Supabase clients (session and secret), env, types, the /admin proxy check
  proxy.ts           redirects locale-less URLs to /nl or /en; guards /admin
scripts/
  create-admin.mjs   `npm run create-admin`: creates the admin account, prints its password
supabase/
  migrations/        the database: leads, admins, row level security
  seed.sql           local sample data and a local admin (never runs on the cloud project)
  config.toml        settings for the local Supabase (`supabase start`)
```

## How it was built

Built within the 24-hour window with [Claude Code](https://claude.com/claude-code) as the coding agent: I set the plan and the decisions, the agent wrote and tested the code (type checks, lint, production builds, and checks in a real browser at five screen widths), and I reviewed and committed each step myself.

| Commit              | What it added                                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `scaffold`          | Next.js 16, TypeScript, Tailwind, ESLint, Prettier                                                               |
| `the brand`         | Logo, mark and favicons, color tokens, fonts                                                                     |
| `the site frame`    | Dutch/English routing with translated URLs, language switch, header, footer, mobile menu                         |
| `home page`         | The home page, built around getting to the form                                                                  |
| `pages`             | The 3-step lead form, and the other pages: how it works, what we buy, about, FAQ, contact, privacy, imprint, 404 |
| `support and fixes` | SEO (hreflang, sitemap, structured data, link previews) and an accessibility pass                                |
| `admin`             | Leads saved in Supabase, and the `/admin` page with sign-in and lead status                                      |
| `username`          | Sign in with a username, and `npm run create-admin`                                                              |
| `alive`             | The beacon motif across the site, and calm, reduced-motion-aware animation                                       |

## Brand

<p>
  <img src="brand/huurbaken-logo.svg" alt="Huurbaken logo" height="56">
  &nbsp;&nbsp;
  <img src="brand/huurbaken-icon.svg" alt="Huurbaken app icon" height="56">
</p>

**Idea.** _Huur_ means rent, _baken_ means beacon. The mark is a rented house with its door lit and light rays at the roof peak: a clear, trusted signal for owners who want to sell. The lit doorway is also the brand's one accent color, so the brick tone always means "this is where you act".

### Logo files

| File                                                                     | Use                                 |
| ------------------------------------------------------------------------ | ----------------------------------- |
| [`brand/huurbaken-logo.svg`](brand/huurbaken-logo.svg)                   | Primary logo, for light backgrounds |
| [`brand/huurbaken-logo-reversed.svg`](brand/huurbaken-logo-reversed.svg) | Logo for dark (navy) backgrounds    |
| [`brand/huurbaken-mark.svg`](brand/huurbaken-mark.svg)                   | Mark only, for tight spaces         |
| [`brand/huurbaken-icon.svg`](brand/huurbaken-icon.svg)                   | App icon / SVG favicon (navy tile)  |
| [`brand/favicon.ico`](brand/favicon.ico)                                 | Favicon, 16 + 32 + 48 px            |
| [`brand/apple-touch-icon.png`](brand/apple-touch-icon.png)               | iOS home screen, 180 px             |
| `brand/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`            | Web app manifest icons              |

The wordmark is Fraunces SemiBold converted to outlines, so the SVGs render identically without the font installed.

### Colors

| Swatch                                            | Name       | Hex       | Role                                                 |
| ------------------------------------------------- | ---------- | --------- | ---------------------------------------------------- |
| ![](https://placehold.co/24x24/13293D/13293D.png) | Ink Navy   | `#13293D` | Primary text, logo, dark sections. Trust, stability. |
| ![](https://placehold.co/24x24/B8492A/B8492A.png) | Brick      | `#B8492A` | Calls to action and accents. Warm, "home".           |
| ![](https://placehold.co/24x24/9C3B21/9C3B21.png) | Brick Dark | `#9C3B21` | Hover state of Brick; small labels (AA on Stone too) |
| ![](https://placehold.co/24x24/E07A55/E07A55.png) | Ember      | `#E07A55` | Decorative accent on navy only (beacon rays)         |
| ![](https://placehold.co/24x24/F6F1E9/F6F1E9.png) | Sand       | `#F6F1E9` | Page background. Warmer than plain white.            |
| ![](https://placehold.co/24x24/E8DFD0/E8DFD0.png) | Stone      | `#E8DFD0` | Borders, alternate section background                |
| ![](https://placehold.co/24x24/56677A/56677A.png) | Slate      | `#56677A` | Secondary text                                       |
| ![](https://placehold.co/24x24/45704F/45704F.png) | Sage       | `#45704F` | Success / confirmation states                        |

Contrast (WCAG): Navy on Sand 13.2:1, white on Brick 5.2:1, Slate on Sand 5.2:1, Sage on Sand 5.1:1. Every text pairing passes AA.

### Fonts

| Font                                                   | Use                      | Why                                                                               |
| ------------------------------------------------------ | ------------------------ | --------------------------------------------------------------------------------- |
| [Fraunces](https://fonts.google.com/specimen/Fraunces) | Headings, wordmark (600) | A warm, slightly old-style serif: established and trustworthy, not corporate-cold |
| [Inter](https://fonts.google.com/specimen/Inter)       | Body text, UI, forms     | Very legible at small sizes and on phones, so forms are easy to read              |

Both are open-source (SIL OFL) Google Fonts, self-hosted at build time with `next/font`.

### Motifs and motion

The beacon from the logo carries through the site, so the brand is more than a logo in the corner:

- **The lit doorway.** The mark's door glows from Brick to Ember and its three rays light up one after another: in the hero label, on every page header, in the call-to-action block and on the footer street. The header logo's rays light up once on hover.
- **The rays on their own** shine from the corner of the hero photo and into the navy "why owners choose us" section, with a soft Ember glow.
- **A street of rented houses** runs along the top of the footer; one of them is the Huurbaken house, with its door lit.
- **The promise in Brick.** The second half of the hero headline ("Your tenants stay.") is in Brick Dark with a hand-drawn Ember underline.
- **A city ticker** slides the cities Huurbaken buys in across the home page.

Motion is calm and short: content rises into view as it scrolls in, the hero rises in on load, the numbers count up once, the steps line draws itself, and cards lift on hover. All of it is CSS except the counters ([`count-up.tsx`](src/components/count-up.tsx)), and all of it switches off for visitors who ask for reduced motion. Browsers without scroll-driven animations show everything straight away.
