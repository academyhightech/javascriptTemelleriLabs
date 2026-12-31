const tost = 40;
const fiyatMetni = "15";
const ayran = Number(fiyatMetni);
let tutar = tost + ayran;
console.log("Girdi", fiyatMetni, typeof fiyatMetni);
console.log("İlk tutar", tutar, "TL");
tutar += ayran;
console.log("Son tutar", tutar, "TL");
