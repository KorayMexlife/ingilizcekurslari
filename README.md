# ingilizcekurslari.com

Next.js 16 project for ingilizcekurslari.com, the Turkish English course directory with 3,110 courses across 81 provinces and 486 districts. The build prerenders 3,692 HTML pages and Cloudflare Workers serves them as static assets. No server code or database is needed.

## Deploy on Cloudflare Workers by upload

The site has 3,733 output files. Cloudflare drag and drop stops at 1,000 files, so the upload goes through GitHub and Cloudflare builds it.

1. On GitHub create an empty repository named `ingilizcekurslari`, open **Add file > Upload files** and drop every file and folder of this project (48 files, under the 100 file limit).
2. In Cloudflare open **Workers & Pages > Create > Import a repository**, connect GitHub and select the repository.
3. Keep these settings and press **Deploy**
   - Build command `npm run build`
   - Deploy command `npx wrangler deploy`
   - Root directory `/`
4. After the first deploy open **Workers > ingilizcekurslari > Settings > Domains & Routes > Add > Custom domain** and add `ingilizcekurslari.com` and `www.ingilizcekurslari.com`. The domain must be on the same Cloudflare account.

Every later push to `main` redeploys the site automatically.

## Deploy from a terminal

```bash
npm install
npx wrangler login
npm run deploy
```

## Local preview

```bash
npm install
npm run preview      # builds and serves through the Workers runtime on http://localhost:8787
```

## How the build works

| Path | What it does |
|---|---|
| `lib/render.js` | Shared renderer with all page templates, JSON-LD, short course names and FAQ generation |
| `lib/site.ts` | Loads `data/kurslar.json` and exposes routes and rendered pages to Next.js |
| `app/[[...slug]]/page.tsx` | One catch-all route, `generateStaticParams` returns every generator route, `generateMetadata` writes title, description, canonical, robots and Open Graph |
| `app/not-found.tsx` | 404 page served by Workers for unknown URLs |
| `scripts/prepare-public.mjs` | Runs before `next build` and writes `public/` with CSS, client scripts, icons, search and map data, manifest, service worker, `sitemap.xml`, `robots.txt` and `_headers` |
| `scripts/finalize-out.mjs` | Runs after `next build` and removes the Next.js client runtime and RSC payload, which the pages do not use, so each page is plain HTML of the same size as the original static build |
| `site/` | `client.js` interactions (map, live open status, filters, PWA), `site.css`, `sw.js`, icons and city photos |
| `data/kurslar.json` | Cleaned course data (Google Maps export, Oct 2026) |
| `wrangler.jsonc` | Workers config, serves `out/` with `404-page` handling and automatic trailing slash |

## URL structure

| Page type | Example |
|---|---|
| Home | `/` |
| All provinces | `/ingilizce-kursu/` |
| Province | `/ingilizce-kursu/istanbul/` |
| District | `/ingilizce-kursu/istanbul/bakirkoy/` |
| Course | `/kurs/istanbul/samandira-ingiliz-kultur-samandira-dil-kursu-sancaktepe/` |
| Program | `/program/ielts/` |
| Search | `/ara/?q=ielts` (noindex) |
| About | `/hakkimizda/` |
| Offline page | `/cevrimdisi/` (noindex, not in the sitemap) |

## Pre-launch checklist

- `CONTACT` in `lib/render.js` is a placeholder address (`iletisim@ingilizcekurslari.com`)
- Esri satellite and street tiles need an ArcGIS account or another provider (MapTiler) for commercial use, see the `ESRI` constants in `lib/render.js` and `site/client.js`
- Validate the live JSON-LD in Google Rich Results Test
- Submit `https://ingilizcekurslari.com/sitemap.xml` in Search Console
