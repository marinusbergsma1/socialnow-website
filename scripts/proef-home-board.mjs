// Proef Board op de homepage en opgeschoond organogram op /team (3 december 2026, Marinus):
//   "Hier moet verder komen board met de tiles zoals hier en dan de rest als slider eronder kleiner." (homepage, team-slider)
//   Indexworld-logo in ERP & CRM: weg. Losse blok Strategy & guidance met alleen Hossam: "Deze ook graag weg zo appart." "Verwerk gewoon bij de rest."
// Eisen op de gebouwde site (dist/), desktop 1440 en mobiel 375:
//   1. homepage: zes Board-tegels in de volgorde Marinus, Gijsbert, Douwe, Tristan, Steef, Albert, met naam en rol, vierkant
//   2. homepage: daaronder de rest in een rij die kleiner is dan de tegels, zonder de Board-leden
//   3. homepage: op zwart; geen horizontale scroll
//   4. /team: geen Indexworld-logo in het organogram, geen blok Strategy & guidance, Hossam Hassan staat er nog in
// Gebruik: npm run build && node scripts/proef-home-board.mjs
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
const BOARD = ["Marinus Bergsma", "Gijsbert Westeneng", "Douwe Kramer", "Tristan Slobben", "Steef Komen", "Albert Deltour"];
const donker = (rgb) => { const [r, g, b] = (rgb.match(/\d+/g) ?? [255, 255, 255]).map(Number); return (r + g + b) / 3 < 60; };

try {
  for (const breed of [1440, 375]) {
    const z = `${breed}: `;
    const home = await open(breed, "/");
    const m = await home.evaluate(() => {
      const sec = document.querySelector(".st-team");
      const tegels = [...(sec?.querySelectorAll(".st-board li") ?? [])].map((li) => { const f = li.querySelector("img").getBoundingClientRect(); return { naam: li.querySelector("strong")?.textContent, rol: li.querySelector("a > span:not(.st-board-foto)")?.textContent ?? "", b: Math.round(f.width), h: Math.round(f.height) }; });
      const rij = [...(sec?.querySelectorAll(".st-team-rij li:not([aria-hidden='true'])") ?? [])].map((li) => ({ naam: li.querySelector("strong")?.textContent, b: Math.round(li.querySelector("img").getBoundingClientRect().width) }));
      let el = sec, achter = ""; while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)") { achter = c; break; } el = el.parentElement; }
      return { tegels, rij, achter: achter || getComputedStyle(document.body).backgroundColor, overloop: document.documentElement.scrollWidth > innerWidth };
    });
    eis(z + "zes Board-tegels in de juiste volgorde, vierkant, met rol", m.tegels.length === 6 && m.tegels.every((t, i) => t.naam === BOARD[i] && t.rol && Math.abs(t.b - t.h) <= 1), JSON.stringify(m.tegels.map((t) => `${t.naam} ${t.b}x${t.h}`)));
    const groot = Math.min(...m.tegels.map((t) => t.b));
    eis(z + "rest eronder kleiner en zonder Board", m.rij.length > 10 && m.tegels.length === 6 && m.rij.every((r) => r.b < groot && !BOARD.includes(r.naam)), `${m.rij.length} in rij, breedte ${m.rij[0]?.b} tegen tegel ${groot}; board in rij: ${m.rij.filter((r) => BOARD.includes(r.naam)).map((r) => r.naam).join(", ")}`);
    eis(z + "op zwart en geen horizontale scroll", donker(m.achter) && !m.overloop, `${m.achter}, overloop ${m.overloop}`);
  }
  const team = await open(1440, "/team");
  const t = await team.evaluate(() => ({
    indexworld: [...document.querySelectorAll(".cx-org img")].filter((i) => /indexworld/i.test(i.src)).length,
    strategy: [...document.querySelectorAll(".cx-org *")].some((e) => e.children.length === 0 && /^Strategy & guidance$/.test(e.textContent.trim())),
    hossam: [...document.querySelectorAll(".cx-org strong")].some((s) => s.textContent.trim() === "Hossam Hassan"),
  }));
  eis("/team: geen Indexworld-logo in het organogram", t.indexworld === 0, `${t.indexworld}`);
  eis("/team: geen los blok Strategy & guidance", !t.strategy);
  eis("/team: Hossam Hassan staat er nog in", t.hossam);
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
