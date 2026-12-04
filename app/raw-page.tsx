import type { Rendered } from "@/lib/site";

/**
 * Prints the markup produced by lib/render.js exactly as the original static build did:
 * skip link + header, main#icerik, footer. The wrappers use display:contents so the CSS sees
 * the same element tree.
 */
export default function RawPage({ o }: { o: Rendered }) {
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: o.header }} />
      <main id="icerik" tabIndex={-1} dangerouslySetInnerHTML={{ __html: o.html }} />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: o.footer }} />
    </>
  );
}
