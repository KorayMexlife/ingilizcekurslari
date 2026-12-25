// Runs after `next build`. The pages are fully prerendered and use no React on the client
// (all interactivity lives in /assets/client.js), so the Next.js client runtime and the
// RSC payload are removed. This halves every HTML file and drops ~14,000 .txt payload files,
// which keeps the deploy well under the Workers static asset limits.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const OUT = path.join(process.cwd(), "out");
// asset URLs carry a content hash, so returning visitors never run an old cached script
const AV = crypto.createHash("sha1").update(["site.css", "client.js", "render.js"].map((x) => fs.readFileSync(path.join(OUT, "assets", x), "utf8")).join("")).digest("hex").slice(0, 10);
let html = 0, txt = 0, before = 0, after = 0;

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { walk(f); continue; }
    if (e.name.endsWith(".txt") && e.name !== "robots.txt") { fs.unlinkSync(f); txt++; continue; }
    if (!e.name.endsWith(".html")) continue;
    let s = fs.readFileSync(f, "utf8");
    before += s.length;
    s = s
      // inline RSC flight data
      .replace(/<script>\(self\.__next_f=self\.__next_f\|\|\[\]\)\.push\([\s\S]*?<\/script>/g, "")
      .replace(/<script>self\.__next_f\.push\([\s\S]*?<\/script>/g, "")
      // Next.js runtime chunks and their preloads
      .replace(/<script src="\/_next\/[^"]*"[^>]*><\/script>/g, "")
      .replace(/<link rel="preload" as="script"[^>]*href="\/_next\/[^"]*"[^>]*\/?>/g, "")
      .replace(/"\/assets\/(site\.css|client\.js|render\.js)"/g, `"/assets/$1?v=${AV}"`)
      // the hidden <next-route-announcer> host and template markers are harmless, leave them
      ;
    after += s.length;
    fs.writeFileSync(f, s);
    html++;
  }
}

walk(OUT);
// the payload chunks are no longer referenced
for (const d of ["_next/static/chunks"]) {
  const p = path.join(OUT, d);
  if (fs.existsSync(p)) for (const f of fs.readdirSync(p)) if (f.endsWith(".js")) fs.unlinkSync(path.join(p, f));
}
// /404/index.html duplicates 404.html, Workers serves 404.html for unknown paths
fs.rmSync(path.join(OUT, "404"), { recursive: true, force: true });
fs.rmSync(path.join(OUT, "_not-found"), { recursive: true, force: true });

const mb = (n) => (n / 1048576).toFixed(0) + " MB";
console.log(`finalize: ${html} HTML files ${mb(before)} -> ${mb(after)}, removed ${txt} RSC payload files`);
