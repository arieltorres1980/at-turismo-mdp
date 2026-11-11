/**
 * Metadata y viewport del sitio (E1). Todo deriva de `src/data/contact.json`.
 * `layout.js` solo re-exporta `metadata` y `viewport` (T5).
 *
 * Los archivos `icon.png`, `apple-icon.png` y `opengraph-image.jpg` de `src/app`
 * los enlaza Next automaticamente (file convention), por eso no se repiten aca.
 *
 * Import relativo (sin `@/`) para poder testear con `node --test`.
 */
import { contact } from "./contact.js";
import { landingPath } from "./landings.js";

/** Color de la barra del navegador: el negro del logo (`--color-brand-black`). */
export const THEME_COLOR = "#050608";

/** `es-AR` -> `es_AR` (formato de og:locale). */
const ogLocale = contact.locale.replace("-", "_");

/** Mismo texto que `src/app/opengraph-image.alt.txt`. */
const OG_IMAGE_ALT =
  "Logo de AT Turismo y Traslados: corona dorada, letras A.T azules y una ola azul y dorada sobre fondo negro";

const defaultTitle = `${contact.tagline} | ${contact.businessName}`;

export const metadata = {
  metadataBase: new URL(contact.siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${contact.businessName}`,
  },
  description: contact.description,
  applicationName: contact.businessName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: ogLocale,
    siteName: contact.businessName,
    title: defaultTitle,
    description: contact.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: contact.description,
  },
  robots: { index: true, follow: true },
  // Evita que iOS convierta cualquier numero en link; el telefono ya es un <a tel:> explicito.
  formatDetection: { telephone: false },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: THEME_COLOR,
};

/**
 * Metadata de una landing de servicio (E6). Titulo absoluto (sin el template
 * del sitio) para controlar el largo, canonical propio y Open Graph coherente.
 * `openGraph` de una page REEMPLAZA al del layout (no se mezcla), asi que la imagen
 * de la file convention (`src/app/opengraph-image.jpg`, 1200x630) se declara aca.
 *
 * @param {{slug: string, metaTitle: string, metaDescription: string}} landing
 */
export function buildLandingMetadata(landing, data = contact) {
  const title = `${landing.metaTitle} | ${data.shortName}`;
  const path = landingPath(landing.slug);
  const image = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: OG_IMAGE_ALT };
  return {
    title: { absolute: title },
    description: landing.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: ogLocale,
      siteName: data.businessName,
      title,
      description: landing.metaDescription,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: landing.metaDescription,
      images: [image.url],
    },
  };
}
