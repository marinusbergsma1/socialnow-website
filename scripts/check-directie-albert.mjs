#!/usr/bin/env node
// Proef, Marinus 30 nov 2026 (bij schermafdrukken van Connect): Indexworld "graag alleen het icoon", Wealth Management "Dit hele
// stuk slaat nergens op" (weg) en "naast Steef graag Albert in Directie als Extern Adviseur gewoon".
// Gebruik: node scripts/check-directie-albert.mjs [--dist]   (rood op main vóór de wijziging, groen erna)
import fs from "node:fs";
const fouten = [];
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) fouten.push(tekst); };
const tsx = fs.readFileSync("proposal/ConnectExperts.tsx", "utf8");
const css = fs.readFileSync("proposal/connect-experts.css", "utf8");
const TOP = ["Marinus Bergsma", "Gijsbert Westeneng", "Douwe Kramer", "Tristan Slobben", "Steef Komen", "Albert Deltour"];
const top = tsx.match(/const DIRECTIE = \[([^\]]*)\]/)?.[1].split(",").map(s => s.trim().replace(/"/g, "")) ?? [];
eis(top.join("|") === TOP.join("|"), "Directie: Marinus, Gijsbert, Douwe, Tristan, Steef en Albert naast Steef");
eis(/"Albert Deltour": "Partner ELT Live"/.test(tsx), "Albert staat in Directie als Partner ELT Live");
eis(/\.cx-leiders \{[^}]*repeat\(6,/.test(css), "zes portretten op één rij");
const takken = tsx.match(/const TAKKEN[\s\S]*?\n\];/)?.[0] ?? "";
eis(!/naam: "Wealth Management"/.test(takken) && !/FILTERS = \[[^\]]*Wealth Management/.test(tsx), "Wealth Management is weg (geen tak, geen filter)");
const bedrijf = tsx.slice(tsx.indexOf("is-bedrijf"), tsx.indexOf("</li>", tsx.indexOf("is-bedrijf")));
eis(bedrijf.length > 0 && !bedrijf.includes("Odoo-partner") && !bedrijf.includes("<strong") && /aria-label=\{b\.naam\}/.test(bedrijf), "Indexworld: alleen het logo (geen naam of omschrijving ernaast)");
if (process.argv.includes("--dist")) {
  const html = fs.readFileSync("dist/nl/producten/index.html", "utf8");
  const s = html.indexOf('class="cx-org"'), blok = s < 0 ? "" : html.slice(s, html.indexOf("cx-onder", s));
  const leiders = [...blok.matchAll(/class="cx-leider"[\s\S]*?<strong translate="no">([^<]+)<\/strong>\s*<span>([^<]*)<\/span>/g)].map(m => [m[1], m[2]]);
  eis(leiders.map(l => l[0]).join("|") === TOP.join("|"), `gebouwde pagina: Directie in de juiste volgorde (${leiders.map(l => l[0]).join(", ")})`);
  eis(leiders.at(-1)?.[1] === "Partner ELT Live", "gebouwde pagina: Albert als Partner ELT Live");
  eis(!blok.includes("Wealth Management") && !html.includes('>Wealth Management</button>') && !html.includes('<span translate="no">Wealth Management</span>'), "gebouwde pagina zonder Wealth Management");
  eis(!blok.includes("Odoo-partner") && blok.includes('aria-label="Indexworld"'), "gebouwde pagina: Indexworld alleen als logo");
  const sg = blok.slice(blok.indexOf("Strategy &amp; guidance"));
  eis(sg.includes("Hossam Hassan") && !sg.slice(0, sg.indexOf("</ul>")).includes("Albert Deltour"), "Strategy & guidance: alleen Hossam, Albert staat in Directie");
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
