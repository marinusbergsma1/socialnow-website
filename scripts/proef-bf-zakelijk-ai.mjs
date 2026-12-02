#!/usr/bin/env node
// Proef, Marinus 2 dec 2026, bij de Black Friday-pagina: sticker weg (staat al in de uiting), glitches minder goedkoop, nieuwe titel
// met focus op AI-implementatie en bedrijven oprichten (zoals de nieuwe NL-video), en zakelijker opgemaakt. Rood op main, groen erna.
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const gw = fs.readFileSync("proposal/GratisWebsite.tsx", "utf8"), kop = fs.readFileSync("proposal/BlackFridayKop.tsx", "utf8").split("\n").filter((r) => !/^\s*\/\//.test(r)).join("\n"), css = fs.readFileSync("proposal/gratis-website-wit.css", "utf8");
eis(!/GrowthDealSticker/.test(gw), "geen Growth Package Deal-sticker meer in de kop");
eis(!/gw2-free|FREE<\/b>/.test(kop) && !/\.gw2-free/.test(css), "geen FREE FREE FREE-flits meer");
eis(!/feMorphology|data-pix|PIX_STAPPEN/.test(kop + css), "geen pixel-glitch meer");
eis(!/clip-path:inset/.test((css.match(/@keyframes gw2-glitch\{[\s\S]*?\}\}/) || [""])[0]), "glitch zonder verspringende stroken");
eis(/AI-implementatie/.test(kop) && /AI-native bedrijf/.test(kop) && /oprichten/.test(kop), "kop over AI-implementatie en een AI-native bedrijf oprichten");
eis(!/WEBSITEDEMO|REBRANDING|AD CREATIVES|SHOWCASE/.test(kop), "geen schreeuwende kapitalen meer in de koppen");
eis(!/h1\.gw2-held\{[^}]*text-transform:uppercase/.test(css) && !/h2#gw2-showcase-kop\{[^}]*text-transform:uppercase/.test(css), "koppen niet meer in kapitalen");
eis(/aantoonbaar succesvol bedrijf/.test(gw), "uitleg volgt de doelgroep uit de video");
for (const taal of ["en", "de", "fr", "es", "it", "pt", "pl", "da", "sv"]) {
  const w = JSON.parse(fs.readFileSync(`proposal/i18n/${taal}.json`, "utf8"));
  eis(typeof w["AI-implementatie"] === "string" && typeof w["Voor bedrijfseigenaren met een aantoonbaar succesvol bedrijf."] === "string", `${taal}: nieuwe teksten vertaald`);
}
if (fouten.length) { console.log(`\n${fouten.length} rood`); process.exit(1); } else console.log("\nAlles groen");
