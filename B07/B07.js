function fisTutari(fiyatlar) {
  let toplam = 0;
  for (const fiyat of fiyatlar) {
    if (!Number.isSafeInteger(fiyat) || fiyat <= 0) {
      return undefined;
    }
    toplam += fiyat;
    if (!Number.isSafeInteger(toplam)) {
      return undefined;
    }
  }
  return toplam;
}

function odeme(butce, tutar) {
  if (!Number.isSafeInteger(butce) || butce < 0) {
    return "Geçersiz bütçe";
  }
  if (!Number.isSafeInteger(tutar) || tutar <= 0) {
    return "Geçersiz tutar";
  }
  return butce >= tutar ? "Yetiyor" : "Yetmiyor";
}

const fis = [];
console.log(fisTutari(fis), odeme(55, fisTutari(fis)));
fis.push(40, 15);
console.log(fisTutari(fis), odeme(55, fisTutari(fis)));
fis.push(15);
console.log(fisTutari(fis), odeme(55, fisTutari(fis)));
fis.pop();
console.log(fisTutari(fis) === 55);
console.log(fisTutari([Number.MAX_SAFE_INTEGER, 1]) === undefined);
const bozuk = fisTutari([40, "15", 15]);
console.log(odeme(55, bozuk));
console.log(odeme(-1, bozuk));
