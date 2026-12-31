export function adetOku(ham) {
  const metin = ham.trim();
  if (metin === "") {
    return { hata: "Adet girin. Ürünü çıkarmak için 0 yazın." };
  }
  for (const karakter of metin) {
    if (karakter < "0" || karakter > "9") {
      return { hata: "Yalnızca 0 ile 9 arasındaki rakamları kullanın." };
    }
  }
  if (metin.length > 2) {
    return { hata: "En fazla iki rakam yazın (0–99)." };
  }
  return { hata: "", adet: Number(metin) };
}
