import { contact } from "@/lib/contact";
import { landingPath, landings } from "@/lib/landings";

/**
 * sitemap.xml (E4): la home y las landings de servicio. Sin `lastModified`:
 * con `cacheComponents` no se puede usar `new Date()` en el prerender, y una
 * fecha inventada es peor que omitirla.
 */
export default function sitemap() {
  return [
    { url: contact.siteUrl, changeFrequency: "monthly", priority: 1 },
    ...landings.map((landing) => ({
      url: `${contact.siteUrl}${landingPath(landing.slug)}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
