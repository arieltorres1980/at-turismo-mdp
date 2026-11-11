import { buildJsonLd, serializeJsonLd } from "@/lib/jsonld";

/**
 * Emite un bloque JSON-LD. Server Component: va en el HTML inicial.
 * Sin `data` emite el grafo del negocio y el sitio (layout); las landings
 * pasan su propio grafo (`buildLandingJsonLd`).
 */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data ?? buildJsonLd()) }}
    />
  );
}
