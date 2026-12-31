import test from "node:test";
import assert from "node:assert/strict";
import { menuGecerli, menuOku } from "./B15-menu.mjs";

test("Her iki fiyatın sınırları ve türü denetlenir", () => {
  for (const fiyat of [1, 15, 9999]) {
    assert.equal(menuGecerli({ tost: fiyat, ayran: fiyat }), true);
  }
  for (const fiyat of [0, -1, 10000, 1.5, NaN, Infinity, "15", null, undefined, true]) {
    assert.equal(menuGecerli({ tost: fiyat, ayran: 15 }), false);
    assert.equal(menuGecerli({ tost: 40, ayran: fiyat }), false);
  }
  for (const veri of [null, [], {}, 15, "tost"]) assert.equal(menuGecerli(veri), false);
});

for (const [ad, getir, beklenen] of [
  ["Bağlantı", async () => { throw new TypeError(); }, /Yanıt alınamadı/],
  ["HTTP önceliği", async () => new Response("!", { status: 404 }), /HTTP 404/],
  ["Sunucu", async () => new Response("{}", { status: 500 }), /HTTP 500/],
  ["Yazım", async () => new Response("{"), /JSON/],
  ["İçerik", async () => new Response("null"), /Geçersiz menü/],
  ["Gövde", async () => ({ ok: true, async json() { throw new TypeError(); } }), /gövdesi/],
  ["Fiyat değişikliği", async () => Response.json({ tost: 40, ayran: 18 }), null]
]) {
  test(ad, async t => {
    t.mock.method(globalThis, "fetch", getir);
    const sonuc = await menuOku();
    if (beklenen) assert.match(sonuc.hata, beklenen);
    else assert.deepEqual(sonuc.menu, { tost: 40, ayran: 18 });
  });
}
