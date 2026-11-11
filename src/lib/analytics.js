/**
 * Eventos de conversion hacia Google Tag Manager (`dataLayer`).
 *
 * El sitio no carga GA4 directo: el contenedor GTM de `layout.js` recibe estos
 * eventos y ahi se configuran las etiquetas de GA4 (ver CLAUDE.md, seccion
 * "Eventos de conversion"). Nombres de evento:
 *
 *   whatsapp_click  clic en cualquier enlace `wa.me`
 *   phone_click     clic en un enlace `tel:`
 *   quote_submit    envio valido del formulario de cotizacion
 *
 * No viaja ningun dato personal: ni el mensaje de WhatsApp ni lo que se cargo
 * en el formulario. Solo el tipo de evento y la pagina donde ocurrio.
 *
 * Import relativo (sin `@/`) para poder testear con `node --test`.
 */

export const EVENTOS = {
  whatsapp: "whatsapp_click",
  telefono: "phone_click",
  cotizacion: "quote_submit",
};

/**
 * Clasifica el `href` de un enlace.
 * @param {string|null|undefined} href
 * @returns {string|null} nombre del evento, o `null` si no es un enlace a medir
 */
export function eventoParaEnlace(href) {
  if (typeof href !== "string") return null;
  const valor = href.trim().toLowerCase();
  if (valor.startsWith("https://wa.me/") || valor.startsWith("https://api.whatsapp.com/")) {
    return EVENTOS.whatsapp;
  }
  if (valor.startsWith("tel:")) return EVENTOS.telefono;
  return null;
}

/**
 * Agrega un evento al `dataLayer`. Sin ventana (SSR o test sin DOM) no hace nada.
 * @param {string} nombre
 * @param {object} [parametros]
 * @param {object} [win] por defecto `window`
 * @returns {boolean} `true` si se empujo el evento
 */
export function pushEvent(nombre, parametros = {}, win = typeof window !== "undefined" ? window : null) {
  if (!win || typeof nombre !== "string" || nombre.length === 0) return false;
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ event: nombre, ...parametros });
  return true;
}
