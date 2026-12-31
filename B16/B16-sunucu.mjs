// Ders klasörünün yalnızca aşağıdaki dosyalarını bu bilgisayarda sunar.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const yollar = new Set([
  "/B16-fis.html", "/B16.mjs", "/B16.css", "/B16-menu.json", "/B16-menu.mjs", "/hesap.mjs",
  "/adet.mjs", "/B16-siparis.mjs", "/denetim.mjs"
]);
const sunucu = createServer(async (istek, yanit) => {
  const adres = istek.url.split("?")[0];
  const yol = adres === "/" ? "/B16-fis.html" : adres;
  yanit.setHeader("Cache-Control", "no-store");
  yanit.setHeader("X-Content-Type-Options", "nosniff");
  if (yol === "/favicon.ico") {
    yanit.writeHead(204).end();
    return;
  }
  if (istek.headers.host !== "127.0.0.1:4182" || !yollar.has(yol)) {
    yanit.writeHead(404).end("404");
    return;
  }
  try {
    const icerik = await readFile(new URL("." + yol, import.meta.url));
    if (yol === "/B16-menu.json") {
      await new Promise(devam => setTimeout(devam, 1200));
    }
    const tur = yol.endsWith(".json") ? "application/json"
      : yol.endsWith(".mjs") ? "text/javascript"
      : yol.endsWith(".css") ? "text/css" : "text/html";
    yanit.setHeader("Content-Type", tur + "; charset=utf-8");
    yanit.end(icerik);
  } catch {
    yanit.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    yanit.end("Dosya okunamadı. Adını ve klasörünü kontrol edin.");
  }
});
sunucu.listen(4182, "127.0.0.1", () => {
  console.log("Fiş   http://127.0.0.1:4182/B16-fis.html");
  console.log("Durdurmak için Ctrl+C");
});
