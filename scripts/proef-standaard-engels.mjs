// Proef standaard Engels (3 december 2026, Marinus: "EN native, dus standaard Engels. Mijn website, tenzij je Nederlands aangeeft.")
// Op de gebouwde site (dist/):
//   1. een browser met locale nl-NL, zonder cookie, op / krijgt Engels en doet geen landopzoeking (geen trace-verzoek)
//   2. /nl/ blijft Nederlands
//   3. ook na een keuze voor Nederlands blijft / Engels; Nederlands alleen via /nl/ (Marinus, 3 dec: Engels standaard)
//   4. een oude cookie sn-taal=nl (kon zonder echte keuze zijn gezet) telt niet: / blijft Engels
// Gebruik: npm run build && node scripts/proef-standaard-engels.mjs
//   (DIST=… voor een andere build, CHROMIUM=… voor een andere browser, PLAYWRIGHT_CORE=… voor playwright-core)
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

async function context(cookies = []) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "nl-NL" });
  await ctx.addInitScript((v) => { try { localStorage.setItem("sn-akkoord", v); } catch {} }, AKKOORD);
  if (cookies.length) await ctx.addCookies(cookies.map(([name, value]) => ({ name, value, url: basis })));
  const trace = [];
  // Alles buiten de eigen server blokkeren, maar wel tellen of de landopzoeking wordt gevraagd.
  await ctx.route((url) => !url.href.startsWith(basis), (r) => { if (/cdn-cgi\/trace/.test(r.request().url())) trace.push(r.request().url()); return r.abort(); });
  ctx.on("page", (p) => p.on("pageerror", (e) => fouten.push(e.message.slice(0, 100))));
  return { ctx, trace };
}
async function bezoek(page, pad) {
  await page.goto(`${basis}${pad}`, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  return { pad: new URL(page.url()).pathname, lang: await page.evaluate(() => document.documentElement.lang) };
}

try {
  // 1. nl-NL zonder cookie op /
  {
    const { ctx, trace } = await context();
    const page = await ctx.newPage();
    const r = await bezoek(page, "/");
    eis("nl-NL zonder cookie op /: Engels", r.pad === "/" && r.lang === "en", `pad ${r.pad}, lang ${r.lang}`);
    eis("nl-NL zonder cookie op /: geen trace-verzoek", trace.length === 0, trace.join(" "));
    await ctx.close();
  }
  // 2. /nl/ blijft Nederlands
  {
    const { ctx } = await context();
    const page = await ctx.newPage();
    const r = await bezoek(page, "/nl/");
    eis("/nl/ blijft Nederlands", r.pad.startsWith("/nl") && r.lang === "nl", `pad ${r.pad}, lang ${r.lang}`);
    await ctx.close();
  }
  // 3. taalknop naar Nederlands, daarna opnieuw naar /
  {
    const { ctx } = await context();
    const page = await ctx.newPage();
    await bezoek(page, "/");
    await page.locator(".h-language-current").first().click();
    await Promise.all([page.waitForURL(/\/nl(\/|$)/, { timeout: 8000 }).catch(() => {}), page.locator('.h-language-menu a[lang="nl"]').first().click()]);
    await page.waitForTimeout(1000);
    const na = await bezoek(page, "/");
    eis("na Nederlands kiezen blijft / gewoon Engels (Engels standaard)", na.pad === "/" && na.lang === "en", `pad ${na.pad}, lang ${na.lang}`);
    await ctx.close();
  }
  // 4. oude cookie sn-taal=nl telt niet als keuze
  {
    const { ctx } = await context([["sn-taal", "nl"], ["sn-land", "NL"]]);
    const page = await ctx.newPage();
    const r = await bezoek(page, "/");
    eis("oude cookie sn-taal=nl zonder keuze: / blijft Engels", r.pad === "/" && r.lang === "en", `pad ${r.pad}, lang ${r.lang}`);
    await ctx.close();
  }
  // Geen hydratiefout door de taalwissel bij een zelf gekozen taal op / (Engelse voorgerenderde html, React-fout #424).
  // React-fout #419 (Suspense-grens) staat ook op origin/main en hoort niet bij deze proef.
  const wissel = fouten.filter((f) => !/error #419/.test(f));
  eis("geen paginafouten door de taalwissel", wissel.length === 0, wissel.slice(0, 2).join(" | "));
} finally {
  await browser.close();
  server.close();
}

let rood = 0;
for (const [naam, ok, detail] of eisen) { console.log(`${ok ? "groen" : "ROOD "} ${naam}${detail ? `: ${detail}` : ""}`); if (!ok) rood++; }
console.log(rood ? `${rood} rood` : "alles groen");
process.exit(rood ? 1 : 0);
