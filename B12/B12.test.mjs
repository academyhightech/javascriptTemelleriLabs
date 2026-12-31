import { test } from "node:test";
import { strictEqual, throws } from "node:assert/strict";
import { kasada, odemeKarari } from "./denetim.mjs";

test("Bütçe sınırında karar değişir", function () {
  const ayran = { ad: "Ayran", fiyat: 18 };
  strictEqual(kasada(15, ayran), "Yetmiyor");
  strictEqual(kasada(18, ayran), "Yetiyor");
  strictEqual(kasada(19, ayran), "Yetiyor");
});

test("Ödeme kuralı önce bütçeyi, sonra tutarı denetler", function () {
  strictEqual(odemeKarari(-1, 0), "Geçersiz bütçe");
  strictEqual(odemeKarari(0, 0), "Geçersiz tutar");
  strictEqual(odemeKarari(0, 18), "Yetmiyor");
});

test("Eksik fiyat ödeme kararı üretmez", function () {
  throws(function () {
    kasada(15, { ad: "Ayran" });
  }, { name: "TypeError", message: "Fiyat sayı olmalıdır." });
});

test("Metin fiyat kabul edilmez", function () {
  throws(function () {
    kasada(15, { ad: "Ayran", fiyat: "18" });
  }, TypeError);
});

test("Sayı olan fiyat izin verilen aralıkta olmalıdır", function () {
  for (const fiyat of [0, -1, 1.5, NaN, Infinity, 2 ** 53]) {
    throws(function () {
      kasada(15, { ad: "Ayran", fiyat: fiyat });
    }, RangeError);
  }
});

test("Eksik fiyat varsa ödeme aşamasına geçilmez", function () {
  throws(function () {
    kasada(-1, { ad: "Ayran" });
  }, TypeError);
  strictEqual(kasada(-1, { ad: "Ayran", fiyat: 18 }), "Geçersiz bütçe");
});
