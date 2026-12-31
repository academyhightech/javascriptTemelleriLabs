function odemeKarari(butce, tutar) {
  if (!Number.isSafeInteger(butce) || butce < 0) {
    return "Geçersiz bütçe";
  }
  if (!Number.isSafeInteger(tutar) || tutar <= 0) {
    return "Geçersiz tutar";
  }
  if (butce < tutar) {
    return "Yetmiyor";
  }
  return "Yetiyor";
}

function denetle(butce, tutar, beklenen) {
  const gercek = odemeKarari(butce, tutar);
  if (gercek === beklenen) {
    console.log("Geçti", butce, tutar);
  } else {
    console.log("Hata", butce, tutar);
    console.log("Beklenen", beklenen);
    console.log("Gerçek", gercek);
  }
}

const toplam = 40 + 15;
denetle(54, toplam, "Yetmiyor");
denetle(55, toplam, "Yetiyor");
denetle(56, toplam, "Yetiyor");
denetle(0, 1, "Yetmiyor");
denetle(-1, 0, "Geçersiz bütçe");
denetle(55, 0, "Geçersiz tutar");
