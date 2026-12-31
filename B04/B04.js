const butce = 55;
const tostFiyati = 40;
const ayranFiyati = 15;
const tutar = tostFiyati + ayranFiyati;

let karar;
if (!Number.isSafeInteger(butce) || butce < 0) {
  karar = "Geçersiz bütçe";
} else if (!Number.isSafeInteger(tutar) || tutar <= 0) {
  karar = "Geçersiz tutar";
} else if (butce < tutar) {
  karar = "Yetmiyor";
} else {
  karar = "Yetiyor";
}
console.log(karar);
