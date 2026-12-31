class Satir {
  constructor(urun) {
    this.ad = urun.ad;
    this.birimFiyat = urun.fiyat;
    this.adet = 1;
  }

  adetDegistir(yeni) {
    if (!Number.isSafeInteger(yeni) || yeni < 1) {
      return false;
    }
    this.adet = yeni;
    return true;
  }

  tutar() {
    return this.birimFiyat * this.adet;
  }
}

function fisTutari(fis) {
  return fis.reduce((toplam, satir) => toplam + satir.tutar(), 0);
}

const tost = { ad: "Tost", fiyat: 40 };
const ayran = { ad: "Ayran", fiyat: 15 };
const a = [new Satir(tost), new Satir(ayran)];
const b = [new Satir(tost)];
console.log(fisTutari(a), fisTutari(b));
console.log(a[1].adetDegistir(2));
console.log(fisTutari(a), fisTutari(b));
console.log(a[1].adetDegistir(0), fisTutari(a));
ayran.fiyat = 18;
console.log(fisTutari(a), new Satir(ayran).tutar());
