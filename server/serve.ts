// Üretim sunucusu — bağımsız giriş noktası (Vite olmadan).
// API'yi /api altında, derlenmiş arayüzü dist/ klasöründen sunar; SPA fallback index.html'e düşer.
// Çalıştırma: npm run build && npm start  (systemd servisi deploy/YAYIN.md'de)

import { createServer, IncomingMessage, ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServerApp } from "./app";
import { isPrivatePage, pageSeo } from "./seo";
import { servePdfTrialAction } from "./pdfTrial";

const KOK = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIST = path.join(KOK, "dist");
const PORT = Number(process.env.PORT || 3000);

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

const konumosFiles = new Set(["/pdf-trial.html", "/report-k.pdf", "/report-m.pdf", "/ASSETS.md", "/index.html", "/konumos-navy.svg", "/konumos-white.png", "/privacy.html", "/robots.txt", "/sample.html", "/share.png", "/field-note-square.png", "/site.css", "/sitemap.xml", "/sources.html", "/type.css", "/workspace.html", "/workspace.js"]);
const konumosAliases = new Map([["/try", "/pdf-trial.html"], ["/try/", "/pdf-trial.html"], ["/try/report-k.pdf", "/report-k.pdf"], ["/try/report-m.pdf", "/report-m.pdf"], ["/", "/index.html"], ["/about.html", "/sample.html"], ["/privacy", "/privacy.html"]]);

const app = createServerApp();

async function govdeOku(req: IncomingMessage): Promise<Buffer> {
  const parcalar: Buffer[] = [];
  return new Promise((resolve) => {
    req.on("data", (c) => parcalar.push(c));
    req.on("end", () => resolve(Buffer.concat(parcalar)));
    req.on("error", () => resolve(Buffer.alloc(0)));
  });
}

async function apiServis(req: IncomingMessage, res: ServerResponse) {
  // Geliştirme sunucusuyla aynı davranış: /api öneki soyulur, uygulama /health, /giris, /trpc/... görür.
  const soyulmus = (req.url || "/").replace(/^\/api(?=\/|$|\?)/, "") || "/";
  const url = new URL(soyulmus, `http://${req.headers.host || "localhost"}`);
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (typeof v === "string") headers.set(k, v);
  }
  const govde = await govdeOku(req);
  const istek = new Request(url.toString(), {
    method: req.method,
    headers,
    body: govde.length > 0 ? new Uint8Array(govde) : undefined,
  });
  const yanit = await app.fetch(istek);
  res.statusCode = yanit.status;
  yanit.headers.forEach((v, k) => {
    if (k.toLowerCase() !== "set-cookie") res.setHeader(k, v);
  });
  const setCookies =
    typeof (yanit.headers as Headers & { getSetCookie?: () => string[] }).getSetCookie === "function"
      ? (yanit.headers as Headers & { getSetCookie: () => string[] }).getSetCookie()
      : [];
  if (setCookies.length > 0) res.setHeader("set-cookie", setCookies);
  res.end(Buffer.from(await yanit.arrayBuffer()));
}

async function statikServis(req: IncomingMessage, res: ServerResponse) {
  // Bozuk kodlanmış adresler (tarama botları vb.) süreci düşürmesin
  let yol: string;
  try {
    yol = decodeURIComponent(new URL(req.url || "/", "http://x").pathname);
  } catch {
    res.statusCode = 400;
    return res.end("Bad Request");
  }
  // dizin dışına çıkışı engelle

  // Other domains on this service continue to use their existing application.
  const hostname = (req.headers.host || "").split(":")[0].toLowerCase();
  if (hostname === "konumos.com" && (yol === "/tas" || yol.startsWith("/tas/"))) {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD" });
      return res.end();
    }
    if (yol === "/tas") {
      const query = new URL(req.url || "/", "http://x").search;
      res.writeHead(308, { Location: "/tas/" + query });
      return res.end();
    }
    const asset = yol.slice("/tas/".length) || "index.html";
    if (asset === "index.html" || asset === "style.css" || asset === "site.js" ||
        /^img\/[A-Za-z0-9_-]+\.(?:svg|webp|png|jpe?g)$/.test(asset)) {
      try {
        const body = await readFile(path.join(KOK, "vitrin-tas", asset));
        res.writeHead(200, { "Content-Type": MIME[path.extname(asset)], "Cache-Control": "no-cache" });
        return res.end(req.method === "HEAD" ? undefined : body);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      }
    }
    res.statusCode = 404;
    return res.end("Not found");
  }
  if (hostname === "konumos.com" || hostname === "www.konumos.com") {
    if (await servePdfTrialAction(req, res, yol, DIST)) return;
    const publicPage = konumosAliases.get(yol) ?? yol;
    if (konumosFiles.has(publicPage) || /^\/fonts\/[A-Za-z0-9._-]+$/.test(publicPage)) {
      yol = "/benchmark" + publicPage;
    }
  }
  const guvenli = path.normalize(yol).replace(/^(\.\.[/\\])+/, "");
  let dosya = path.join(DIST, guvenli);
  if (!dosya.startsWith(DIST)) {
    res.statusCode = 403;
    return res.end();
  }
  if (!existsSync(dosya) || statSync(dosya).isDirectory()) {
    // SPA fallback — bilinmeyen yollar index.html'e düşer
    dosya = path.join(DIST, "index.html");
  }
  try {
    let icerik = await readFile(dosya);
    if (dosya === path.join(DIST, "index.html")) {
      icerik = Buffer.from(pageSeo(icerik.toString("utf8"), yol));
      if (isPrivatePage(yol)) res.setHeader("X-Robots-Tag", "noindex, nofollow");
    }
    res.setHeader("Content-Type", MIME[path.extname(dosya).toLowerCase()] ?? "application/octet-stream");
    if (/\.(js|css|svg|png|jpg|webp|woff2?)$/.test(dosya) && dosya.includes("assets")) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    } else {
      res.setHeader("Cache-Control", "no-cache");
    }
    res.end(icerik);
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
}

// Beklenmeyen hata hiçbir zaman süreci düşürmesin
function guvenliSonlandir(res: ServerResponse) {
  try {
    if (!res.headersSent) res.statusCode = 500;
    res.end();
  } catch {
    /* bağlantı zaten kopmuş olabilir */
  }
}

createServer((req, res) => {
  try {
    if ((req.url || "").startsWith("/api")) {
      void apiServis(req, res).catch(() => guvenliSonlandir(res));
    } else {
      void statikServis(req, res).catch(() => guvenliSonlandir(res));
    }
  } catch {
    guvenliSonlandir(res);
  }
}).listen(PORT, () => {
  console.log(`konum üretim sunucusu: http://localhost:${PORT} (mod: ${process.env.KONUM_ENV ?? "gelistirme"})`);
});
