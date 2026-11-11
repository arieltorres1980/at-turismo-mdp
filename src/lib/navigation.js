import content from "../data/content.json" with { type: "json" };

/**
 * Anclas de la navbar y del footer.
 *
 * Dos secciones son condicionales y sus links tampoco existen si la seccion no
 * esta:
 *   - testimonios (D4c del PLAN): si no hay reseñas reales con permiso,
 *     `content.testimonials` queda en `[]`;
 *   - eventos: si la fuente activa (la Google Sheet o, sin hoja configurada,
 *     `events.json`) no tiene ningun evento.
 *
 * `base` es el prefijo de las anclas: `""` en la home y `"/"` en el layout, para
 * que los links funcionen tambien desde las landings (`/#servicios`).
 *
 * `eventos` es obligatorio en la practica: lo pasa `app/layout.js` con el
 * resultado de `getEvents()`, la MISMA lista que recibe la seccion. Si no se
 * pasa nada el link no existe, que es el estado seguro (nunca un link a una
 * seccion que no se renderizo).
 *
 * El descarte de los eventos que ya pasaron corre despues, en el cliente (con
 * `cacheComponents: true` no se puede leer la fecha actual en el prerender),
 * asi que si TODOS los eventos cargados quedaron viejos el link sigue en el
 * menu aunque la seccion se oculte. Por eso la planilla pide borrar las filas
 * pasadas.
 */
export function navItems(data = content, eventos = [], base = "") {
  const items = [
    { href: `${base}#servicios`, label: "Servicios" },
    { href: `${base}#como-funciona`, label: "Cómo funciona" },
  ];

  if (Array.isArray(eventos) && eventos.length > 0) {
    items.push({ href: `${base}#eventos`, label: "Eventos" });
  }

  items.push({ href: `${base}#por-que`, label: "Por qué elegirnos" });

  if (Array.isArray(data.testimonials) && data.testimonials.length > 0) {
    items.push({ href: `${base}#opiniones`, label: "Opiniones" });
  }

  items.push(
    { href: `${base}#faq`, label: "Preguntas" },
    { href: `${base}#cotizar`, label: "Cotizar" },
  );
  return items;
}
