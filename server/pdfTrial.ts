import type { IncomingMessage, ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

export async function servePdfTrialAction(req: IncomingMessage, res: ServerResponse, pathname: string, dist: string) {
  const feedback = /^\/try\/feedback\/(current|earlier|unsure)$/.exec(pathname);
  if (feedback) {
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "POST" || !["https://konumos.com", "https://www.konumos.com"].includes(req.headers.origin || "")) {
      res.writeHead(403).end();
      return true;
    }
    console.info("pdf_trial_voluntary_response", feedback[1]);
    res.writeHead(204).end();
    return true;
  }
  const fixture = /^\/_render-check\/(\d{10})\/(live|R[0-3])\/(0|4)\.html$/.exec(pathname);
  if (!fixture) return false;
  const nowSeconds = Math.floor(Date.now() / 1000);
  const elapsed = nowSeconds - Number(fixture[1]);
  if (elapsed < 0 || elapsed > 780 || nowSeconds >= Date.parse("2026-12-13T00:00:00Z") / 1000 || !["GET","HEAD"].includes(req.method || "")) {
    res.writeHead(404, {"Cache-Control":"no-store"}).end();
    return true;
  }
  const revision = fixture[2] === "live" ? "R" + Math.min(3, Math.floor(elapsed / 80)) : fixture[2];
  const bytes = await readFile(path.join(dist, "benchmark", "render-controls", revision, fixture[3] + ".html"));
  const hash = createHash("sha256").update(bytes).digest("hex");
  res.writeHead(200, {"Content-Type":"text/html; charset=utf-8", "Cache-Control":"no-store, max-age=0", "CDN-Cache-Control":"no-store", "ETag":'"'+hash+'"', "X-Control-Revision":revision,"X-Robots-Tag":"noindex"});
  const actor=req.headers["user-agent"] === "Konumos-Origin-Probe" ? "reference" : "external";
  console.info("pdf_trial_origin", fixture[1], fixture[2], fixture[3], revision, actor, hash);
  res.end(req.method === "HEAD" ? undefined : bytes);
  return true;
}
