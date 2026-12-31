// Hazır görünüm. Bu dosyanın nasıl çalıştığı B13’te incelenecek.
document.querySelector("#tost").textContent = tost + " TL";
document.querySelector("#ayran").textContent = ayran + " TL";
document.querySelector("#toplam").textContent = toplam + " TL";
document.querySelector("#kod").textContent =
  "const tost = " + JSON.stringify(tost) + ";\n" +
  "const ayran = " + JSON.stringify(ayran) + ";\n" +
  'const toplam = tost + ayran;\nconsole.log("Toplam", toplam, "TL");';
