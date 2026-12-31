import { test } from "node:test";
import { strictEqual } from "node:assert/strict";
import { satirOlustur, fisTutari } from "./hesap.mjs";

test("Boş fiş sıfır TL tutar", function () {
  strictEqual(fisTutari([]), 0);
});

test("Satır ürün adını, birim fiyatı ve adedi taşır", function () {
  const satir = satirOlustur({ ad: "Ayran", fiyat: 15 }, 2);
  strictEqual(satir.ad, "Ayran");
  strictEqual(satir.birimFiyat, 15);
  strictEqual(satir.adet, 2);
});

test("A'ya ikinci ayran eklenince B değişmez", function () {
  const tost = { ad: "Tost", fiyat: 40 };
  const ayran = { ad: "Ayran", fiyat: 15 };
  const a = [satirOlustur(tost, 1), satirOlustur(ayran, 1)];
  const b = [satirOlustur(tost, 1)];
  strictEqual(fisTutari(a), 55);
  strictEqual(fisTutari(b), 40);
  a[1].adet = 2;
  strictEqual(fisTutari(a), 70);
  strictEqual(fisTutari(b), 40);
});

test("Eski fiş ilk fiyatı, yeni satır güncel fiyatı kullanır", function () {
  const ayran = { ad: "Ayran", fiyat: 15 };
  const eski = [
    satirOlustur({ ad: "Tost", fiyat: 40 }, 1),
    satirOlustur(ayran, 2)
  ];
  strictEqual(fisTutari(eski), 70);
  ayran.fiyat = 18;
  strictEqual(eski[1].birimFiyat, 15);
  strictEqual(fisTutari(eski), 70);
  strictEqual(fisTutari([satirOlustur(ayran, 1)]), 18);
});

test("Ortak ürünün adedi her fişte bağımsızdır", function () {
  const tost = { ad: "Tost", fiyat: 40 };
  const a = [satirOlustur(tost, 1)];
  const b = [satirOlustur(tost, 1)];
  a[0].adet = 2;
  strictEqual(a[0].adet, 2);
  strictEqual(b[0].adet, 1);
  strictEqual(fisTutari(a), 80);
  strictEqual(fisTutari(b), 40);
});
