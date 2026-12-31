function fiyatGecerli(fiyat) {
  return Number.isSafeInteger(fiyat) && fiyat >= 1 && fiyat <= 9999;
}

export function menuGecerli(veri) {
  return veri !== null && typeof veri === "object"
    && fiyatGecerli(veri.tost) && fiyatGecerli(veri.ayran);
}

export async function menuOku() {
  let yanit;
  try {
    yanit = await fetch("./B15-menu.json");
  } catch {
    return { hata: "Yanıt alınamadı. Sunucuyu ve bağlantıyı kontrol edin." };
  }
  if (!yanit.ok) {
    return { hata: "HTTP " + yanit.status + " · Menü dosyasını ve sunucuyu kontrol edin." };
  }
  let veri;
  try {
    veri = await yanit.json();
  } catch (hata) {
    if (hata instanceof SyntaxError) {
      return { hata: "JSON yazımını kontrol edin." };
    }
    return { hata: "Yanıt gövdesi okunamadı. Bağlantıyı kontrol edin." };
  }
  if (!menuGecerli(veri)) {
    return { hata: "Geçersiz menü. tost ve ayran fiyatları 1–9999 arasında tam sayı olmalı." };
  }
  return { menu: veri };
}
