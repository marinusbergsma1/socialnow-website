#!/usr/bin/env node
// Meting (3 dec 2026): hoe snel staat de afspraakpagina er, en hoe snel zijn de eerste tijden klikbaar.
// Meet in Chrome met mobiele emulatie (4x tragere CPU, 4G-achtig netwerk): FCP, LCP, totale blokkeertijd
// (lange taken boven 50 ms), tijd tot de kalender zichtbaar is, tijd tot de eerste klikbare tijd, aantal
// verzoeken en bytes. Boekt nooit.
//
// Gebruik:
//   PLAYWRIGHT_CORE=/pad/naar/playwright-core/index.mjs node scripts/meet-afspraak-snelheid.mjs [basis] [pad] [rondes]
//   basis: https://socialnow.nl (live) of --lokaal[=map] (serveert map, standaard public/, met /api/afspraak
//          doorgezet naar de live API zodat de beschikbaarheid echt is; VERTRAGING=ms voor een koude API).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";

let basis = process.argv[2] || "https://socialnow.nl";
const pad = process.argv[3] || "/afspraak";
const rondes = Number(process.argv[4] || 5);
let server;
if (basis.startsWith("--lokaal")) {
  const map = basis.split("=")[1] || "public";
  const typen = { ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".js": "text/javascript", ".css": "text/css" };
  server = createServer(async (req, res) => {
    const p = req.url.split("?")[0];
    if (p === "/api/afspraak") {
      // VERTRAGING=2000 bootst een koude API na (live gemeten: 2,1 s als de tussenopslag verlopen is).
      await new Promise(k => setTimeout(k, Number(process.env.VERTRAGING || 0)));
      const r = await fetch("https://socialnow.nl/api/afspraak").catch(() => null);
      if (!r) return res.writeHead(502).end();
      return res.writeHead(r.status, { "Content-Type": "application/json" }).end(Buffer.from(await r.arrayBuffer()));
    }
    const bestand = { "/afspraak": "/afspraak/index.html", "/book": existsSync(join(map, "book/index.html")) ? "/book/index.html" : "/afspraak/index.html" }[p] || p;
    try {
      const inhoud = await readFile(join(map, normalize(bestand).replace(/^(\.\.[/\\])+/, "")));
      res.writeHead(200, { "Content-Type": typen[extname(bestand)] || "application/octet-stream" }).end(inhoud);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(klaar => server.listen(0, "127.0.0.1", klaar));
  basis = `http://127.0.0.1:${server.address().port}`;
}

const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });

async function meet() {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: "en-GB", timezoneId: "Europe/Amsterdam" });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8 * 4, uploadThroughput: 750 * 1024 / 8 * 4 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  let bytes = 0, verzoeken = 0;
  cdp.on("Network.loadingFinished", e => { bytes += e.encodedDataLength; verzoeken++; });
  page.on("request", r => { if (r.method() === "POST" && /"operation":"book"/.test(r.postData() || "")) throw new Error("boeking"); });
  await page.addInitScript(() => {
    window.__m = { lcp: 0, blok: 0 };
    new PerformanceObserver(l => { for (const e of l.getEntries()) window.__m.lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver(l => { for (const e of l.getEntries()) window.__m.blok += Math.max(0, e.duration - 50); }).observe({ type: "longtask", buffered: true });
    const kijk = () => {
      const nu = performance.now();
      if (!window.__m.kalender && document.querySelector("#calendar button")?.offsetParent) window.__m.kalender = nu;
      if (!window.__m.tijden && document.querySelector("#options .option")?.offsetParent) window.__m.tijden = nu;
      if (!window.__m.tijden) requestAnimationFrame(kijk);
    };
    requestAnimationFrame(kijk);
  });
  await page.goto(basis + pad, { waitUntil: "load" });
  await page.waitForFunction(() => window.__m.tijden, null, { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const m = await page.evaluate(() => ({ ...window.__m, fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime || 0 }));
  await context.close();
  return { fcp: m.fcp, lcp: m.lcp, blok: m.blok, kalender: m.kalender || NaN, tijden: m.tijden || NaN, verzoeken, kb: bytes / 1024 };
}

const uitslagen = [];
try { for (let i = 0; i < rondes; i++) uitslagen.push(await meet()); }
finally { await browser.close(); server?.close(); }
const mediaan = k => { const r = uitslagen.map(u => u[k]).sort((a, b) => a - b); return r[Math.floor(r.length / 2)]; };
console.log(`${basis}${pad}, ${rondes} rondes, mobiel (4x CPU, 4G-achtig), mediaan:`);
for (const [k, naam, eenheid] of [["fcp", "First Contentful Paint", "ms"], ["lcp", "Largest Contentful Paint", "ms"], ["blok", "Totale blokkeertijd", "ms"], ["kalender", "Kalender zichtbaar", "ms"], ["tijden", "Eerste klikbare tijd", "ms"], ["verzoeken", "Verzoeken", ""], ["kb", "Overgedragen", "kB"]])
  console.log(`  ${naam.padEnd(26)} ${Math.round(mediaan(k))} ${eenheid}`);
