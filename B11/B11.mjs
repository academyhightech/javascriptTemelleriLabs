import { satirOlustur, fisTutari } from "./hesap.mjs";

const tost = { ad: "Tost", fiyat: 40 };
const ayran = { ad: "Ayran", fiyat: 15 };
const a = [satirOlustur(tost, 1), satirOlustur(ayran, 1)];
const b = [satirOlustur(tost, 1)];

console.log("Önce", fisTutari(a), fisTutari(b));
a[1].adet = a[1].adet + 1;
console.log("Sonra", fisTutari(a), fisTutari(b));
ayran.fiyat = 18;
console.log("Eski fiş", fisTutari(a));
const yeni = [satirOlustur(ayran, 1)];
console.log("Yeni fiş", fisTutari(yeni));
