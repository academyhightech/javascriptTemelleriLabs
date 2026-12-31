export function satirOlustur(urun, adet) {
  return {
    ad: urun.ad,
    birimFiyat: urun.fiyat,
    adet: adet
  };
}

export function fisTutari(fis) {
  let toplam = 0;
  for (const satir of fis) {
    toplam = toplam + satir.birimFiyat * satir.adet;
  }
  return toplam;
}
