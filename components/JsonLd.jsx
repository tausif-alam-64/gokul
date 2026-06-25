// Renders a JSON-LD <script> tag from a schema object.
// Usage: <JsonLd data={getLocalBusinessSchema()} />
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
