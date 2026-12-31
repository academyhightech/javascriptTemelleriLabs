import { kasada } from "./denetim.mjs";

const ayran = { ad: "Ayran", fiyat: 18 };
console.log("15 TL", kasada(15, ayran));
console.log("18 TL", kasada(18, ayran));

try {
  const eksik = { ad: "Ayran" };
  console.log(kasada(15, eksik));
} catch (hata) {
  console.log(hata.name, hata.message);
}
console.log("Deneme tamamlandı");
