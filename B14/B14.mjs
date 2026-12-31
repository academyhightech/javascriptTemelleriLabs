import { satirOlustur, fisTutari } from "./hesap.mjs";
import { adetOku } from "./adet.mjs";

const form = document.querySelector("#siparis");
const tost = document.querySelector("#tost");
const ayran = document.querySelector("#ayran");
const ileti = document.querySelector("#ileti");

function alanOku(alan) {
  const sonuc = adetOku(alan.value);
  document.querySelector("#" + alan.id + "Hata").textContent = sonuc.hata;
  if (sonuc.hata !== "") {
    alan.setAttribute("aria-invalid", "true");
  } else {
    alan.removeAttribute("aria-invalid");
  }
  return sonuc;
}

function fisGoster(fis) {
  let metin = "";
  for (const satir of fis) {
    metin = metin + satir.ad + " · " + satir.adet + " × "
      + satir.birimFiyat + " TL\n";
  }
  let durum = "Fiş dolu · " + fis.length + " satır";
  if (fis.length === 0) {
    durum = "Fiş boş";
    metin = "Henüz ürün yok.";
  }
  const tutar = fisTutari(fis);
  document.querySelector("#durum").textContent = durum;
  document.querySelector("#satirlar").textContent = metin;
  document.querySelector("#toplam").textContent = tutar + " TL";
  ileti.textContent = "Fiş güncellendi. Toplam " + tutar + " TL.";
}

function guncelle() {
  const t = alanOku(tost);
  const a = alanOku(ayran);
  if (t.hata !== "" || a.hata !== "") {
    ileti.textContent = "Fiş değişmedi. İşaretli alanları düzeltin.";
    form.querySelector("[aria-invalid]").focus();
    return;
  }

  const fis = [];
  if (t.adet > 0) {
    fis.push(satirOlustur({ ad: "Tost", fiyat: 40 }, t.adet));
  }
  if (a.adet > 0) {
    fis.push(satirOlustur({ ad: "Ayran", fiyat: 15 }, a.adet));
  }
  fisGoster(fis);
}

function gonder(olay) {
  olay.preventDefault();
  guncelle();
}

form.addEventListener("submit", gonder);
form.querySelector("button").disabled = false;
guncelle();
