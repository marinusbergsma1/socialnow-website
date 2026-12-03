#!/usr/bin/env node
// Proef, Marinus 3 dec 2026 (boos): op de homepage-speler, tab Black Friday Deal, speelde nog de oude film met de AI-robots.
// Overal waar een NL-Black Friday-film staat moet v43 spelen, met een nieuwe bestandsnaam (geen oude cache).
// Gebruik: node scripts/proef-bf-video-v43-overal.mjs [--online]   (rood op main, groen op de tak)
import fs from "node:fs";
import { execSync } from "node:child_process";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const V43 = "/video/black-friday/socialnow-bf-elt-case-5x4-nl-v43.mp4", P43 = "/video/black-friday/socialnow-bf-elt-case-5x4-nl-v43-poster.jpg";
const oud = execSync("git grep -n -E 'socialnow-black-friday-(5x4-nl|thumbnail)\\.(mp4|jpg)' -- proposal public src || true").toString().trim();
eis(!oud, `nergens meer de oude NL-film of oude thumbnail${oud ? ":\n" + oud : ""}`);
for (const f of ["proposal/HeaderAlgemeen.tsx", "proposal/BlackFridayBlok.tsx"]) {
  const s = fs.readFileSync(f, "utf8");
  eis(s.includes(V43) && s.includes(P43), `${f}: v43-film en v43-poster`);
}
eis(fs.existsSync("public" + V43) && fs.existsSync("public" + P43), "v43-bestanden staan in public/");
if (process.argv.includes("--online")) {
  for (const p of ["/nl/", "/", "/nl/black-friday", "/en/"]) {
    const h = await (await fetch("https://socialnow.nl" + p, { headers: { "cache-control": "no-cache" } })).text();
    const js = [...h.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map((m) => m[1]);
    let alles = h;
    for (const j of js) alles += await (await fetch("https://socialnow.nl" + j)).text();
    eis(alles.includes("nl-v43.mp4") && !/socialnow-black-friday-5x4-nl\.mp4/.test(alles), `online ${p}: v43, geen oude film`);
  }
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
