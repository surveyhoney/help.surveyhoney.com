SurveyHoney Help Center
=======================

Static help center for SurveyHoney panelists.

Author: Afaan Bilal
&copy; SurveyHoney LLC

## Stack

- Astro 5 (static site generator)
- Tailwind CSS v4
- TypeScript
- CSV-driven content (`resources/question-bank.csv`)
- Sitemap (`@astrojs/sitemap`)
- Hosted on Cloudflare Pages

## Authoring articles

Edit `resources/question-bank.csv`. Columns:

| Column | Notes |
|---|---|
| `ID` | UUID v4. Generate with `uuidgen` (macOS/Linux) or any UUID tool. |
| `Topic Category` | Short topic name (Account, Surveys, Coins, PayPal, Security, Popular FAQ). |
| `Question` | The headline. |
| `Answer` | HTML-allowed: `<br>`, `<a href='…'>`, `<b>`, `<i>`. Quote the field if it contains commas. |

Each article gets a permalink at `/articles/<ID>/` and is searchable from the home page.

Deep-link from elsewhere:
- `https://help.surveyhoney.com/?focus_topic=Account` — opens with the Account topic preselected.
- `https://help.surveyhoney.com/?search_id=<UUID>` — opens with that article expanded and scrolled into view.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve dist/ locally
```

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output dir: `dist`
- Custom domain: `help.surveyhoney.com` (CNAME already in place via `CNAME` file)

## Migrating from old static site

The previous Vue 2 + Bootstrap 4 + jQuery static site has been replaced. The CSV authoring source is preserved (`resources/question-bank.csv`) so all article IDs remain stable — existing deep links of the form `?search_id=<UUID>` continue to work.
