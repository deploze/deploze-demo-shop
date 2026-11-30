# Deploze Demo Shop

This is a demo app for [Deploze](https://deploze.com). It is a tiny Next.js shop
with no real products, payments or database. It exists so you can see what a
Deploze verdict looks like on a real deploy that breaks something, and on the
deploy that fixes it.

## The three commits

The history of `main` is the demo:

1. **Initial demo shop**: the working shop, with the Deploze SDK installed.
2. **Refactor checkout pricing**: moves the price calculation into a shared
   helper. It breaks checkout: `POST /api/checkout` returns 500 and the
   `/checkout` page fails to render.
3. **Fix checkout pricing**: the fix.

Each commit is deployed to Vercel production on its own, with real traffic
before and after, and Deploze reports a verdict for each deploy.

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
