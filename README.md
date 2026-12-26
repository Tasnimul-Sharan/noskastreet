# Noska Street (noskastreet.com)

Standalone Next.js 16 Pages Router storefront for **Noska Street**, separated from `noska.fashion`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

`npm run build` runs `next build --webpack` with single-worker container settings (`webpackBuildWorker: false`, `workerThreads: false`, `cpus: 1`) so builds succeed reliably inside Hostinger's managed Node.js build container.

## Coming Soon Lock Toggle

All pages are currently hidden behind the **Coming Soon..... / See you in 2027** screen controlled by:

- `src/lib/siteLock.js` (`export const SITE_COMING_SOON = true;`)

Change `SITE_COMING_SOON` to `false` to immediately restore the full Noska Street storefront, shop, cart, checkout, and admin panel.

## Hostinger Deployment Settings

- **Framework Preset:** Next.js
- **Node.js Version:** `22.x`
- **Root Directory:** `./`
- **Required Environment Variables:**
  - `DATABASE_URL`
  - `REVALIDATION_SECRET`
  - `CLOUDINARY_CLOUD_NAME`
  - `CLOUDINARY_API_KEY`
  - `CLOUDINARY_API_SECRET`
# noskastreet
