#!/usr/bin/env node
// Proef, Marinus 7 dec 2026: "Ja, zet live". EN v46 (nieuwe locatie, begin gelijk aan NL v43) speelt in het Engels;
// NL blijft v43. Ook de EN-speelpagina voor de outreachmails (elt-case-en.html).
// Gebruik: node scripts/proef-bf-en-v46.mjs [--online]   (rood op main, groen op de tak)
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const D = "/video/black-friday/socialnow-bf-elt-case-5x4-";
const EN = D + "en-v46.mp4", ENP = D + "en-v46-poster.jpg", NL = D + "nl-v43.mp4";
const regel = (s, naam) => (s.match(new RegExp(`const ${naam}(?::\\s*string)?\\s*=\\s*"([^"]+)"`)) || [])[1];
const b = fs.readFileSync("proposal/BlackFridayBlok.tsx", "utf8"), h = fs.readFileSync("proposal/HeaderAlgemeen.tsx", "utf8");
eis(regel(b, "FILM_EN") === EN && regel(b, "POSTER_EN") === ENP, "BlackFridayBlok: Engels speelt EN v46 + poster");
eis(regel(h, "DEAL_FILM_EN") === EN && regel(h, "DEAL_POSTER_EN") === ENP, "HeaderAlgemeen: Engels speelt EN v46 + poster");
eis(regel(b, "FILM") === NL && regel(h, "DEAL_FILM_5X4") === NL, "Nederlands blijft NL v43");
eis(![b, h].some((s) => s.includes("en-v45")), "nergens meer EN v45 (oude locatie)");
const p = fs.readFileSync("public/video/black-friday/elt-case-en.html", "utf8");
eis(p.includes(`src="${EN}"`) && p.includes(`poster="${ENP}"`) && !p.includes("en-v45.mp4"), "elt-case-en.html speelt EN v46");
const mb = fs.existsSync("public" + EN) ? fs.statSync("public" + EN).size / 1e6 : 0;
eis(mb > 1 && mb < 12 && fs.existsSync("public" + ENP), `EN v46-bestand staat erin en is < 12 MB (nu ${mb.toFixed(1)} MB)`);
if (process.argv.includes("--online")) {
  const r = await fetch("https://socialnow.nl/black-friday"); const html = await r.text();
  let alles = "";
  for (const m of html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)) alles += await (await fetch("https://socialnow.nl" + m[1])).text();
  eis(r.status === 200 && alles.includes("en-v46.mp4") && alles.includes("nl-v43.mp4") && !alles.includes("en-v45"), "online: bundel speelt EN v46 en NL v43");
  const v = await fetch("https://socialnow.nl" + EN, { method: "HEAD" });
  eis(v.status === 200 && (v.headers.get("content-type") || "").includes("video"), `online: EN v46-film bereikbaar (${v.status})`);
  const pe = await (await fetch("https://socialnow.nl/video/black-friday/elt-case-en.html")).text();
  eis(pe.includes(EN), "online: elt-case-en.html speelt EN v46");
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
