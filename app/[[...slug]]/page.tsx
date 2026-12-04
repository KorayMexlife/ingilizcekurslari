import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allRoutes, render, slugToRoute, ldJson, ORIGIN } from "@/lib/site";
import RawPage from "@/app/raw-page";

// Only the routes listed below exist, everything else is the 404 page
export const dynamicParams = false;

const EXTRA = ["/cevrimdisi/"]; // offline fallback for the service worker, noindex and not in the sitemap

export function generateStaticParams() {
  return [...allRoutes(), ...EXTRA].map((r) => ({
    slug: r === "/" ? [] : r.split("/").filter(Boolean),
  }));
}

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = slugToRoute((await params).slug);
  const o = render(route);
  const noindex = !!o.noindex || EXTRA.includes(route);
  return {
    title: { absolute: o.title },
    description: o.desc,
    alternates: { canonical: ORIGIN + route },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: o.title,
      description: o.desc,
      url: ORIGIN + route,
      locale: "tr_TR",
      type: "website",
      images: [{ url: ORIGIN + "/assets/icons/og.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Page({ params }: Props) {
  const route = slugToRoute((await params).slug);
  if (![...allRoutes(), ...EXTRA].includes(route)) notFound();
  const o = render(route);
  return (
    <>
      {(o.ld || []).map((g, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(g) }} />
      ))}
      <RawPage o={o} />
      {route === "/ara/" && <script src="/assets/render.js" />}
      {(route === "/" || route.startsWith("/kurs/")) && (
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"
          integrity="sha512-BwHfrr4c9kmRkLw6iXFdzcdWV/PGkVgiIyIWLLlTSXzWQzxuSg4DiQUCpauz/EWjgk5TYQqX/kvn9pG1NpYfqg=="
          crossOrigin="anonymous"
          defer
        />
      )}
      <script src="/assets/client.js" defer />
    </>
  );
}
