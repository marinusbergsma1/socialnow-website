#!/usr/bin/env node
// Proef (3 dec 2026, Marinus): de afspraakpagina is standaard Engels, sneller, en stuurt mee hoe iemand binnenkwam.
// Eisen:
//  1. /afspraak en /book openen in het Engels: Introduction call, Date and time, 30 minutes, Engelse maand,
//     weekdagen Mon tot en met Sun (maandag eerst).
//  2. Nederlands alleen via ?lang=nl of de taalknop. De taalknop wisselt zonder de tijden opnieuw op te halen.
//  3. De kalender (maand en dagen) staat er voordat de beschikbaarheid binnen is (API hier 3 s traag).
//  4. Geen verzoeken naar andere domeinen, bevestigingslogo pas na boeken.
//  5. Boeken stuurt herkomst mee: verwijzer, landingspagina (zonder mailticket), utm_*, bron; lege velden weggelaten.
//  6. Mailtickets werken nog: ?bron=mail&ticket=... vraagt tijden op met dat ticket.
// Alle API-verkeer is nagebootst: er wordt nooit echt geboekt.
//
// Gebruik:
//   PLAYWRIGHT_CORE=/pad/playwright-core/index.mjs node scripts/proef-afspraak-engels-snel.mjs [--lokaal[=map] | https://...]
//   Rood:  ... --lokaal=<map met public/ van origin/main>     Groen: ... --lokaal (deze tak)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const fouten = [];
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) fouten.push(tekst); };

let basis = process.argv[2] || "--lokaal";
let server;
if (basis.startsWith("--lokaal")) {
  const map = basis.split("=")[1] || "public";
  const typen = { ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".ico": "image/x-icon" };
  server = createServer(async (req, res) => {
    const pad = req.url.split("?")[0];
    const bestand = { "/afspraak": "/afspraak/index.html", "/book": existsSync(join(map, "book/index.html")) ? "/book/index.html" : "/afspraak/index.html" }[pad] || pad;
    try {
      const inhoud = await readFile(join(map, normalize(bestand).replace(/^(\.\.[/\\])+/, "")));
      res.writeHead(200, { "Content-Type": typen[extname(bestand)] || "application/octet-stream" }).end(inhoud);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(klaar => server.listen(0, "127.0.0.1", klaar));
  basis = `http://127.0.0.1:${server.address().port}`;
}
console.log(`Proef tegen ${basis}\n`);

const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });

// Nagebootste agenda: twee vrije tijden op de eerstvolgende werkdag na morgen, 09:00 en 10:00 UTC.
const dag = new Date(); dag.setUTCDate(dag.getUTCDate() + 2);
while ([0, 6].includes(dag.getUTCDay())) dag.setUTCDate(dag.getUTCDate() + 1);
const tijd = (uur, min = 0) => new Date(Date.UTC(dag.getUTCFullYear(), dag.getUTCMonth(), dag.getUTCDate(), uur, min)).toISOString();
const tijden = [{ start: tijd(9), end: tijd(9, 30), token: "proef-a" }, { start: tijd(10), end: tijd(10, 30), token: "proef-b" }];

async function open(pad, { vertraging = 0, referer, zone = "Europe/Amsterdam", taal = "en-GB" } = {}) {
  const context = await browser.newContext({ timezoneId: zone, locale: taal });
  const page = await context.newPage();
  const log = { get: 0, posts: [], verzoeken: [] };
  page.on("request", r => log.verzoeken.push(r.url()));
  await page.route("**/api/afspraak", async route => {
    const r = route.request();
    if (r.method() === "GET") { log.get++; await new Promise(k => setTimeout(k, vertraging)); return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(tijden) }).catch(() => {}); }
    const body = JSON.parse(r.postData() || "{}");
    log.posts.push(body);
    await new Promise(k => setTimeout(k, vertraging));
    const antwoord = body.operation === "book"
      ? { status: "booked", start: tijden[0].start, end: tijden[0].end, meet: "https://meet.google.com/abc-defg-hij" }
      : body.mailTicket ? { status: "available", slots: tijden } : tijden;
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(antwoord) }).catch(() => {});
  });
  await page.goto(basis + pad, { waitUntil: "domcontentloaded", referer });
  return { context, page, log };
}
const wachtOpTijden = page => page.waitForSelector("#options .option", { timeout: 15000 }).catch(() => {});
const tekst = (page, sel) => page.locator(sel).first().textContent({ timeout: 2000 }).then(t => (t || "").replace(/\s+/g, " ").trim()).catch(() => "");

