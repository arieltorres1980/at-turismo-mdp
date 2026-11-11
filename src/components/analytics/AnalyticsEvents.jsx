"use client";

import { useEffect } from "react";

import { eventoParaEnlace, pushEvent } from "@/lib/analytics";

/**
 * Un solo listener delegado en `document`: mide los clics a WhatsApp y al
 * telefono de toda la pagina sin tocar cada componente. No renderiza nada.
 * Se monta una vez en `layout.js`.
 */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event) => {
      const enlace = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const nombre = enlace ? eventoParaEnlace(enlace.getAttribute("href")) : null;
      if (nombre) pushEvent(nombre, { page_path: window.location.pathname });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
