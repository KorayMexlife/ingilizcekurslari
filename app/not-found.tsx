import type { Metadata } from "next";
import { render } from "@/lib/site";
import RawPage from "@/app/raw-page";

export function generateMetadata(): Metadata {
  const o = render("/404/");
  return { title: { absolute: o.title }, robots: { index: false, follow: true } };
}

export default function NotFound() {
  const o = render("/404/");
  return <RawPage o={o} />;
}
