// Ders klasörünün yalnızca aşağıdaki dosyalarını bu bilgisayarda sunar.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const yollar = new Set([
  "/B13-fis.html", "/B13.mjs", "/B13.css", "/hesap.mjs",
  "/B13-liste.html", "/B13-liste.mjs", "/dene.html", "/dene.mjs"
]);
const sunucu = createServer(async (istek, yanit) => {
  const yol = istek.url === "/" ? "/B13-fis.html" : istek.url;
  yanit.setHeader("Cache-Control", "no-store");
  yanit.setHeader("X-Content-Type-Options", "nosniff");
  if (yol === "/favicon.ico") {
    yanit.writeHead(204).end();
    return;
  }
  if (istek.headers.host !== "127.0.0.1:4179" || !yollar.has(yol)) {
    yanit.writeHead(404).end("404");
    return;
  }
  try {
    const icerik = await readFile(new URL("." + yol, import.meta.url));
    const tur = yol.endsWith(".mjs") ? "text/javascript"
      : yol.endsWith(".css") ? "text/css" : "text/html";
    yanit.setHeader("Content-Type", tur + "; charset=utf-8");
    yanit.end(icerik);
  } catch {
    yanit.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    yanit.end("Dosya okunamadı. Adını ve klasörünü kontrol edin.");
  }
});
sunucu.listen(4179, "127.0.0.1", () => {
  console.log("Fiş   http://127.0.0.1:4179/B13-fis.html");
  console.log("Deney http://127.0.0.1:4179/dene.html");
  console.log("Durdurmak için Ctrl+C");
});
