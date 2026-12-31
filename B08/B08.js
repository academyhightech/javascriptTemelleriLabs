function gecerli(fiyat) {
  return Number.isSafeInteger(fiyat) && fiyat > 0;
}

function fisTutari(fiyatlar) {
  if (!fiyatlar.every(gecerli)) {
    return undefined;
  }
  const toplam = fiyatlar.reduce((t, f) => t + f, 0);
  return Number.isSafeInteger(toplam) ? toplam : undefined;
}

function odeme(butce, tutar) {
  if (!Number.isSafeInteger(butce) || butce < 0) {
    return "Geçersiz bütçe";
  }
  if (!gecerli(tutar)) {
    return "Geçersiz tutar";
  }
  return butce >= tutar ? "Yetiyor" : "Yetmiyor";
}

function rapor(fiyatlar, butce) {
  const tutar = fisTutari(fiyatlar);
  console.log("Ödeme", odeme(butce, tutar));
  if (tutar === undefined) {
    return;
  }
  console.log("Tam fiş", tutar);
  const secilen = fiyatlar.filter(f => f < 20);
  console.log("Ürün sayısı", secilen.length);
  console.log(secilen.map(f => f + " TL").join(" / "));
  console.log("Seçili toplam", fisTutari(secilen));
}

rapor([40, 15, 20, 10, 15], 100);
rapor([40, "15", 15], 100);
console.log(fisTutari([]) === 0);
console.log(odeme(55, fisTutari([])));
console.log(fisTutari([Number.MAX_SAFE_INTEGER, 1]) === undefined);
