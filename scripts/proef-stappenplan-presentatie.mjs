#!/usr/bin/env node
// Proef, Marinus 7 dec 2026: "het stappenplan uit de presentatie graag ook op de website ipv de stappen die er nu staan."
// Bron: 07_MARKETING/BUSINESSPLAN-6-STAPPEN-20261204/bouw.py, slide "Onze aanpak". Rood op main, groen na de wijziging.
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const st = fs.readFileSync("proposal/Stappenplan.tsx", "utf8"), pg = fs.readFileSync("proposal/pages.tsx", "utf8");
const fw = fs.readFileSync("proposal/FreeWebsite.tsx", "utf8");
const lijst = (st.match(/export const STAPPEN = \[([\s\S]*?)\] as const/) || [])[1] || "";
const titels = [...lijst.matchAll(/titel: "([^"]+)"/g)].map((m) => m[1]);
eis(titels.join(" | ") === "Basis | Scope en plan op maat | Realisatie | Marketing | Opschalen", `vijf stappen uit de presentatie (nu: ${titels.join(" | ")})`);
const regels = ["Merk, design, ad creatives en website in één stijl.", "Met ons team vastleggen wat we bouwen.", "Alle onderdelen verbonden, met AI in het midden.", "Advertenties en opvolging die klanten opleveren.", "Meten, leren en opschalen tot winstgevend."];
eis(regels.every((r) => lijst.includes(r)), "regels per stap gelijk aan de presentatie");
eis(/<span>\{s\.regel\}<\/span>/.test(st), "regel staat zichtbaar in de tegel");
eis(st.includes("In 5 bewezen stappen naar een gezond bedrijf.") && st.includes("Binnen 3 maanden winstgevend."), "kop en intro van de presentatie");
eis(!/Kennismaken|Website en branding|Groei en opschalen|Management en operations/.test(st + fw + pg.match(/<StapKop[^>]*>/g)?.join("")), "oude staptitels weg");
for (const [tekst, waar] of [["Stap 01 · Basis", fw], ["Stap 02 · Scope en plan op maat", st], ["Stap 03 · Realisatie", st], ["Stap 05 · Opschalen", st]]) eis(waar.includes(tekst), `kaartkop "${tekst}"`);
eis(/StapKop nr="04" titel="Marketing"/.test(pg), "kop boven marketing zegt Stap 04 · Marketing");
const nieuw = [...titels, ...regels, "Onze aanpak", "In 5 bewezen stappen naar een gezond bedrijf.", "Eén team dat verantwoordelijk is voor het geheel. Binnen 3 maanden winstgevend.", "Stap 01 · Basis", "Stap 02 · Scope en plan op maat", "Stap 03 · Realisatie", "Stap 05 · Opschalen"];
for (const taal of ["en", "de", "fr", "es", "it", "pt", "pl", "sv", "da"]) {
  const w = JSON.parse(fs.readFileSync(`proposal/i18n/${taal}.json`, "utf8"));
  const mist = nieuw.filter((k) => typeof w[k] !== "string" || !w[k].trim());
  eis(!mist.length, `${taal}: alle nieuwe teksten vertaald${mist.length ? ` (mist ${mist.length})` : ""}`);
}
if (fouten.length) { console.log(`\n${fouten.length} rood`); process.exit(1); } else console.log("\nAlles groen");
