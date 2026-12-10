#!/usr/bin/env node
// Proef, Marinus 10 dec 2026: "Er is slecht in geknipt. Een beeld van een oudere video staat er nog in en ik zeg 2x een zin ... pas nu aan en zet live!"
// EN v47: valse start in het slot eruit, oude take niet meer in beeld (ads tot de las). NL blijft v43. Ook elt-case-en.html.
// Gebruik: node scripts/proef-bf-en-v47.mjs [--online]   (rood op main, groen op de tak)
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const D = "/video/black-friday/socialnow-bf-elt-case-5x4-";
const EN = D + "en-v47.mp4", ENP = D + "en-v47-poster.jpg", NL = D + "nl-v43.mp4";
const regel = (s, naam) => (s.match(new RegExp(`const ${naam}(?::\\s*string)?\\s*=\\s*"([^"]+)"`)) || [])[1];
const b = fs.readFileSync("proposal/BlackFridayBlok.tsx", "utf8"), h = fs.readFileSync("proposal/HeaderAlgemeen.tsx", "utf8");
eis(regel(b, "FILM_EN") === EN && regel(b, "POSTER_EN") === ENP, "BlackFridayBlok: Engels speelt EN v47 + poster");
eis(regel(h, "DEAL_FILM_EN") === EN && regel(h, "DEAL_POSTER_EN") === ENP, "HeaderAlgemeen: Engels speelt EN v47 + poster");
eis(regel(b, "FILM") === NL && regel(h, "DEAL_FILM_5X4") === NL, "Nederlands blijft NL v43");
eis(![b, h].some((s) => s.includes("en-v45") || s.includes("en-v46")), "nergens meer EN v45 of v46 (v46 had dubbele zin en oud shot)");
const p = fs.readFileSync("public/video/black-friday/elt-case-en.html", "utf8");
eis(p.includes(`src="${EN}"`) && p.includes(`poster="${ENP}"`) && !p.includes("en-v46.mp4"), "elt-case-en.html speelt EN v47");
const mb = fs.existsSync("public" + EN) ? fs.statSync("public" + EN).size / 1e6 : 0;
eis(mb > 1 && mb < 12 && fs.existsSync("public" + ENP), `EN v47-bestand staat erin en is < 12 MB (nu ${mb.toFixed(1)} MB)`);
if (process.argv.includes("--online")) {
  const r = await fetch("https://socialnow.nl/black-friday"); const html = await r.text();
  let alles = "";
  for (const m of html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)) alles += await (await fetch("https://socialnow.nl" + m[1])).text();
  eis(r.status === 200 && alles.includes("en-v47.mp4") && alles.includes("nl-v43.mp4") && !alles.includes("en-v46"), "online: bundel speelt EN v47 en NL v43");
  const v = await fetch("https://socialnow.nl" + EN, { method: "HEAD" });
  eis(v.status === 200 && (v.headers.get("content-type") || "").includes("video"), `online: EN v47-film bereikbaar (${v.status})`);
  const pe = await (await fetch("https://socialnow.nl/video/black-friday/elt-case-en.html")).text();
  eis(pe.includes(EN), "online: elt-case-en.html speelt EN v47");
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
