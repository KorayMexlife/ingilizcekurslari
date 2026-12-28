// Generates public/ before `next build`: CSS, client scripts, icons, search and map data,
// manifest, service worker, sitemap.xml and robots.txt. Port of the asset half of the old build/build.js.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const OUT = path.join(ROOT, "public");
const ORIGIN = "https://ingilizcekurslari.courses";
const p = (...a) => path.join(ROOT, ...a);
const o = (...a) => path.join(OUT, ...a);
const mk = (d) => fs.mkdirSync(d, { recursive: true });

const R = require(p("lib/render.js"));
const DATA = JSON.parse(fs.readFileSync(p("data/kurslar.json"), "utf8"));
const MEDIA = JSON.parse(fs.readFileSync(p("data/media.json"), "utf8"));
for (const it of DATA.items) {
  if (MEDIA.logos[it.s]) it.lg = MEDIA.logos[it.s];
  if (MEDIA.photos[it.s]) it.gp = MEDIA.photos[it.s];
}
const site = R.Site(JSON.parse(JSON.stringify(DATA)), "static");
const routes = site.routes();

fs.rmSync(OUT, { recursive: true, force: true });
mk(o("assets/icons"));
mk(o("assets/cities"));
mk(o("data"));

const css = fs.readFileSync(p("site/site.css"), "utf8");
const renderJs = fs.readFileSync(p("lib/render.js"), "utf8");
const clientJs = fs.readFileSync(p("site/client.js"), "utf8");
fs.writeFileSync(o("assets/site.css"), css);
fs.writeFileSync(o("assets/render.js"), renderJs);
fs.writeFileSync(o("assets/client.js"), clientJs);
fs.copyFileSync(p("data/tr-iller.json"), o("assets/tr-iller.json"));
fs.copyFileSync(p("site/logo.png"), o("assets/logo.png"));
for (const f of fs.readdirSync(p("site/cities"))) fs.copyFileSync(p("site/cities", f), o("assets/cities", f));

// course logos and venue photos, packed as base64 in site/media/pack-N.json
mk(o("assets/logos"));
mk(o("assets/kurs"));
for (const f of fs.readdirSync(p("site/media")).filter((x) => x.endsWith(".json")))
  for (const [name, b64] of Object.entries(JSON.parse(fs.readFileSync(p("site/media", f), "utf8")))) fs.writeFileSync(o("assets", name), Buffer.from(b64, "base64"));

// search index and map points used by client.js
const slim = {
  total: DATA.total,
  tags: DATA.tags,
  items: DATA.items.map((it) => {
    const n = it.rv.length, sc = n ? it.rv.reduce((a, r) => a + r.r, 0) / n : 0;
    const { rv, a, k, ph, gp, ...rest } = it;
    return { ...rest, nr: n, sc };
  }),
};
fs.writeFileSync(o("data/search.json"), JSON.stringify(slim));
fs.writeFileSync(o("data/map.json"), JSON.stringify(site.mapPoints()));

// icons
for (const f of fs.readdirSync(p("site/icons")))
  if (/\.(png|svg|ico)$/.test(f) && !/^(maskable|apple|small)\.svg$/.test(f)) fs.copyFileSync(p("site/icons", f), o("assets/icons", f));
fs.copyFileSync(p("site/icons/favicon.ico"), o("favicon.ico"));
fs.copyFileSync(p("site/icons/apple-touch-icon.png"), o("apple-touch-icon.png"));

// web app manifest
const hasShots = fs.existsSync(p("site/icons/screen-wide.png"));
const icon192 = [{ src: "/assets/icons/icon-192.png", sizes: "192x192" }];
const manifest = {
  id: "/", name: "İngilizce Kursları | Türkiye İngilizce kurs rehberi", short_name: "İngilizce Kursları",
  description: "Türkiye'deki " + DATA.items.length.toLocaleString("tr-TR") + " İngilizce kursunu il, ilçe, program ve çalışma saatine göre karşılaştırın.",
  lang: "tr", dir: "ltr", start_url: "/", scope: "/", display: "standalone", display_override: ["standalone", "minimal-ui"], orientation: "any",
  theme_color: "#0B1426", background_color: "#F7F6F2", categories: ["education", "reference", "travel"], prefer_related_applications: false,
  icons: [
    { src: "/assets/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/assets/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "/assets/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
    { src: "/assets/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    { src: "/assets/icons/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
  ],
  shortcuts: [
    { name: "Kurs ara", short_name: "Ara", description: "İl, ilçe veya programla İngilizce kursu arayın", url: "/ara/", icons: icon192 },
    { name: "Tüm iller", short_name: "İller", description: "81 ilde İngilizce kursları", url: "/ingilizce-kursu/", icons: icon192 },
    { name: "IELTS kursları", short_name: "IELTS", description: "IELTS hazırlık veren İngilizce kursları", url: "/program/ielts/", icons: icon192 },
    { name: "Programlar", short_name: "Programlar", description: "Sınav, yaş grubu ve ders biçimine göre programlar", url: "/program/", icons: icon192 },
  ],
  screenshots: hasShots
    ? [
        { src: "/assets/icons/screen-wide.png", sizes: "1280x720", type: "image/png", form_factor: "wide", label: "Türkiye haritasında il il İngilizce kursları" },
        { src: "/assets/icons/screen-narrow.png", sizes: "390x844", type: "image/png", form_factor: "narrow", label: "İl sayfasında kursları saat ve programa göre filtreleme" },
      ]
    : undefined,
};
fs.writeFileSync(o("manifest.webmanifest"), JSON.stringify(manifest, null, 1));

// service worker
const VERSION = crypto.createHash("sha1").update(css + clientJs + renderJs + JSON.stringify(manifest)).digest("hex").slice(0, 10);
const PRE = ["/", "/cevrimdisi/", "/hakkimizda/", "/ingilizce-kursu/", "/program/", "/assets/site.css", "/assets/client.js", "/assets/icons/favicon.svg", "/assets/icons/icon-192.png", "/manifest.webmanifest"];
fs.writeFileSync(o("sw.js"), fs.readFileSync(p("site/sw.js"), "utf8").replace("__VERSION__", VERSION).replace("__PRECACHE__", JSON.stringify(PRE)));

// sitemap and robots
const today = new Date().toISOString().slice(0, 10);
const sm = routes.filter((r) => r !== "/ara/");
fs.writeFileSync(
  o("sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sm.map((r) => `<url><loc>${ORIGIN}${encodeURI(r)}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
    "\n</urlset>\n"
);
fs.writeFileSync(o("robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

// Cloudflare static asset headers (cache static files, keep HTML fresh, no-cache for the service worker)
fs.writeFileSync(
  o("_headers"),
  [
    "/assets/*", "  Cache-Control: public, max-age=604800",
    "/_next/static/*", "  Cache-Control: public, max-age=31536000, immutable",
    "/sw.js", "  Cache-Control: no-cache",
    "/*", "  X-Content-Type-Options: nosniff", "  Referrer-Policy: strict-origin-when-cross-origin",
  ].join("\n") + "\n"
);

console.log(`public/ ready, ${routes.length} routes in the sitemap source, ${sm.length} URLs in sitemap.xml`);
