#!/usr/bin/env node
// Proef: in-animatie van content. 3 december 2026 (Marinus koos versie "Onthullen"): tekst onthult van links naar
// rechts met een kleine val, beelden ademen, logo's in de trusted by-balk vallen en veren terug.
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
eis(/@keyframes ia-tekst[^}]*mask-position: 100% 0/.test(css), "tekst onthult met een masker van links naar rechts");
eis(/@keyframes ia-tekst[^}]*translate3d\(0, -8px, 0\)/.test(css), "tekst valt 8 px naar zijn plek");
eis(/@keyframes ia-beeld[\s\S]*scale\(1\.012\)/.test(css), "beelden ademen in en uit");
eis(/@keyframes ia-logo[\s\S]*-18px[\s\S]*3px[\s\S]*-1px/.test(css), "logo's vallen, schieten door en veren terug");
eis(/\.sn-alg-merken img/.test(code), "de trusted by-logo's krijgen de logo-animatie");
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
    const logoAnim = await page.evaluate(async () => {
      window.scrollTo(0, 250);
      await new Promise((r) => setTimeout(r, 400));
      return document.querySelectorAll(".sn-alg-merken img.ia-logo").length;
    });
    const rest = await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 350) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); }
      await new Promise((r) => setTimeout(r, 3200));
      return [...document.querySelectorAll(".ia-wacht,.ia-in")].filter((x) => x.checkVisibility()).map((x) => x.tagName + "." + x.className);
    });
    eis(logoAnim > 0, `${naam}: logo's in de trusted by-balk animeren`);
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
