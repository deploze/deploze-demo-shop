# Deploze Demo Shop

This is a demo app for [Deploze](https://deploze.com). It is a tiny Next.js shop
with no real products, payments or database. It exists so you can see what a
Deploze verdict looks like on a real deploy that breaks something, and on the
deploy that fixes it.

## The three commits

The first three commits on `main` are the demo:

1. **Initial demo shop**: the working shop, with the Deploze SDK installed.
2. **Refactor checkout pricing**: moves the price calculation into a shared
   helper. It breaks checkout: `POST /api/checkout` returns 500 and the
   `/checkout` page fails to render.
   **[Deploze's report on this deploy: Critical](https://app.deploze.com/demo/c988e312-865e-439d-8c33-eef0da200d34)**
3. **Fix checkout pricing**: the fix.
   **[Deploze's report on this deploy: checkout fixed](https://app.deploze.com/demo/0c28488f-d6af-4ba1-b877-c8e9ab85730e)**

Each commit was deployed to Vercel production on its own, with steady traffic
before and after, and Deploze reported a verdict on each deploy. The reports
are public, and each links to the other.

## What's in it

- `/`, `/products` (from `data/products.json`) and `/checkout` (a form page)
- `GET /api/products`: the product list
- `POST /api/checkout`: validates `{ name, email, items: [{ productId, quantity }] }`
  and returns `{ ok: true, orderId, totalCents }`. Nothing is charged or stored.
- The Deploze SDK, [`@deploze/next`](https://www.npmjs.com/package/@deploze/next),
  registered in `instrumentation.ts`. It records request count, status and
  latency per route.
- `.github/workflows/traffic.yml`: sends a few requests to every page and API
  route every 5 minutes (including a valid checkout), so each route has a
  baseline to compare a deploy against. It reads the site URL from the
  repository variable `DEMO_SHOP_URL` and does nothing if that is unset.

## Run it

```bash
npm install
npm run dev
```

To send data to Deploze, set `DEPLOZE_INGEST_KEY` (see `.env.example`). Without
it the SDK does nothing. The SDK also skips `next dev` unless
`DEPLOZE_ENABLE_DEV=1` is set.
