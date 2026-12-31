const liste = document.querySelector("#liste");
const urunler = ["Tost", "Ayran", "Su"];
for (const ad of urunler) {
  const satir = document.createElement("li");
  satir.textContent = ad;
  liste.append(satir);
}
const ilk = liste.querySelector("li");
ilk.classList.add("secili");
console.log(liste.children.length, ilk.classList.contains("secili"));
ilk.classList.remove("secili");
ilk.remove();
document.querySelector("#ozet").textContent =
  "Görünen satır sayısı " + liste.children.length;
console.log(urunler.length, liste.children.length);
