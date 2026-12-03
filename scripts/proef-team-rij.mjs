// Proef teamrij en knoppen in de homepage-hero (3 december 2026, Marinus):
//   "Mag rond zonder functies en op de plek waar nu die logo staan bij de landingspagina", "NIET OP EEN WITTE ACHTERgrond",
//   "Misschien met daaronder nog client reviews en 5 sterren met Google logo." en "Deze ook op mobiel naast elkaar".
// Eisen op de gebouwde site (dist/), desktop 1440 en mobiel 375:
//   1. onder de knoppen zes kleine ronde teamfoto's (rond, max 48 px), zonder functietekst
//   2. de partnerlogo's staan daar niet meer
//   3. Google-logo, vijf sterren en de reviewtekst, met link naar de Google-reviews
//   4. op een donkere achtergrond (niet wit)
//   5. mobiel: Black Friday Deal en Neem contact op naast elkaar, tekst niet afgekapt, geen horizontale scroll
// Gebruik: npm run build && node scripts/proef-team-rij.mjs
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
  const rij = hero?.querySelector(".sn-teamrij");
  const fotos = [...(rij?.querySelectorAll(".sn-teamrij-fotos img") ?? [])].map((i) => {
    const a = i.closest("a"); const r = a.getBoundingClientRect();
    return { b: Math.round(r.width), h: Math.round(r.height), rond: getComputedStyle(a).borderRadius };
  });
  const tekstInFotos = (rij?.querySelector(".sn-teamrij-fotos")?.textContent ?? "").trim();
  const g = rij?.querySelector("a.sn-teamrij-google");
  let el = rij, achter = "";
  while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") { achter = c; break; } el = el.parentElement; }
  if (!achter) achter = getComputedStyle(document.body).backgroundColor;
  const knoppen = [...document.querySelectorAll(".sn-alg-acties .sn-pill")].map((k) => { const r = k.getBoundingClientRect(); const s = k.querySelector("span"); return { top: Math.round(r.top), rechts: r.right, af: s ? s.scrollWidth > s.clientWidth + 1 : false }; });
  return {
    fotos, tekstInFotos, logos: hero?.querySelectorAll(".sn-alg-keur").length ?? -1,
    google: g ? { href: g.href, svg: !!g.querySelector("svg"), sterren: g.querySelector(".sn-teamrij-sterren")?.textContent, tekst: g.textContent } : null,
    achter, knoppen, overloop: document.documentElement.scrollWidth > innerWidth,
  };
});
const donker = (rgb) => { const [r, g, b] = (rgb.match(/\d+/g) ?? [255, 255, 255]).map(Number); return (r + g + b) / 3 < 60; };

try {
  for (const breed of [1440, 375]) {
    const m = await meet(await open(breed));
    const z = `${breed}: `;
    eis(z + "zes ronde teamfoto's van max 48 px", m.fotos.length === 6 && m.fotos.every((f) => f.b <= 48 && f.b === f.h && f.rond === "50%"), JSON.stringify(m.fotos.slice(0, 2)) + ` (${m.fotos.length})`);
    eis(z + "geen functietekst bij de foto's", m.fotos.length === 6 && m.tekstInFotos === "", JSON.stringify(m.tekstInFotos.slice(0, 40)));
    eis(z + "partnerlogo's niet meer onder de knoppen", m.logos === 0, `${m.logos} logobalk(en)`);
    eis(z + "Google-logo, vijf sterren en reviewtekst met link", !!m.google && m.google.svg && m.google.sterren === "★★★★★" && /maps\.google\.com/.test(m.google.href) && /reviews on Google/.test(m.google.tekst), JSON.stringify(m.google));
    eis(z + "op een donkere achtergrond", m.fotos.length === 6 && donker(m.achter), m.achter);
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
