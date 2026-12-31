import { menuOku } from "./B15-menu.mjs";
import { satirOlustur, fisTutari } from "./hesap.mjs";
import { adetOku } from "./adet.mjs";

let menu;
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
    fis.push(satirOlustur({ ad: "Tost", fiyat: menu.tost }, t.adet));
  }
  if (a.adet > 0) {
    fis.push(satirOlustur({ ad: "Ayran", fiyat: menu.ayran }, a.adet));
  }
  fisGoster(fis);
}

function gonder(olay) {
  olay.preventDefault();
  if (menu) guncelle();
}

form.addEventListener("submit", gonder);

const tekrar = document.querySelector("#tekrar");
async function yukle() {
  tekrar.hidden = true;
  ileti.textContent = "Menü yükleniyor…";
  const sonuc = await menuOku();
  if (sonuc.hata) {
    ileti.textContent = sonuc.hata;
    document.querySelector("#durum").textContent = "Menü bekleniyor";
    tekrar.hidden = false;
    tekrar.focus();
    return;
  }
  menu = sonuc.menu;
  document.querySelector('label[for="tost"] small').textContent = menu.tost + " TL / adet";
  document.querySelector('label[for="ayran"] small').textContent = menu.ayran + " TL / adet";
  tost.disabled = false;
  ayran.disabled = false;
  form.querySelector('button[type="submit"]').disabled = false;
  guncelle();
  tost.focus();
}

tekrar.addEventListener("click", yukle);
yukle();
