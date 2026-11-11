import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import contact from "../src/data/contact.json" with { type: "json" };
import content from "../src/data/content.json" with { type: "json" };
import { buildJsonLd, buildLandingJsonLd } from "../src/lib/jsonld.js";
import { findLanding, getLanding, landingPath, landings, relatedLandings } from "../src/lib/landings.js";
import { buildLandingMetadata, metadata } from "../src/lib/seo.js";

const ruta = (slug) => fileURLToPath(new URL(`../src/app/${slug}/page.js`, import.meta.url));

test("hay cuatro landings y cada una tiene su carpeta en src/app", () => {
  assert.deepEqual(landings.map((l) => l.slug).sort(), [
    "traslados-aeropuerto-mar-del-plata",
    "traslados-al-aeropuerto",
    "traslados-grupales-mar-del-plata",
    "traslados-para-eventos-mar-del-plata",
  ]);
  for (const l of landings) assert.ok(existsSync(ruta(l.slug)), `falta src/app/${l.slug}/page.js`);
});

test("slugs unicos, titulos y descripciones con el largo que pide Google", () => {
  assert.equal(new Set(landings.map((l) => l.slug)).size, landings.length);
  for (const l of landings) {
    const { title } = buildLandingMetadata(l);
    assert.ok(title.absolute.length <= 60, `${l.slug}: titulo de ${title.absolute.length}`);
    assert.ok(l.metaDescription.length >= 120 && l.metaDescription.length <= 160, `${l.slug}: ${l.metaDescription.length}`);
  }
  assert.equal(new Set(landings.map((l) => l.metaDescription)).size, landings.length);
});

test("canonical propio y Open Graph coherente en cada landing", () => {
  for (const l of landings) {
    const m = buildLandingMetadata(l);
    assert.equal(m.alternates.canonical, landingPath(l.slug));
    assert.equal(m.openGraph.url, landingPath(l.slug));
    assert.equal(m.openGraph.locale, "es_AR");
  }
});

test("el contenido es completo y los relacionados existen", () => {
  const iconos = new Set(["Bus", "CalendarCheck", "Car", "Clock", "CreditCard", "HeartHandshake", "Luggage", "MessageCircle", "MapPin", "Plane", "Route", "ShieldCheck", "Sparkles", "Users"]);
  for (const l of landings) {
    assert.ok(l.h1 && l.eyebrow && l.intro.length > 0 && l.sections.length > 0, l.slug);
    assert.ok(l.faq.length >= 3, `${l.slug}: pocas preguntas`);
    assert.ok(l.whatsappMessage.length > 0, l.slug);
    for (const h of l.highlights) assert.ok(iconos.has(h.icon), `${l.slug}: icono ${h.icon}`);
    assert.equal(relatedLandings(l).length, l.related.length, `${l.slug}: relacionada inexistente`);
    assert.ok(!l.related.includes(l.slug), `${l.slug}: se relaciona consigo misma`);
    for (const s of l.sections) if (s.link) assert.ok(findLanding(s.link.slug), `${l.slug}: link roto`);
  }
});

test("ninguna landing escribe telefonos ni links de WhatsApp a mano", () => {
  const texto = JSON.stringify(landings);
  assert.doesNotMatch(texto, /wa\.me|5492235719924|571-9924|traslados\.mdp/);
});

test("getLanding rompe con un slug inexistente", () => {
  assert.throws(() => getLanding("no-existe"), /no existe/);
});

test("JSON-LD de landing: WebPage, BreadcrumbList y Service enlazados, sin FAQPage ni precios", () => {
  for (const l of landings) {
    const g = buildLandingJsonLd(l, contact);
    const url = `${contact.siteUrl}/${l.slug}`;
    const tipos = g["@graph"].map((n) => n["@type"]);
    assert.deepEqual(tipos, ["WebPage", "BreadcrumbList", "Service"]);
    const service = g["@graph"][2];
    assert.equal(service.provider["@id"], `${contact.siteUrl}/#business`);
    assert.equal(service.url, url);
    assert.equal(g["@graph"][0].about["@id"], service["@id"]);
    assert.equal(g["@graph"][1].itemListElement[1].item, url);
    assert.doesNotMatch(JSON.stringify(g), /Review|AggregateRating|FAQPage|price|Price/);
  }
});

test("el negocio publica un catalogo de servicios sin precios", () => {
  const negocio = buildJsonLd(contact)["@graph"][0];
  const catalogo = negocio.hasOfferCatalog;
  assert.equal(catalogo["@type"], "OfferCatalog");
  assert.equal(catalogo.itemListElement.length, content.services.length);
  assert.doesNotMatch(JSON.stringify(catalogo), /price|Price/);
});

test("la home apunta a la keyword principal en title, description y h1", () => {
  assert.match(metadata.title.default, /^Traslados en Mar del Plata/);
  assert.match(metadata.description, /Traslados en Mar del Plata/);
  assert.match(content.hero.title, /^Traslados en Mar del Plata/);
  assert.ok(content.hero.title.includes(content.hero.titleHighlight));
});

test("cada landing declara la imagen OG y la de Twitter (el openGraph de la page reemplaza al del layout)", () => {
  for (const l of landings) {
    const m = buildLandingMetadata(l);
    assert.equal(m.openGraph.images[0].url, "/opengraph-image.jpg");
    assert.equal(m.openGraph.images[0].width, 1200);
    assert.equal(m.openGraph.images[0].height, 630);
    assert.ok(m.openGraph.images[0].alt.length > 0);
    assert.deepEqual(m.twitter.images, ["/opengraph-image.jpg"]);
  }
});
