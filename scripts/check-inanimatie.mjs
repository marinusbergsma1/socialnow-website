#!/usr/bin/env node
// Proef: in-animatie van content. 3 december 2026: eerst versie "Onthullen" per tekstregel; daarna (Marinus) korter en
// per sectie als geheel: elke sectie valt 12 px en fadet in, in hoogstens 400 ms, met minimale vertraging.
// Gebruik: node scripts/check-inanimatie.mjs [--url http://localhost:5191/nl/]   (rood op main vóór de wijziging, groen erna)
// Met --url loopt een echte browser de homepage af: niets mag na het scrollen verborgen blijven.
import fs from "node:fs";
const fouten = [];
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) fouten.push(tekst); };
const lees = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "");

const shell = lees("proposal/WebsiteProposal.tsx");
const code = lees("proposal/InAnimatie.tsx");
const css = lees("proposal/in-animatie.css");
eis(/<InAnimatie \/>/.test(shell), "de site hangt de in-animatie aan de pagina");
// Daarna (Marinus, 3 december 2026): "is nu iets te traag", en per sectie als geheel in plaats van per tekstregel.
eis(/@keyframes ia-sectie[^}]*opacity: 0[^}]*translate3d\(0, -12px, 0\)/.test(css), "een sectie valt 12 px en fadet in");
const duur = +(css.match(/\.ia-sectie\s*\{[^}]*animation-duration:\s*(\d+)ms/) || [])[1];
eis(duur > 0 && duur <= 400, `animatie kort: hoogstens 400 ms (nu ${duur || "geen"} ms)`);
const stap = +(code.match(/const STAP = (\d+)/) || [])[1];
eis(stap > 0 && stap <= 60, `minimale vertraging tussen secties: hoogstens 60 ms (nu ${stap || "geen"} ms)`);
eis(/const SECTIE = "section,article"/.test(code) && !/ia-tekst|ia-beeld|ia-logo/.test(code + css), "per sectie: geen losse tekstregels, ademende beelden of losse logo's meer");
eis(/prefers-reduced-motion: reduce/.test(css) && /reduced \|\| paused/.test(code), "minder beweging en pauze zetten alles uit");
eis(!/ia-schakelaar|glijden/i.test(code + css), "geen proefschakelaar of versie A meer");

const url = process.argv.includes("--url") ? process.argv[process.argv.indexOf("--url") + 1] : null;
if (url) {
  const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });
  for (const [naam, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobiel", { width: 375, height: 812 }]]) {
    const page = await browser.newPage({ viewport });
    await page.goto(url, { waitUntil: "load", timeout: 90000 });
    await page.waitForTimeout(1500);
    const losse = await page.evaluate(() => document.querySelectorAll(".ia-tekst,.ia-beeld,.ia-logo").length);
    const rest = await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 350) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); }
      await new Promise((r) => setTimeout(r, 3200));
      return [...document.querySelectorAll(".ia-wacht,.ia-in")].filter((x) => x.checkVisibility()).map((x) => x.tagName + "." + x.className);
    });
    eis(losse === 0, `${naam}: geen losse tekst-, beeld- of logo-animaties in de pagina`);
    eis(rest.length === 0, `${naam}: na scrollen blijft niets verborgen${rest.length ? ` (${rest.slice(0, 4).join(", ")})` : ""}`);
    await page.close();
  }
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(1000);
  eis(await page.evaluate(() => document.querySelectorAll(".ia-wacht").length === 0), "minder beweging: niets verborgen");
  await browser.close();
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