try {
  // 1. Engels standaard, op beide adressen.
  for (const pad of ["/afspraak", "/book"]) {
    const { context, page } = await open(pad);
    await wachtOpTijden(page);
    const lang = await page.getAttribute("html", "lang");
    const h1 = await tekst(page, "h1");
    const h2 = await tekst(page, "#date-title");
    const meta = await tekst(page, ".meta");
    const maand = await tekst(page, "#month-label");
    const weekdagen = await page.locator("#calendar .weekday").allTextContents();
    eis(lang === "en" && h1 === "Introduction call" && h2 === "Date and time" && meta.includes("30 minutes"),
      `${pad} opent Engels (lang ${lang}, "${h1}", "${h2}", "${meta}")`);
    eis(/^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/.test(maand) &&
      weekdagen.join(",") === "Mon,Tue,Wed,Thu,Fri,Sat,Sun", `${pad} Engelse maand en maandag eerst ("${maand}", ${weekdagen.join(",")})`);
    await context.close();
  }

  // 2. Nederlands via ?lang=nl en via de taalknop, zonder nieuwe GET.
  {
    const { context, page } = await open("/afspraak?lang=nl");
    await wachtOpTijden(page);
    const weekdagen = await page.locator("#calendar .weekday").allTextContents();
    eis(await page.getAttribute("html", "lang") === "nl" && await tekst(page, "h1") === "Kennismaking" &&
      await tekst(page, "#date-title") === "Datum en tijd" && (await tekst(page, ".meta")).includes("30 minuten") && weekdagen[0] === "ma",
      `?lang=nl opent Nederlands (${await tekst(page, "h1")}, ${weekdagen[0]})`);
    await context.close();
  }
  {
    const { context, page, log } = await open("/afspraak");
    await wachtOpTijden(page);
    const knop = page.locator(".language");
    eis((await tekst(page, ".language")) === "Nederlands", `taalknop op de Engelse pagina heet Nederlands ("${await tekst(page, ".language")}")`);
    const voor = page.url();
    await knop.click().catch(() => {});
    await page.waitForTimeout(400);
    eis(await tekst(page, "h1") === "Kennismaking" && await tekst(page, "#date-title") === "Datum en tijd" && (await page.locator("#options .option").count()) === 2 && log.get === 1,
      `taalknop wisselt naar Nederlands zonder opnieuw te laden (h1 "${await tekst(page, "h1")}", ${log.get} keer tijden opgehaald, url ${voor === page.url() ? "gelijk" : page.url().replace(basis, "")})`);
    await context.close();
  }

  // 3. Kalender staat er voordat de beschikbaarheid binnen is.
  {
    const { context, page } = await open("/afspraak", { vertraging: 3000 });
    await page.waitForTimeout(800);
    const maand = await tekst(page, "#month-label");
    const dagen = await page.locator("#calendar button").count();
    const zichtbaar = await page.locator("#calendar").isVisible().catch(() => false);
    eis(zichtbaar && Boolean(maand) && dagen >= 28, `kalender staat er binnen 0,8 s terwijl de API nog 3 s nodig heeft ("${maand}", ${dagen} dagen)`);
    await wachtOpTijden(page);
    eis(await page.locator("#options .option").count() === 2, "daarna verschijnen de vrije tijden");
    await context.close();
  }

  // 4 en 5. Bronnen meesturen, geen derde partijen, licht.
  {
    const { context, page, log } = await open("/afspraak?utm_source=linkedin&utm_medium=social&utm_campaign=bf2026&bron=post", { referer: "https://www.linkedin.com/" });
    await wachtOpTijden(page);
    await page.waitForLoadState("load");
    await page.waitForTimeout(500);
    const vreemd = log.verzoeken.filter(u => !u.startsWith(basis) && !u.startsWith("data:"));
    eis(vreemd.length === 0, `geen verzoeken naar andere domeinen${vreemd.length ? ` (${vreemd.join(", ")})` : ""}`);
    eis(!log.verzoeken.some(u => u.includes("socialnow-v6-zwart")), "bevestigingslogo wordt pas na boeken geladen");

    await page.locator("#options .option").first().click();
    await page.fill("[name=firstName]", "Proef");
    await page.fill("[name=lastName]", "Persoon");
    await page.fill("[name=email]", "proef@example.com");
    await page.fill("[name=company]", "Proef BV");
    await page.click("#submit");
    await page.waitForSelector("#done:not([hidden])", { timeout: 5000 }).catch(() => {});
    const boeking = log.posts.find(p => p.operation === "book") || {};
    const h = boeking.herkomst || {};
    eis(h.verwijzer === "https://www.linkedin.com/" && h.utm_source === "linkedin" && h.utm_medium === "social" && h.utm_campaign === "bf2026" && h.bron === "post" &&
      /\/afspraak\?utm_source=linkedin/.test(h.landingspagina || "") && !("utm_term" in h),
      `boeking stuurt herkomst mee (${JSON.stringify(h)})`);
    eis(boeking.lang === "en" && boeking.company === "Proef BV", `boeking stuurt taal en bedrijf mee (lang ${boeking.lang})`);
    eis(await page.locator("#done").isVisible(), "bevestiging verschijnt na boeken");
    await context.close();
  }

  // 6. Mailticket werkt nog, en het ticket komt niet in de landingspagina.
  {
    const ticket = "t".repeat(48);
    const { context, page, log } = await open(`/afspraak?bron=mail&ticket=${ticket}`);
    await wachtOpTijden(page);
    const vraag = log.posts.find(p => p.operation === "slots");
    eis(vraag?.mailTicket === ticket && log.get === 0 && await page.locator("#options .option").count() === 2, "mailticket haalt tijden op met het ticket");
    await page.locator("#options .option").first().click();
    await page.fill("[name=firstName]", "Proef");
    await page.fill("[name=lastName]", "Persoon");
    await page.click("#submit");
    await page.waitForSelector("#done:not([hidden])", { timeout: 5000 }).catch(() => {});
    const boeking = log.posts.find(p => p.operation === "book") || {};
    eis(boeking.mailTicket === ticket && boeking.herkomst?.bron === "mail" && !(boeking.herkomst?.landingspagina || ticket).includes(ticket),
      `mailboeking met ticket, bron mail, zonder ticket in de landingspagina (${boeking.herkomst?.landingspagina})`);
    await context.close();
  }
} finally {
  await browser.close();
  server?.close();
}

console.log(fouten.length ? `\n${fouten.length} rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
