/**
 * Landings de servicio (E6). El contenido vive en `src/data/landings.json`;
 * cada landing tiene su carpeta en `src/app/<slug>/page.js` y el slug del JSON
 * tiene que coincidir con esa carpeta (lo verifica `tests/landings.test.mjs`).
 *
 * Import relativo (sin `@/`) para poder testear con `node --test`.
 */
import landingsData from "../data/landings.json" with { type: "json" };

export const landings = landingsData.landings;

/** Ruta publica de una landing: `/<slug>`. */
export function landingPath(slug) {
  return `/${slug}`;
}

/** @returns {object|undefined} */
export function findLanding(slug, list = landings) {
  return list.find((item) => item.slug === slug);
}

/** Igual que `findLanding`, pero rompe el build si el slug no existe. */
export function getLanding(slug, list = landings) {
  const landing = findLanding(slug, list);
  if (!landing) throw new Error(`landings.json: no existe la landing "${slug}".`);
  return landing;
}

/** Landings relacionadas, en el orden que declara el JSON. */
export function relatedLandings(landing, list = landings) {
  return (landing.related ?? []).map((slug) => findLanding(slug, list)).filter(Boolean);
}
