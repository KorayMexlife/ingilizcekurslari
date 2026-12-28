import fs from "node:fs";
import path from "node:path";
// Shared renderer (also served to the browser as /assets/render.js for the search page)
// eslint-disable-next-line @typescript-eslint/no-require-imports
const R = require("./render.js");

export const ORIGIN = "https://ingilizcekurslari.courses";

export type Rendered = {
  title: string;
  desc: string;
  html: string;
  header: string;
  footer: string;
  ld?: object[];
  noindex?: boolean;
};

let site: any = null;

export function getSite() {
  if (!site) {
    const data = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data/kurslar.json"), "utf8"));
    const media = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data/media.json"), "utf8"));
    for (const it of data.items) {
      if (media.logos[it.s]) it.lg = media.logos[it.s];
      if (media.photos[it.s]) it.gp = media.photos[it.s];
    }
    site = R.Site(data, "static");
  }
  return site;
}

/** All indexable routes produced by the generator, e.g. "/", "/ingilizce-kursu/istanbul/" */
export function allRoutes(): string[] {
  return getSite().routes();
}

export function render(route: string): Rendered {
  return getSite().render(route);
}

export function slugToRoute(slug?: string[]): string {
  return !slug || slug.length === 0 ? "/" : "/" + slug.join("/") + "/";
}

export function ldJson(o: object): string {
  return JSON.stringify(o).replace(/</g, "\\u003c");
}
