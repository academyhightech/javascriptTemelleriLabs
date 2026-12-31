import { adetOku } from "./adet.mjs";
import { satirOlustur, fisTutari } from "./hesap.mjs";
import { odemeKarari } from "./denetim.mjs";

export const sinir = 5;

function miktarOku(metin) {
  if (metin.trim().length > 2) {
    return { hata: "Bir veya iki rakamla 0–" + sinir + " arasında adet yazın." };
  }
  const sonuc = adetOku(metin);
  if (sonuc.hata !== "") return sonuc;
  if (sonuc.adet > sinir) {
    return { hata: "En fazla " + sinir + " adet seçin." };
  }
  return sonuc;
}

function butceOku(metin) {
  const deger = metin.trim();
  if (deger.length < 1 || deger.length > 6) {
    return { hata: "Bütçeyi 1–6 rakamla yazın." };
  }
  for (const karakter of deger) {
    if (karakter < "0" || karakter > "9") {
      return { hata: "Yalnızca 0 ile 9 arasındaki rakamları kullanın." };
    }
  }
  return { hata: "", butce: Number(deger) };
}

// Menü daha önce menuGecerli ile doğrulanmış olmalıdır.
export function siparisKur(menu, ilk, son, para) {
  const bir = miktarOku(ilk);
  const iki = miktarOku(son);
  const odeme = butceOku(para);
  if (bir.hata || iki.hata || odeme.hata) {
    return { hatalar: [bir.hata, iki.hata, odeme.hata] };
  }
  const fis = [];
  if (bir.adet > 0) fis.push(satirOlustur(menu.birinci, bir.adet));
  if (iki.adet > 0) fis.push(satirOlustur(menu.ikinci, iki.adet));
  const toplam = fisTutari(fis);
  let karar = "Önce ürün seçin";
  if (fis.length > 0) karar = odemeKarari(odeme.butce, toplam);
  return { fis, toplam, karar, butce: odeme.butce };
}
