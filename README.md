# MarketLens

MarketLens turns live financial and geopolitical news into plain-English context for oil, gold, US stocks, and inflation.

## Run & Operate

- `pnpm dev` — run the API (port 5001) and the web app (port 3000) together; needs Node 20.19+
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build:vercel` — build the web app into `public/` (what Vercel runs)
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/scripts run check:translations` — confirm every analysis sentence has an Arabic translation
- Secrets (copy `.env.example` to `.env`): `NEWS_API_KEY`, `ALPHA_VANTAGE_API_KEY`, `MONGODB_URI`, optional `X_BEARER_TOKEN`

## Stack

- pnpm workspaces, Node.js 20+, TypeScript 5.9
- Web: React 19, Vite 7, Tailwind CSS 4, TanStack Query, wouter
- API: Express 5, MongoDB (daily news snapshots)
- Validation: Zod; API codegen: Orval (from the OpenAPI spec)
- Deploy: Vercel (web + `/api` serverless function); Render config in `render.yaml`

## Where things live

```
api/index.ts                  Vercel serverless entry (imports the Express app)
artifacts/
  marketlens/src/             Web app
    pages/                    Overview, News desk, Gold vs stocks, 404
    components/               Market/news cards, shell, query states (ui/ = shadcn)
    lib/i18n.tsx              English/Arabic UI text, language switch, RTL
  api-server/src/
    app.ts, index.ts          Express app; local/Render server entry
    routes/                   health, market (overview, comparison), news
    services/
      news/                   analyze (rules), newsapi, daily-news, snapshot-store, x-posts
      market/                 overview, comparison
      market-data/            alpha-vantage (queued + cached quotes)
    lib/                      logger, http helpers, i18n (Arabic analysis text)
    types.ts                  Shared response shapes
lib/
  api-spec/openapi.yaml       Source of truth for the API contract
  api-client-react/, api-zod/ Generated from the spec — do not edit by hand
scripts/src/                  Repo scripts (translation check)
```

## Architecture decisions

- API keys are read only by the API server; the browser uses generated React Query hooks against `/api`.
- Gold, S&P 500, and oil are represented by the GLD, SPY, and USO Alpha Vantage quote proxies.
- English and Arabic: the UI text lives in `lib/i18n.tsx`; the API returns Arabic analysis for `?lang=ar`. Headlines stay in their original language.
- The news page also shows recent posts from official accounts on X (central banks, OPEC, statistics agencies) when `X_BEARER_TOKEN` is set; posts go through the same rules. X bills per post read, so the feed is cached for 15 minutes and only asks for newer posts.
- No invented data: if a provider fails, the page shows an error (or the last real value with its real time), never placeholder prices or stories.
- News impact is intentionally rules-based and labels scenarios as possible effects, never predictions.
- Alpha Vantage requests are queued and cached in memory to respect the free plan burst limit.

## Product

- Overview page with live market cards and a geopolitical risk read
- News desk with current headlines, affected assets, and simple impact badges
- Gold vs stocks comparison with supportive factors, negative factors, risk level, and educational framing

## User preferences

- Keep the app small and avoid database, authentication, payments, and AI additions unless explicitly requested.

## Gotchas

- Alpha Vantage free keys enforce roughly one request per second and a daily quota; preserve the server-side queue and cache when changing market data access.
- If either upstream service fails, show the error state rather than inventing market data.
