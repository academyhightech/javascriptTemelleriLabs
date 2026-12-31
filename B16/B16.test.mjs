import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { menuGecerli } from "./B16-menu.mjs";
import { siparisKur } from "./B16-siparis.mjs";

const menu = {
  birinci: { ad: "Tost", fiyat: 40 },
  ikinci: { ad: "Ayran", fiyat: 15 }
};

test("Paketin menüsü geçerli", function () {
  const yol = new URL("./B16-menu.json", import.meta.url);
  assert.equal(menuGecerli(JSON.parse(readFileSync(yol, "utf8"))), true);
});

test("Eksik ürün, aynı ad ve metin fiyat reddedilir", function () {
  for (const ikinci of [null, {}, { ad: " Tost ", fiyat: 1 },
    { ad: " ", fiyat: 1 }, { ad: "Su", fiyat: "10" }]) {
    assert.equal(menuGecerli({ birinci: menu.birinci, ikinci }), false);
  }
});

test("A değişir, B ve eski A korunur", function () {
  const eski = siparisKur(menu, "1", "1", "55");
  const b = siparisKur(menu, "1", "0", "40");
  const a = siparisKur(menu, "1", "2", "55");
  assert.equal(eski.toplam, 55);
  assert.equal(a.toplam, 70);
  assert.equal(a.karar, "Yetmiyor");
  assert.equal(b.toplam, 40);
  assert.equal(b.karar, "Yetiyor");
  assert.notEqual(a.fis, b.fis);
  assert.notEqual(a.fis[0], b.fis[0]);
  assert.equal(menu.birinci.adet, undefined);
});

test("B değişirken A satırı korunur", function () {
  const a = siparisKur(menu, "1", "1", "55");
  const b = siparisKur(menu, "2", "0", "80");
  b.fis[0].adet = 3;
  assert.equal(a.fis[0].adet, 1);
  assert.equal(menu.birinci.fiyat, 40);
});

test("Ürün başına beş kabul edilir, altı reddedilir", function () {
  assert.equal(siparisKur(menu, "5", "5", "275").toplam, 275);
  assert.ok(siparisKur(menu, "6", "1", "500").hatalar[0]);
  assert.ok(siparisKur(menu, "1", "6", "500").hatalar[1]);
});

test("Üç rakamlı girişte güncel sınır gösterilir", function () {
  for (const metin of ["001", "100"]) {
    assert.ok(siparisKur(menu, metin, "0", "55").hatalar[0].includes("0–5"));
  }
});

test("Boş fiş ve sıfır bütçe", function () {
  const bos = siparisKur(menu, "0", "0", "0");
  assert.equal(bos.fis.length, 0);
  assert.equal(bos.toplam, 0);
  assert.equal(bos.karar, "Önce ürün seçin");
  assert.equal(siparisKur(menu, "0", "1", "0").karar, "Yetmiyor");
});

test("Bütçe eşiği", function () {
  assert.equal(siparisKur(menu, "1", "1", "54").karar, "Yetmiyor");
  assert.equal(siparisKur(menu, "1", "1", "55").karar, "Yetiyor");
  assert.equal(siparisKur(menu, "1", "1", "56").karar, "Yetiyor");
});

test("Geçersiz alanlar birlikte bildirilir, kısmi fiş oluşmaz", function () {
  const sonuc = siparisKur(menu, " ", "6", "1e2");
  for (const hata of sonuc.hatalar) assert.ok(hata);
  assert.equal(sonuc.fis, undefined);
});

test("Bütçe yazımı ve dış boşluklar", function () {
  for (const metin of ["", " ", "-1", "1.5", "1 0", "1000000"]) {
    assert.ok(siparisKur(menu, "1", "0", metin).hatalar[2]);
  }
  assert.equal(siparisKur(menu, " 01 ", "0", " 999999 ").butce, 999999);
});

test("Başka menüde hesap ve eski fiyat", function () {
  const yeni = { birinci: { ad: "Çorba", fiyat: 32 }, ikinci: { ad: "Su", fiyat: 8 } };
  const sonuc = siparisKur(yeni, "1", "2", "48");
  yeni.ikinci.fiyat = 9;
  assert.equal(sonuc.fis[1].birimFiyat, 8);
  assert.equal(sonuc.toplam, 48);
  assert.equal(siparisKur(yeni, "1", "2", "48").toplam, 50);
});
