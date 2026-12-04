// Serves the static site from ./out. Only /robots.txt runs through this code (see run_worker_first
// in wrangler.jsonc): on the *.workers.dev preview host Googlebot is disallowed, on the real
// domain the generated robots.txt is served unchanged.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/robots.txt" && url.hostname.endsWith(".workers.dev")) {
      const base = await (await env.ASSETS.fetch(request)).text();
      return new Response("User-agent: Googlebot\nDisallow: /\n\n" + base, {
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-cache" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
