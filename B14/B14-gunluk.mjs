import { adetOku } from "./adet.mjs";

const anahtar = "kantin.b14.okuma.v1";
const form = document.querySelector("#gunluk");
const kutu = document.querySelector("#sayfa");
const ileti = document.querySelector("#ileti");
const son = document.querySelector("#son");

function goster(kayit) {
  const an = new Date(kayit.zaman);
  son.textContent = an.toLocaleString("tr-TR") + " · " + kayit.sayfa + " sayfa";
}

function yukle() {
  const metin = localStorage.getItem(anahtar);
  if (metin === null) {
    return;
  }
  const kayit = JSON.parse(metin);
  if (kayit === null || typeof kayit !== "object" ||
      !Number.isSafeInteger(kayit.sayfa) ||
      kayit.sayfa < 0 || kayit.sayfa > 99 ||
      typeof kayit.zaman !== "string" ||
      new Date(kayit.zaman).toISOString() !== kayit.zaman) {
    throw new Error("Geçersiz kayıt");
  }
  goster(kayit);
}

function kaydet(olay) {
  olay.preventDefault();
  const veri = adetOku(kutu.value);
  if (veri.hata !== "") {
    kutu.setAttribute("aria-invalid", "true");
    ileti.textContent = "Sayfa sayısı için bir veya iki rakam girin.";
    kutu.focus();
    return;
  }
  kutu.removeAttribute("aria-invalid");
  const kayit = { sayfa: veri.adet, zaman: new Date().toISOString() };
  try {
    localStorage.setItem(anahtar, JSON.stringify(kayit));
  } catch {
    ileti.textContent = "Kaydedilemedi. Tarayıcının depolama iznini kontrol edin.";
    return;
  }
  goster(kayit);
  ileti.textContent = "Son kayıt güncellendi.";
}

try {
  yukle();
} catch {
  son.textContent = "Son kayıt gösterilemiyor.";
  ileti.textContent = "Kayıt okunamadı. Geçerli bir kayıtla yenileyebilirsiniz.";
}
form.addEventListener("submit", kaydet);
form.querySelector("button").disabled = false;

function temizle() {
  try {
    localStorage.removeItem(anahtar);
  } catch {
    ileti.textContent = "Kayıt silinemedi.";
    return;
  }
  kutu.value = "";
  kutu.removeAttribute("aria-invalid");
  son.textContent = "Kayıt yok.";
  ileti.textContent = "Günlük kaydı temizlendi.";
  kutu.focus();
}
const sil = document.querySelector("#sil");
sil.addEventListener("click", temizle);
sil.disabled = false;
