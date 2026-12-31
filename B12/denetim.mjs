import { satirOlustur, fisTutari } from "./hesap.mjs";

export function odemeKarari(butce, tutar) {
  if (!Number.isSafeInteger(butce) || butce < 0) {
    return "Geçersiz bütçe";
  }
  if (!Number.isSafeInteger(tutar) || tutar <= 0) {
    return "Geçersiz tutar";
  }
  if (butce >= tutar) {
    return "Yetiyor";
  }
  return "Yetmiyor";
}

function fiyatDogrula(fiyat) {
  if (typeof fiyat !== "number") {
    throw new TypeError("Fiyat sayı olmalıdır.");
  }
  if (!Number.isSafeInteger(fiyat) || fiyat <= 0) {
    throw new RangeError("Fiyat pozitif ve güvenli tam sayı olmalıdır.");
  }
}

export function tekUrunTutari(urun) {
  fiyatDogrula(urun.fiyat);
  return fisTutari([satirOlustur(urun, 1)]);
}

export function kasada(butce, urun) {
  const tutar = tekUrunTutari(urun);
  return odemeKarari(butce, tutar);
}
