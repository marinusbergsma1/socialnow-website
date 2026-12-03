#!/usr/bin/env node
// Proef (30 nov 2026): Engelse boekingspagina /book voor Rithik (prospects in India, VK en VS).
// Eisen: /book geeft 200, html lang="en", geen Nederlandse woorden in zichtbare tekst, titel of aria-labels,
// vrije tijden verschijnen met een tijdzone van de bezoeker (geen Nederlandse tijd). Sinds 3 dec 2026 is /book dezelfde pagina als /afspraak (Engels standaard, ?lang=nl voor Nederlands).
// Boekt nooit: het formulier wordt niet verstuurd.
//
// Gebruik:
//   PLAYWRIGHT_CORE=~/SocialNow-OS/app/node_modules/playwright-core/index.mjs BROWSER_CHANNEL=chrome \
//     node scripts/proef-afspraak-engels.mjs [https://socialnow.nl]     (rood op main, groen na merge)
//   ... node scripts/proef-afspraak-engels.mjs --lokaal                  (deze tak: public/ + api/afspraak.js lokaal)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const fouten = [];
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) fouten.push(tekst); };

let basis = process.argv[2] || "https://socialnow.nl";
let server;
if (basis === "--lokaal") {
  // Zelfde routes als vercel.json: /afspraak en /book naar hun index.html, /api/afspraak via de echte functie.
  const typen = { ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".js": "text/javascript", ".css": "text/css" };
  const { default: handler } = await import("../api/afspraak.js");
  server = createServer(async (req, res) => {
    const pad = req.url.split("?")[0];
    if (pad === "/api/afspraak") {
      const stukken = [];
      for await (const s of req) stukken.push(s);
      const tekst = Buffer.concat(stukken).toString("utf8");
      const r = Object.assign(req, { body: tekst ? JSON.parse(tekst) : undefined });
      const uit = Object.assign(res, {
        status(code) { res.statusCode = code; return uit; },
        json(data) { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(data)); return uit; },
      });
      return handler(r, uit);
    }
    const bestand = { "/afspraak": "/afspraak/index.html", "/book": existsSync(join("public", "book/index.html")) ? "/book/index.html" : "/afspraak/index.html" }[pad] || pad;
    try {
      const inhoud = await readFile(join("public", normalize(bestand).replace(/^(\.\.[/\\])+/, "")));
      res.writeHead(200, { "Content-Type": typen[extname(bestand)] || "application/octet-stream" }).end(inhoud);
    } catch { res.writeHead(404).end("niet gevonden"); }
  });
  await new Promise(klaar => server.listen(0, "127.0.0.1", klaar));
  basis = `http://127.0.0.1:${server.address().port}`;
}
console.log(`Proef tegen ${basis}\n`);

const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });

// Nederlandse woorden die niet ook Engels zijn. april/november/december alleen met kleine letter (Nederlands).
const nederlands = [
  /\b(Kennismaking|Kies|Voornaam|Achternaam|Bedrijf|Opmerking|Nederlandse tijd|Datum en tijd|Opnieuw proberen|Afspraak plannen|minuten|gegevens|Terug)\b/i,
  /\b(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag)\b/i,
  /\b(januari|februari|maart|mei|juni|juli|augustus|oktober)\b/i,
  /\b(april|november|december)\b/,
];

// Zelfde gedrag als /afspraak: de kalender opent op de huidige maand. Staan daar geen tijden meer, dan bladert de proef door.
async function wachtOpTijden(page) {
  await page.waitForSelector("#booking:not([aria-busy]) #schedule:not([hidden]), #refresh:not([hidden])", { timeout: 25000 }).catch(() => {});
  for (let i = 0; i < 2 && !(await page.locator("#options .option").count()) && await page.locator("#next:not([disabled])").count(); i++) {
    await page.locator("#next").click();
  }
}

async function bekijk(zone, taal) {
  const context = await browser.newContext({ timezoneId: zone, locale: taal });
  const page = await context.newPage();
  let geboekt = false;
  page.on("request", r => { if (r.method() === "POST" && /"operation":"book"/.test(r.postData() || "")) geboekt = true; });
  const antwoord = await page.goto(basis + "/book", { waitUntil: "domcontentloaded" });
  return { context, page, antwoord, geboekt: () => geboekt };
}

