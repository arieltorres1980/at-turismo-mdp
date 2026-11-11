import test from "node:test";
import assert from "node:assert/strict";

import { EVENTOS, eventoParaEnlace, pushEvent } from "../src/lib/analytics.js";

test("clasifica los enlaces de WhatsApp y de telefono", () => {
  assert.equal(eventoParaEnlace("https://wa.me/5492235719924?text=Hola"), EVENTOS.whatsapp);
  assert.equal(eventoParaEnlace("https://api.whatsapp.com/send?phone=1"), EVENTOS.whatsapp);
  assert.equal(eventoParaEnlace("tel:+5492235719924"), EVENTOS.telefono);
  assert.equal(eventoParaEnlace("  TEL:+54911  "), EVENTOS.telefono);
});

test("los demas enlaces no generan evento", () => {
  assert.equal(eventoParaEnlace("/traslados-al-aeropuerto"), null);
  assert.equal(eventoParaEnlace("#cotizar"), null);
  assert.equal(eventoParaEnlace("https://www.instagram.com/traslados.mdp.ok/"), null);
  assert.equal(eventoParaEnlace(undefined), null);
  assert.equal(eventoParaEnlace(null), null);
});

test("pushEvent crea dataLayer y agrega el evento con sus parametros", () => {
  const win = {};
  assert.equal(pushEvent("quote_submit", { page_path: "/" }, win), true);
  assert.deepEqual(win.dataLayer, [{ event: "quote_submit", page_path: "/" }]);
  pushEvent("whatsapp_click", {}, win);
  assert.equal(win.dataLayer.length, 2);
});

test("pushEvent no hace nada sin ventana o sin nombre", () => {
  assert.equal(pushEvent("quote_submit", {}, null), false);
  assert.equal(pushEvent("", {}, {}), false);
});
