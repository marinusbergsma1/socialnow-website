#!/usr/bin/env node
// Proef, Marinus 7 dec 2026: "zet voor nu alvast die Nederlandse versie online". EN v45 is nog opgenomen op de oude locatie;
// tot EN v46 klaar is speelt de site in elke taal de Nederlandse story v43 (nieuwe locatie).
// Gebruik: node scripts/proef-bf-nl-v43-overal.mjs [--online]   (rood op main, groen op de tak)
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const NL = "/video/black-friday/socialnow-bf-elt-case-5x4-nl-v43.mp4", NLP = "/video/black-friday/socialnow-bf-elt-case-5x4-nl-v43-poster.jpg";
for (const f of ["proposal/HeaderAlgemeen.tsx", "proposal/BlackFridayBlok.tsx"]) {
  const s = fs.readFileSync(f, "utf8");
  eis(!s.includes("en-v45"), `${f}: speelt nergens meer EN v45 (oude locatie)`);
  eis(s.includes(NL) && s.includes(NLP), `${f}: NL v43 en poster staan erin`);
}
eis(fs.existsSync("public" + NL) && fs.existsSync("public" + NLP), "NL v43-bestanden staan in public/");
if (process.argv.includes("--online")) {
  const r = await fetch("https://socialnow.nl/black-friday"); const h = await r.text();
  const js = [...h.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)].map((m) => m[1]);
  let alles = "";
  for (const j of js) alles += await (await fetch("https://socialnow.nl" + j)).text();
  eis(r.status === 200, `online: /black-friday 200 (nu: ${r.status})`);
  eis(!alles.includes("en-v45") && alles.includes("nl-v43.mp4"), "online: bundel speelt NL v43, geen EN v45");
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