try {
  // 1. India (Rithik's prospects).
  const { context, page, antwoord, geboekt } = await bekijk("Asia/Kolkata", "en-IN");
  eis(antwoord?.status() === 200, `/book geeft 200 (nu ${antwoord?.status()})`);
  eis(await page.getAttribute("html", "lang") === "en", "html lang is en");
  const kop = await page.title();
  eis(/^Book an introduction call with Marinus/.test(kop), `Engelse titel (nu "${kop}")`);

  await wachtOpTijden(page);
  const tijden = await page.locator("#options .option").allTextContents();
  eis(tijden.length > 0 && tijden.every(t => /\d{1,2}:\d{2}/.test(t)), `vrije tijden verschijnen (${tijden.length}: ${tijden.slice(0, 3).join(" | ")})`);
  const zone = (await page.locator("#zone-label").textContent().catch(() => ""))?.trim();
  const zoneNoot = (await page.locator("#zone-note").textContent().catch(() => ""))?.trim();
  eis(zone === "India Standard Time" && zoneNoot === "Times in India Standard Time", `tijdzone van de bezoeker staat erbij (kop "${zone}", lijst "${zoneNoot}")`);

  // De tijden staan echt in de tijdzone van de bezoeker: eerste knop = eerste vrije tijd omgerekend naar Kolkata.
  const eerste = await page.evaluate(async () => (await (await fetch("/api/afspraak")).json())[0]?.start).catch(() => null);
  const verwacht = eerste && new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date(eerste));
  const eersteDag = eerste && new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date(eerste));
  const getoondeDag = await page.locator("#calendar button[aria-pressed=true]").getAttribute("data-day").catch(() => null);
  eis(Boolean(verwacht) && getoondeDag === eersteDag && tijden[0]?.startsWith(verwacht), `eerste tijd in Indiase tijd (${eersteDag} ${verwacht} -> getoond ${getoondeDag} "${tijden[0]}")`);

  // Gekozen tijd: samenvatting in dezelfde zone. Formulier tonen, niet versturen.
  if (tijden.length) {
    await page.locator("#options .option").first().click();
    const samenvatting = await page.locator("#step-summary").textContent();
    eis(samenvatting.includes(tijden[0]), `gekozen tijd gelijk aan de lijst ("${samenvatting}")`);
  } else eis(false, "gekozen tijd gelijk aan de lijst (geen tijden)");

  const tekst = await page.evaluate(() => [
    document.title, document.body.innerText,
    ...[...document.querySelectorAll("[aria-label],[alt],[placeholder]")].map(e => [e.getAttribute("aria-label"), e.getAttribute("alt"), e.getAttribute("placeholder")].join(" ")),
  ].join("\n"));
  const treffers = nederlands.flatMap(r => tekst.match(new RegExp(r.source, r.flags + "g")) || []);
  eis(treffers.length === 0, `geen Nederlandse woorden in zichtbare tekst${treffers.length ? ` (gevonden: ${[...new Set(treffers)].join(", ")})` : ""}`);
  eis(await page.locator("a.language", { hasText: "Nederlands" }).count() === 1, "/book heeft een rustige taalknop Nederlands");
  const spatiering = await page.evaluate(() => [...document.querySelectorAll("body *")].filter(e => parseFloat(getComputedStyle(e).letterSpacing) < 0).length);
  eis(spatiering === 0, `geen negatieve letterafstand op /book (${spatiering})`);
  eis(!geboekt(), "er is niets geboekt");
  await context.close();

  // 2. Verenigde Staten: zelfde pagina, andere zone.
  const vs = await bekijk("America/New_York", "en-US");
  await wachtOpTijden(vs.page);
  const vsZone = (await vs.page.locator("#zone-label").textContent().catch(() => ""))?.trim();
  eis(/^Eastern (Standard|Daylight) Time$/.test(vsZone || ""), `bezoeker in New York ziet Eastern Time ("${vsZone}")`);
  await vs.context.close();

  // 3. De Nederlandse versie (sinds 3 dec 2026 via ?lang=nl) heeft een taalknop English.
  const nl = await browser.newContext({ timezoneId: "Europe/Amsterdam", locale: "nl-NL" });
  const nlPagina = await nl.newPage();
  const nlAntwoord = await nlPagina.goto(basis + "/afspraak?lang=nl", { waitUntil: "domcontentloaded" });
  eis(nlAntwoord?.status() === 200, "/afspraak geeft 200");
  eis(await nlPagina.locator("a.language", { hasText: "English" }).count() === 1, "/afspraak?lang=nl heeft een taalknop English");
  await nl.close();

  // 4. Maandwissel: staan er deze maand geen vrije tijden meer, dan opent de kalender meteen op de eerste maand mét tijden.
  //    Gesimuleerd: alle tijden (GET en POST slots) in de volgende maand. Boeken wordt geblokkeerd.
  for (const [pad, zone, taal] of [["/book", "Asia/Kolkata", "en-IN"], ["/afspraak?lang=nl", "Europe/Amsterdam", "nl-NL"]]) {
    // "Volgende maand" in de zone van de bezoeker; beide tijden op de 10e (09:00 en 10:00 UTC, in beide zones dezelfde dag).
    const [jaar, maand] = new Intl.DateTimeFormat("sv-SE", { timeZone: zone }).format(new Date()).split("-").map(Number);
    const tijd = uur => new Date(Date.UTC(jaar, maand, 10, uur)).toISOString();
    const nepTijden = [{ start: tijd(9), end: tijd(9).replace(":00:00", ":30:00"), token: "proef-a" },
      { start: tijd(10), end: tijd(10).replace(":00:00", ":30:00"), token: "proef-b" }];
    const verwachteDag = tijd(9).slice(0, 10);
    const ctx = await browser.newContext({ timezoneId: zone, locale: taal });
    const p = await ctx.newPage();
    let geboektNep = false;
    await p.route("**/api/afspraak", route => {
      const body = route.request().postData() || "";
      if (/"operation":"book"/.test(body)) { geboektNep = true; return route.abort(); }
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(nepTijden) });
    });
    await p.goto(basis + pad, { waitUntil: "domcontentloaded" });
    await p.waitForSelector("#booking:not([aria-busy]) #schedule:not([hidden]), #refresh:not([hidden])", { timeout: 25000 }).catch(() => {});
    const aantal = await p.locator("#options .option").count();
    const dag = await p.locator("#calendar button[aria-pressed=true]").getAttribute("data-day").catch(() => null);
    eis(aantal === 2 && dag === verwachteDag && !geboektNep,
      `${pad} opent op de eerste maand met vrije tijden als deze maand vol is (${aantal} tijden, dag ${dag}, verwacht ${verwachteDag})`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server?.close();
}

console.log(fouten.length ? `\n${fouten.length} rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
