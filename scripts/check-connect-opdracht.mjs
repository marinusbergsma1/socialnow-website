#!/usr/bin/env node
// Proef (Marinus 20 okt 2026), over "Meld je aan als expert" in Connect: "Vulling hier blauw met witte tekst. Verder moet er ook
// een gedeelte komen met vraag een opdracht aan." Bij hover was de knop groen met blauwe letters. Daarna: "Licht met blauwe tekst
// naar blauw met witte tekst bij de blauwe knoppen." en "Ai powered management & operations is goed hier".
// Gebruik: node scripts/check-connect-opdracht.mjs [--dist] [url]   (url: in de browser meten, ook bij hover; PLAYWRIGHT_CORE nodig)
import fs from "node:fs";
import { createRequire } from "node:module";
const fouten = [];
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) fouten.push(tekst); };
const tsx = fs.readFileSync("proposal/ConnectExperts.tsx", "utf8"), css = fs.readFileSync("proposal/connect-experts.css", "utf8");
// 22 december 2026: beide vakken openen nu een pagina (uitleg van Connect en het formulier) in plaats van een mailconcept.
eis(tsx.includes('<Knop naar="/over-connect" tweede>') && tsx.includes('onderwerp=specialist#bericht'), "vak voor een opdracht en vak voor een specialist, elk met een knop");
const zk = fs.readFileSync("proposal/zakelijk.css", "utf8");
eis(/--tweede: #1760cc;[^}]*--tweede-hover: #1760cc;[^}]*--tweede-hover-tekst: #fff/.test(zk), "in rust licht met blauwe tekst, bij hover blauw met witte tekst");
const kop = ["HeaderBestaand.tsx", "HomeHeader.tsx"].map(f => fs.readFileSync(`proposal/${f}`, "utf8"));
eis(kop.every(k => k.includes("<h2>AI-powered management &amp; operations.</h2>") && !k.includes("<h2>AI management &amp;")), "kop bij het OS: AI-powered management & operations.");
for (const t of ["en", "de", "fr", "es", "it", "pt", "pl", "sv", "da"]) {
  const w = JSON.parse(fs.readFileSync(`proposal/i18n/${t}.json`, "utf8"));
  eis(["Heb je een opdracht? Vraag hem aan bij Connect.", "Vraag een opdracht aan", "Opdracht aanvragen bij Connect"].every(k => w[k] && w[k] !== k), `${t}: opdrachtvak vertaald`);
}
if (process.argv.includes("--dist")) {
  // Sinds 4 november 2026 staat dit op /producten; de homepage enthousiasmeert (Marinus: "die technische data en huidige landingspagina mag naar producten gaan").
  const en = fs.readFileSync("dist/producten/index.html", "utf8"), nl = fs.readFileSync("dist/nl/producten/index.html", "utf8");
  eis(nl.includes("Vraag een opdracht aan") && en.includes("Request a project"), "gebouwde nl- en en-pagina tonen het opdrachtvak");
}
const url = process.argv.slice(2).find(a => a.startsWith("http"));
if (url) {
  const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || "playwright-core");
  const b = await chromium.launch();
  for (const breedte of [1440, 390, 360]) {
    const p = await b.newPage({ viewport: { width: breedte, height: 900 } });
    await p.goto(url, { waitUntil: "load" });
    const knoppen = p.locator(".cx-connect a");
    await knoppen.first().scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
    const kleur = () => p.evaluate(() => [...document.querySelectorAll(".cx-connect a")].map(a => { const c = getComputedStyle(a); return { bg: c.backgroundColor, tekst: c.color, hoog: a.offsetHeight }; }));
    const rust = await kleur();
    await knoppen.last().hover(); await p.waitForTimeout(500);
    const hover = (await kleur())[1];
    const BLAUW = "rgb(23, 96, 204)", WIT = "rgb(255, 255, 255)";
    eis(rust.length === 2 && rust.every(k => k.bg === "rgba(0, 0, 0, 0)" && k.tekst === BLAUW), `${breedte}px: in rust licht met blauwe tekst`);
    eis(hover?.bg === BLAUW && hover.tekst === WIT, `${breedte}px: bij hover blauw met witte tekst (${hover?.bg}, ${hover?.tekst})`);
    eis(rust.every(k => k.hoog === 48), `${breedte}px: knoptekst op één regel`);
    await p.close();
  }
  await b.close();
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
