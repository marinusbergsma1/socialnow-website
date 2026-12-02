#!/usr/bin/env node
// Proef, Marinus 2 dec 2026, bij de tegels 03 Marketing en 04 Management: "Gewoon 3 en 4 omwisselen nu en LIVE ZETTEN!"
// Rood op main, groen na de wijziging.
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const st = fs.readFileSync("proposal/Stappenplan.tsx", "utf8"), pg = fs.readFileSync("proposal/pages.tsx", "utf8");
const lijst = (st.match(/export const STAPPEN = \[([\s\S]*?)\] as const/) || [])[1] || "";
const volgorde = [...lijst.matchAll(/nr: "(\d+)", id: "([\w-]+)"/g)].map((m) => `${m[1]}:${m[2]}`).join(" ");
eis(volgorde === "01:stap-contact 02:stap-website 03:stap-operations 04:stap-marketing 05:stap-os", `tegel 03 is Management, 04 is Marketing (nu: ${volgorde})`);
eis(/Stap 03 · Management en operations/.test(st) && !/Stap 04 · Management/.test(st), "kaartkop Management zegt Stap 03");
eis(/StapKop nr="04" titel="Marketing en advertenties"/.test(pg), "kop boven het marketingblok zegt Stap 04");
for (const taal of ["en", "de", "fr"]) {
  const w = JSON.parse(fs.readFileSync(`proposal/i18n/${taal}.json`, "utf8"));
  eis(typeof w["Stap 03 · Management en operations"] === "string" && /03/.test(w["Stap 03 · Management en operations"]), `${taal}: vertaling Stap 03 · Management`);
}
if (fouten.length) { console.log(`\n${fouten.length} rood`); process.exit(1); } else console.log("\nAlles groen");
