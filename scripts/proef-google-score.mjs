// Proef Google-score in de homepage-hero (3 december 2026, Marinus): eerst kleine teamfoto's met daaronder "client reviews en
// 5 sterren met Google logo", daarna "Alleen deze graag.", "Plus de link brengt je naar de reviews op de pagina", "Verder houden hoe
// die was" en "NIET OP EEN WITTE ACHTERgrond". En voor de knoppen: "Deze ook op mobiel naast elkaar".
// Eisen op de gebouwde site (dist/), desktop 1440 en mobiel 375:
//   1. onder de knoppen een regel met Google-logo, 5.0, vijf sterren en "12 client reviews on Google"
//   2. de link gaat naar de reviews op dezelfde pagina (#ervaring), en dat blok bestaat op de homepage
//   3. geen teamfoto's in de hero; de partnerlogo's staan er nog (rest zoals het was)
//   4. op een donkere achtergrond (niet wit)
//   5. mobiel: Black Friday Deal en Neem contact op naast elkaar, tekst niet afgekapt, geen horizontale scroll
// Gebruik: npm run build && node scripts/proef-google-score.mjs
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

async function open(breed) {
  const ctx = await browser.newContext({ viewport: { width: breed, height: 900 }, locale: "en-GB" });
  await ctx.addInitScript((v) => { try { localStorage.setItem("sn-akkoord", v); } catch {} }, AKKOORD);
  await ctx.route((url) => !url.href.startsWith(basis), (r) => r.abort());
  const page = await ctx.newPage();
  page.on("pageerror", (e) => fouten.push(e.message.slice(0, 100)));
  await page.goto(`${basis}/`, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  return page;
}
const meet = (page) => page.evaluate(() => {
  const hero = document.querySelector(".sn-alg-acties")?.parentElement;
  const g = hero?.querySelector(".sn-teamrij-google");
  let el = g, achter = "";
  while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") { achter = c; break; } el = el.parentElement; }
  if (!achter) achter = getComputedStyle(document.body).backgroundColor;
  const knoppen = [...document.querySelectorAll(".sn-alg-acties .sn-pill")].map((k) => { const r = k.getBoundingClientRect(); const s = k.querySelector("span"); return { top: Math.round(r.top), rechts: r.right, af: s ? s.scrollWidth > s.clientWidth + 1 : false }; });
  return {
    google: g ? { href: g.getAttribute("href"), svg: !!g.querySelector("svg"), sterren: g.querySelector(".sn-teamrij-sterren")?.textContent, tekst: g.textContent } : null,
    doel: !!document.getElementById("ervaring"),
    fotos: hero?.querySelectorAll("img[src*='/images/klein/']").length ?? -1,
    logos: hero?.querySelectorAll(".sn-alg-keur img").length ?? -1,
    achter, knoppen, overloop: document.documentElement.scrollWidth > innerWidth,
  };
});
const donker = (rgb) => { const [r, g, b] = (rgb.match(/\d+/g) ?? [255, 255, 255]).map(Number); return (r + g + b) / 3 < 60; };

try {
  for (const breed of [1440, 375]) {
    const m = await meet(await open(breed));
    const z = `${breed}: `;
    eis(z + "Google-logo, 5.0, vijf sterren en reviewtekst", !!m.google && m.google.svg && m.google.sterren === "★★★★★" && /5\.0/.test(m.google.tekst) && /12 client reviews on Google/.test(m.google.tekst), JSON.stringify(m.google));
    eis(z + "link naar de reviews op de pagina", m.google?.href === "#ervaring" && m.doel, `${m.google?.href}, blok ${m.doel ? "aanwezig" : "ontbreekt"}`);
    eis(z + "geen teamfoto's, partnerlogo's nog wel", m.fotos === 0 && m.logos > 0, `${m.fotos} foto's, ${m.logos} logo's`);
    eis(z + "op een donkere achtergrond", !!m.google && donker(m.achter), m.achter);
    eis(z + "geen horizontale scroll", !m.overloop);
    if (breed === 375) eis("375: twee knoppen naast elkaar, tekst niet afgekapt", m.knoppen.length === 2 && m.knoppen[0].top === m.knoppen[1].top && m.knoppen.every((k) => !k.af && k.rechts <= 375), JSON.stringify(m.knoppen));
  }
  // React-fout #419 (Suspense) staat al op main, los van deze wijziging (zie PR #302).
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
