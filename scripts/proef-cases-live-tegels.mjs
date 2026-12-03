#!/usr/bin/env node
// Proef (3 dec 2026, Marinus): de cases op de homepage als live tegels. Vier tegels met een schermopname als
// rustige loop (webm + mp4 + poster), de video speelt alleen in beeld, bij reduced motion blijft de poster staan,
// sterren met link naar Google (5,0, 12 reviews), geen niet-bewezen cijfers ("100 leads", "€ 100.000"),
// Engelse tekst op de Engelse homepage (/) en Nederlandse op /nl/. Divine Machines zonder laadscherm (max 12 s).
// Leest de bouw in dist/, dus eerst npm run build.
// Gebruik: PLAYWRIGHT_CORE=<pad>/playwright-core/index.mjs BROWSER_CHANNEL=chrome node scripts/proef-cases-live-tegels.mjs
// Rood op origin/main (geen tegels), groen op feat/cases-live-tegels-20261203.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const einde = () => { console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen"); process.exit(fouten.length ? 1 : 0); };

if (!existsSync("dist/nl/index.html")) { console.error("Geen dist/nl/index.html: draai eerst npm run build."); process.exit(1); }

// Bestanden: per case webm, mp4 en poster.
const CASES = ["kwh", "vdz", "divine", "elt"];
for (const c of CASES) for (const ext of [".webm", ".mp4", "-poster.jpg"]) {
  const f = `public/video/cases/${c}${ext}`;
  eis(existsSync(f) && statSync(f).size > 10_000, `${f} staat er`);
}
const duur = (f) => { try { return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString().trim()); } catch { return NaN; } };
for (const ext of [".webm", ".mp4"]) {
  const f = `public/video/cases/divine${ext}`;
  const d = existsSync(f) ? duur(f) : NaN;
  eis(d > 5 && d <= 12, `Divine Machines${ext} zonder laadscherm, loop van hooguit 12 s (nu ${Number.isNaN(d) ? "geen" : d.toFixed(1)} s)`);
}

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".otf": "font/otf", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".json": "application/json", ".mp4": "video/mp4", ".webm": "video/webm" };
const server = createServer((req, res) => {
  let p = path.join("dist", decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (existsSync(p) && statSync(p).isDirectory()) p = path.join(p, "index.html");
  if (!existsSync(p)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright");
const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}) });

async function open(route, { breedte = 1440, reduced = false, locale = "nl-NL" } = {}) {
  const context = await browser.newContext({ viewport: { width: breedte, height: 900 }, locale, reducedMotion: reduced ? "reduce" : "no-preference" });
  await context.route("**/*", (r) => (new URL(r.request().url()).origin === base ? r.continue() : r.abort()));
  const page = await context.newPage();
  await page.goto(`${base}${route}`);
  await page.waitForLoadState("networkidle");
  // De sectie kan later laden: scroll stap voor stap tot de tegels er zijn.
  for (let i = 0; i < 40 && !(await page.locator(".cs-card").count()); i++) {
    await page.mouse.wheel(0, 900); await page.waitForTimeout(150);
  }
  return { context, page };
}

try {
  // Nederlands, desktop: tegels, sterrenlink, video alleen in beeld.
  {
    const { context, page } = await open("/nl/");
    const kaarten = page.locator("#ervaring .cs-card");
    const n = await kaarten.count();
    eis(n === 4, `/nl/: vier casetegels (nu ${n})`);
    if (n === 4) {
      const vids = await page.$$eval("#ervaring .cs-card video", (vs) => vs.map((v) => ({
        poster: v.getAttribute("poster") || "", srcs: [...v.querySelectorAll("source")].map((s) => s.getAttribute("src")),
        muted: v.muted, loop: v.loop, inline: v.playsInline, autoplay: v.autoplay,
      })));
      eis(vids.every((v) => v.poster.endsWith("-poster.jpg") && v.srcs.some((s) => s.endsWith(".webm")) && v.srcs.some((s) => s.endsWith(".mp4"))), "elke tegel: poster, webm en mp4");
      eis(vids.every((v) => v.muted && v.loop && v.inline && !v.autoplay), "video stil, in een loop, inline en zonder autoplay");
      const google = await page.$$eval("#ervaring a[href*='google.com']", (as) => as.map((a) => [a.getAttribute("target"), a.textContent]));
      eis(google.length >= 5 && google.every(([t]) => t === "_blank"), `sterrenlinks naar Google, kop + per tegel (nu ${google.length})`);
      const kop = await page.locator("#ervaring .cs-google").textContent().catch(() => "");
      eis(/5,0/.test(kop) && /★{5}/.test(kop) && /12 reviews/.test(kop), `kop toont 5,0, vijf sterren en 12 reviews (nu "${(kop || "").trim()}")`);

      // In beeld: eerste tegel speelt, laatste (buiten beeld) niet.
      await kaarten.first().locator("video").scrollIntoViewIfNeeded();
      await page.waitForTimeout(1200);
      const st1 = await page.$$eval("#ervaring .cs-card video", (vs) => vs.map((v) => { const r = v.getBoundingClientRect(); return { paused: v.paused, inBeeld: r.bottom > 0 && r.top < innerHeight }; }));
      eis(st1.some((s) => s.inBeeld && !s.paused), "video in beeld speelt");
      eis(st1.filter((s) => !s.inBeeld).every((s) => s.paused), "video buiten beeld staat stil");
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(800);
      const st2 = await page.$$eval("#ervaring .cs-card video", (vs) => vs.map((v) => v.paused));
      eis(st2.every(Boolean), "weggescrold: alle video's staan weer stil");
    }
    const tekst = (await page.locator("#ervaring").textContent().catch(() => "")) || "";
    eis(tekst.includes("Wat we deden"), "/nl/: Nederlandse tekst (Wat we deden)");
    eis(!/100\s*leads/i.test(tekst) && !/€\s*100[.,]000/.test(tekst), "geen niet-bewezen cijfers (100 leads, € 100.000)");
    await context.close();
  }
  // Reduced motion: poster blijft, niets speelt.
  {
    const { context, page } = await open("/nl/", { reduced: true });
    const kaarten = page.locator("#ervaring .cs-card");
    if (await kaarten.count()) {
      await kaarten.first().locator("video").scrollIntoViewIfNeeded();
      await page.waitForTimeout(1200);
      const st = await page.$$eval("#ervaring .cs-card video", (vs) => vs.map((v) => ({ paused: v.paused, t: v.currentTime, poster: !!v.getAttribute("poster") })));
      eis(st.every((s) => s.paused && s.t === 0 && s.poster), "reduced motion: geen video speelt, poster blijft staan");
    } else eis(false, "reduced motion: tegels bestaan");
    await context.close();
  }
  // Engels op 375 px: Engelse tekst, geen Nederlandse resten, geen horizontale overloop.
  {
    const { context, page } = await open("/", { breedte: 375, locale: "en-GB" });
    const tekst = (await page.locator("#ervaring").textContent().catch(() => "")) || "";
    eis(tekst.includes("What we did") && tekst.includes("reviews on Google") && tekst.includes("5.0"), "/ (Engels): Engelse tekst in de tegels (What we did, reviews on Google, 5.0)");
    eis(!/Wat we deden|Bekijk de reviews|Thuisbatterijen|Van deur aan deur/.test(tekst), "/ (Engels): geen Nederlandse resten in de tegels");
    const breed = await page.evaluate(() => document.documentElement.scrollWidth);
    eis(breed <= 375, `375 px: geen horizontale overloop (nu ${breed})`);
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}
einde();
