#!/usr/bin/env node
// Proef: Connect op de homepage als bedrijfsstructuur (ConnectExperts.tsx), Marinus 27 okt 2026: "Ik wil dat op de socialnow.nl
// website het connect onderdeel meer de structuur krijgt van het laatste plan en architecture. Dus met developers en weer naar
// beneden zoals het was dus meer een soort bedrijfsstructuur dan slider. Wel alle foto's lekker klein houden."
// Het plan (plan-site, structure.json, 27 okt): Marinus, Gijsbert, Douwe en Steef samen eindverantwoordelijk.
// 30 november 2026 (Marinus): "ik wil hier Directie van maken en Marinus Steef Gijsbert Douwe en Tristan." En: "Doe Steef maar als
// laatst." Dus de bovenste laag heet Directie: Marinus, Gijsbert, Douwe, Tristan, Steef.
// Gebruik: node scripts/check-connect-structuur.mjs [--dist]   (rood op main vóór de wijziging, groen erna)
import fs from "node:fs";
const fouten = [];
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) fouten.push(tekst); };
const tsx = fs.readFileSync("proposal/ConnectExperts.tsx", "utf8");
const css = fs.readFileSync("proposal/connect-experts.css", "utf8");
const TOP = ["Marinus Bergsma", "Gijsbert Westeneng", "Douwe Kramer", "Tristan Slobben", "Steef Komen", "Albert Deltour"];

eis(!/aria-label="(Vorige|Volgende) experts"/.test(tsx) && !tsx.includes("scrollBy"), "geen slider meer: geen schuifpijlen en geen schuifrij");
const top = tsx.match(/const DIRECTIE = \[([^\]]*)\]/);
eis(!!top && top[1].split(",").length === TOP.length && TOP.every((n, i) => top[1].split(",").map(s => s.trim().replace(/"/g, ""))[i] === n), "bovenste laag Directie: Marinus, Gijsbert, Douwe, Tristan, Steef, Albert");
const plek = (k) => tsx.indexOf(`>${k}</p>`);
// 4 november 2026 (Marinus): "de developers klopt verder ook niet hier. Haal developers maar gewoon weg." Dus twee lagen.
eis(["Directie", "Vakgebieden"].every(k => plek(k) > 0) && plek("Developers") < 0 && plek("Eindverantwoordelijk") < 0, "lagen van boven naar beneden: Directie, Vakgebieden (geen Eindverantwoordelijk of Developers meer)");
eis(plek("Directie") < plek("Vakgebieden"), "volgorde klopt in de code");
eis(/\.cx-leiders \{[^}]*repeat\(6,/.test(css), "Directie: zes portretten op één rij");
const foto = css.match(/\.cx-org-persoon img\s*\{[^}]*width:\s*(\d+)px/);
eis(!!foto && Number(foto[1]) <= 64, `foto's klein (${foto ? foto[1] + " px" : "geen maat"}, hoogstens 64 px)`);
const mobiel = [...css.matchAll(/@media \(max-width: (\d+)px\) \{([^@]*)/g)].filter(m => Number(m[1]) <= 640).map(m => m[2]).join("\n");
const fotoMobiel = [...mobiel.matchAll(/\.cx-org-persoon img\s*\{[^}]*width:\s*(\d+)px/g)].map(m => Number(m[1]));
eis(fotoMobiel.length > 0 && Math.min(...fotoMobiel) <= 48, "op de telefoon nog kleiner (hoogstens 48 px)");
eis(/@media \(min-width: 601px\) and \(max-width: 1100px\) \{[^@]*\.cx-org-rij > \.cx-org-persoon \{ flex: 0 1 calc\(50% - 5px\)/.test(css), "middelbreed scherm: lagen van vier als 2 x 2, geen drie plus één");
eis(/\.cx-org-lijn/.test(css), "verbindingslijnen tussen de lagen, als een organogram");
for (const l of ["en", "de", "fr", "es", "it", "pt", "pl", "sv", "da"]) {
  const w = JSON.parse(fs.readFileSync(`proposal/i18n/${l}.json`, "utf8"));
  eis(["Directie", "Kernonderdelen", "Vakgebieden"].every(k => w[k]), `laagnamen vertaald (${l})`);
}
if (process.argv.includes("--dist")) {
  // Sinds 4 november 2026 staat dit op /producten; de homepage enthousiasmeert (Marinus: "die technische data en huidige landingspagina mag naar producten gaan").
  const html = fs.readFileSync("dist/nl/producten/index.html", "utf8");
  const s = html.indexOf('class="cx-org"'), blok = s < 0 ? "" : html.slice(s, html.indexOf("cx-onder", s));
  const namen = [...blok.matchAll(/<strong translate="no">([^<]+)<\/strong>/g)].map(m => m[1]);
  // 6 november 2026: Douwe, Gijsbert en Steef staan ook in hun eigen kernonderdeel (check-connect-takken.mjs); Indexworld is een bedrijf.
  const dubbel = namen.filter((n, i) => namen.indexOf(n) !== i && !TOP.includes(n));
  eis(namen.length >= 20 && dubbel.length === 0, `gebouwde pagina toont iedereen buiten de eindverantwoordelijken precies één keer (${namen.length}${dubbel.length ? ", dubbel: " + dubbel.join(", ") : ""})`);
  eis(TOP.every((n, i) => namen[i] === n), "gebouwde pagina begint met de zes mensen van de directie");
  eis(!html.includes('class="cx-raster"'), "gebouwde pagina heeft geen schuifrij meer");
  const fotos = [...blok.matchAll(/<img[^>]*?\ssrc="([^"?]+)/g)].map(m => m[1]).filter(f => !f.startsWith("/images/home-header/")); // bedrijfslogo's (Indexworld) tellen niet als portret
  const kwijt = fotos.filter(f => !fs.existsSync(`dist${f}`));
  eis(fotos.length === namen.length && kwijt.length === 0, `elke kleine foto bestaat echt (${fotos.length} foto's${kwijt.length ? ", kwijt: " + kwijt.slice(0, 3).join(" ") : ""})`);
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
