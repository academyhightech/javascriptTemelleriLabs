function urunGecerli(urun) {
  return urun !== null && typeof urun === "object"
    && typeof urun.ad === "string" && urun.ad.trim() !== ""
    && Number.isSafeInteger(urun.fiyat)
    && urun.fiyat >= 1 && urun.fiyat <= 9999;
}

export function menuGecerli(veri) {
  return veri !== null && typeof veri === "object"
    && urunGecerli(veri.birinci) && urunGecerli(veri.ikinci)
    && veri.birinci.ad.trim() !== veri.ikinci.ad.trim();
}

export async function menuOku() {
  let yanit;
  try {
    yanit = await fetch("./B16-menu.json");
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
    return { hata: "Geçersiz menü. İki farklı ürün adı ve 1–9999 arasında tam sayı fiyatlar girin." };
  }
  return { menu: {
    birinci: { ad: veri.birinci.ad.trim(), fiyat: veri.birinci.fiyat },
    ikinci: { ad: veri.ikinci.ad.trim(), fiyat: veri.ikinci.fiyat }
  } };
}
