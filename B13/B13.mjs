import { satirOlustur, fisTutari } from "./hesap.mjs";

const tost = { ad: "Tost", fiyat: 40 };
const ayran = { ad: "Ayran", fiyat: 15 };
const fis = [satirOlustur(tost, 1), satirOlustur(ayran, 1)];

function alanBul(secici) {
  const alan = document.querySelector(secici);
  if (alan === null) {
    throw new Error("Alan bulunamadı: " + secici);
  }
  return alan;
}

const durum = alanBul("#durum");
const satirlar = alanBul("#satirlar");
const toplam = alanBul("#toplam");
const tutar = fisTutari(fis);
let metin = "";
for (const satir of fis) {
  metin = metin + satir.ad + " · " + satir.adet + " × "
    + satir.birimFiyat + " TL\n";
}

if (fis.length === 0) {
  durum.textContent = "Fiş boş";
  satirlar.textContent = "Henüz ürün yok.";
} else {
  durum.textContent = "Fiş dolu · " + fis.length + " satır";
  satirlar.textContent = metin;
}

toplam.textContent = tutar + " TL";
console.log(tutar, toplam.textContent);
