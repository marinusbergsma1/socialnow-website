// Proef linkblok en teamkop (3 december 2026, Marinus):
//   linkblok: "Dit zijn allemaal links naar pagina's die ik niet meer wil." Alleen Client Cases, Services, Black Friday Deal, Team en Contact.
//   "Bij witte achtergronden wil ik verder graag blauwe details en bij zwart groen." Het linkblok is licht, dus blauw.
//   homepage-teamkop: "The people behind your growth."
// Eisen op de gebouwde site (dist/), 1440:
//   1. /team en /contact: het linkblok linkt alleen naar /projecten, /diensten, /black-friday, /team, /contact (niet naar de eigen pagina)
//   2. geen link naar /het-os in het blok; de kop noemt AI en cybersecurity
//   3. links en kop in het blok zijn blauw, niet groen
//   4. homepage: teamkop "The people behind your growth."
// Gebruik: npm run build && node scripts/proef-links-kop.mjs
import { existsSync, readFileSync, statSync } from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const DIST = process.env.DIST || "dist";
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), "SocialNow-klanten/klant-hajenius/node_modules/playwright-core/index.mjs");
const CHROME = process.env.CHROMIUM || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const pw = await import(PW);

const AKKOORD = readFileSync("components/legal.ts", "utf8").match(/LEGAL_VERSION = "([^"]+)"/)?.[1] ?? "";
const eisen = [];
const eis = (naam, ok, detail = "") => eisen.push([naam, Boolean(ok), detail]);
const fouten = [];

const typen = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".ico": "image/x-icon" };
const server = http.createServer((req, res) => {
  const pad = decodeURIComponent(req.url.split("?")[0]);
  let bestand = path.join(DIST, pad);
  if (existsSync(bestand) && statSync(bestand).isDirectory()) bestand = path.join(bestand, "index.html");
  const status = existsSync(bestand) ? 200 : 404;
  if (status === 404) bestand = path.join(DIST, "404.html");
  res.writeHead(status, { "content-type": typen[path.extname(bestand)] ?? "application/octet-stream" });
  res.end(readFileSync(bestand));
});
await new Promise((klaar) => server.listen(0, "127.0.0.1", klaar));
const basis = `http://127.0.0.1:${server.address().port}`;
const browser = await pw.chromium.launch({ headless: true, executablePath: existsSync(CHROME) ? CHROME : undefined });

async function open(breed, pad) {
  const ctx = await browser.newContext({ viewport: { width: breed, height: 900 }, locale: "en-GB" });
  await ctx.addInitScript((v) => { try { localStorage.setItem("sn-akkoord", v); } catch {} }, AKKOORD);
  await ctx.route((url) => !url.href.startsWith(basis), (r) => r.abort());
  const page = await ctx.newPage();
  page.on("pageerror", (e) => fouten.push(e.message.slice(0, 100)));
  await page.goto(`${basis}${pad}`, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  return page;
}
const GOED = ["/projecten", "/diensten", "/team", "/contact"]; // Black Friday is er sinds 12 december uit
const blauw = (rgb) => { const [r, g, b] = (rgb.match(/\d+/g) ?? [0, 0, 0]).map(Number); return b > g && b > r + 40; };
try {
  for (const pad of ["/het-os"]) { // 22 december 2026: op /team en /contact is het blok weg, het menu heeft dezelfde links
    const page = await open(1440, pad);
    await page.locator(".sn-connections").first().scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(1500);
    const m = await page.evaluate(() => {
      const blok = document.querySelector(".sn-connections");
      const links = [...(blok?.querySelectorAll(".sn-connections-list a") ?? [])];
      return { hrefs: links.map((a) => new URL(a.href).pathname), kleuren: links.map((a) => getComputedStyle(a).color), kop: blok?.querySelector("h2")?.textContent ?? "", kopKleur: blok ? getComputedStyle(blok.querySelector("h2")).color : "", punt: blok?.querySelector("h2 .sn-title-dot") ? getComputedStyle(blok.querySelector("h2 .sn-title-dot")).color : "" };
    });
    const verwacht = GOED.filter((r) => r !== pad);
    eis(`${pad}: alleen links naar de vijf pagina's`, m.hrefs.length === verwacht.length && m.hrefs.every((h, i) => h === verwacht[i]), m.hrefs.join(", "));
    eis(`${pad}: kop noemt AI en cybersecurity, geen /het-os`, /AI/.test(m.kop) && /cybersecurity/i.test(m.kop) && !m.hrefs.includes("/het-os"), m.kop);
    eis(`${pad}: blauwe details op licht vlak`, m.kleuren.length > 0 && m.kleuren.every(blauw) && blauw(m.kopKleur) && (!m.punt || blauw(m.punt)), [m.kopKleur, m.kleuren[0], "punt " + m.punt].join(" / "));
  }
  const home = await open(1440, "/");
  const kop = await home.evaluate(() => document.getElementById("st-team-kop")?.textContent ?? "");
  eis("homepage: teamkop The people behind your growth.", kop === "The people behind your growth.", kop);
  const nieuw = fouten.filter((f) => !/#419/.test(f));
  eis("geen nieuwe paginafouten", nieuw.length === 0, nieuw.join(" | "));
} finally {
  await browser.close();
  server.close();
}
let rood = 0;
for (const [naam, ok, detail] of eisen) { if (!ok) rood++; console.log(`${ok ? "groen" : "ROOD "} ${naam}${detail ? ": " + detail : ""}`); }
console.log(rood ? `${rood} rood` : "alles groen");
process.exit(rood ? 1 : 0);
