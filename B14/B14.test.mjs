import { test } from "node:test";
import { strictEqual } from "node:assert/strict";
import { adetOku } from "./adet.mjs";

test("0–99 arasındaki tüm adetler okunur", function () {
  for (let i = 0; i <= 99; i++) {
    strictEqual(adetOku(String(i)).adet, i);
  }
});

test("Dış boşluklar temizlenir, baştaki sıfıra izin verilir", function () {
  strictEqual(adetOku(" 02 ").adet, 2);
  strictEqual(adetOku("00").adet, 0);
  strictEqual(adetOku(" 0 ").hata, "");
});

test("Boş giriş siparişi silmez, adet üretmez", function () {
  for (const ham of ["", "   ", "\t"]) {
    strictEqual(adetOku(ham).adet, undefined);
    strictEqual(adetOku(ham).hata, "Adet girin. Ürünü çıkarmak için 0 yazın.");
  }
});

test("Yazım kuralına uymayan metinler reddedilir", function () {
  for (const ham of ["iki", "-1", "+2", "1.5", "2,0", "1e1", "0x10", "1 2", "2a"]) {
    strictEqual(adetOku(ham).hata, "Yalnızca 0 ile 9 arasındaki rakamları kullanın.");
    strictEqual(adetOku(ham).adet, undefined);
  }
});

test("Üç ve daha çok rakam kabul edilmez", function () {
  for (const ham of ["100", "001", "9999"]) {
    strictEqual(adetOku(ham).hata, "En fazla iki rakam yazın (0–99).");
  }
});
