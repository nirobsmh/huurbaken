/**
 * Structured data (schema.org JSON-LD) that search engines read to understand the page.
 * `<` is escaped so text inside the data can never close the script tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
