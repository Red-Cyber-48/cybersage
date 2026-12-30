import type { StructuredData as Item } from "@/lib/structured-data";

/** Invisible: describes the page for search engines. See lib/structured-data.ts. */
export function StructuredData({ items }: { items: Item[] }) {
  // "<" is written in another way, so no text can close the script tag.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": items }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
