function fisOzeti(urunler) {
  if (urunler.length === 0) {
    return "Fiş boş";
  }
  const ilk = urunler[0];
  const son = urunler[urunler.length - 1];
  return `${urunler.length} ürün · İlk ${ilk} · Son ${son}`;
}

function ilkiniCikar(urunler, ad) {
  const indis = urunler.indexOf(ad);
  if (indis === -1) {
    return false;
  }
  urunler.splice(indis, 1);
  return true;
}

const fis = [];
console.log(fisOzeti(fis));
fis.push("Tost", "Ayran", "Ayran");
console.log(fisOzeti(fis));
console.log(ilkiniCikar(fis, "Su"));
console.log(fis.join(" + "));
console.log(ilkiniCikar(fis, "Ayran"));
console.log(fis.join(" + "));
console.log(fis.pop());
console.log(fisOzeti(fis));
console.log(fis.pop());
console.log(fisOzeti(fis));
