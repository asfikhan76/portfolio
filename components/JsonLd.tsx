// A JSON-LD data block (DESIGN.md section 9): application/ld+json, never
// executed. JSON.stringify escapes quotes and backslashes, and every "<"
// becomes <, so no string can close the <script> element early
// (CLAUDE.md, Security). Callers build `data` only from lib/content.ts,
// with absolute URLs from SITE_URL.
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
