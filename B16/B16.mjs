import { menuOku } from "./B16-menu.mjs";
import { siparisKur, sinir } from "./B16-siparis.mjs";

const bilgi = document.querySelector("#bilgi");
const tekrar = document.querySelector("#tekrar");
let menu;

function guncelle(form, bildir) {
  const alanlar = form.querySelectorAll("input");
  const sonuc = siparisKur(menu, alanlar[0].value, alanlar[1].value, alanlar[2].value);
  const ileti = form.querySelector(".ileti");
  for (let i = 0; i < alanlar.length; i++) {
    const alan = alanlar[i];
    let hata = "";
    if (sonuc.hatalar) hata = sonuc.hatalar[i];
    form.querySelector("#" + alan.id + "h").textContent = hata;
    if (hata) alan.setAttribute("aria-invalid", "true");
    else alan.removeAttribute("aria-invalid");
  }
  if (sonuc.hatalar) {
    ileti.textContent = form.id + " fişi değişmedi. İşaretli alanları düzeltin.";
    form.querySelector("[aria-invalid]").focus();
    return;
  }

  let metin = "";
  for (const satir of sonuc.fis) {
    metin += satir.ad + " · " + satir.adet + " × " + satir.birimFiyat + " TL\n";
  }
  if (sonuc.fis.length === 0) metin = "Fiş boş";
  form.querySelector("pre").textContent = metin;
  form.querySelector("strong").textContent = sonuc.toplam + " TL";
  form.querySelector(".karar").textContent = "Bütçe " + sonuc.butce + " TL · " + sonuc.karar;
  if (bildir) ileti.textContent = form.id + " fişi güncellendi. " + sonuc.toplam + " TL. " + sonuc.karar + ".";
}

function gonder(olay) {
  olay.preventDefault();
  if (menu) guncelle(olay.currentTarget, true);
}

function etiket(urun) {
  return urun.ad + " · " + urun.fiyat + " TL";
}

async function yukle() {
  tekrar.hidden = true;
  bilgi.textContent = "Menü yükleniyor…";
  const sonuc = await menuOku();
  if (sonuc.hata) {
    bilgi.textContent = sonuc.hata;
    tekrar.hidden = false;
    tekrar.focus();
    return;
  }
  menu = sonuc.menu;
  bilgi.textContent = "";
  document.querySelector("#adetKural").textContent =
    "Her üründen 0–" + sinir + " adet seçin. 0 ürünü çıkarır.";
  document.querySelector("#kurallar").hidden = false;
  for (const form of document.querySelectorAll("form")) {
    const adlar = form.querySelectorAll("label");
    adlar[0].textContent = etiket(menu.birinci);
    adlar[1].textContent = etiket(menu.ikinci);
    for (const alan of form.querySelectorAll("input")) alan.disabled = false;
    form.querySelector("button").disabled = false;
    form.addEventListener("submit", gonder);
    guncelle(form, false);
  }
  document.querySelector("#A0").focus();
}

tekrar.addEventListener("click", yukle);
yukle();
