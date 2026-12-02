#!/usr/bin/env node
// Proef, Marinus 1 dec 2026: "Video maken en klaarzetten in de email campagne van Black Friday voor Fabiana en een Engelse
// versie ... voor Rithik." De mails linken naar een eigen speelpagina met de nieuwe Black Friday-story (ELT Live-case).
// Gebruik: node scripts/proef-bf-elt-case-video.mjs [--online]   (rood vóór de wijziging, groen erna)
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const D = "public/video/black-friday";
for (const [l, taal, knop, boek] of [["nl", "nl", "Plan een call", "/afspraak"], ["en", "en", "Plan a call", "/book"]]) {
  // 2 dec: pagina mag een genummerde versie spelen (nl-v43, en-v45); de proef volgt de video en poster uit de pagina
  const pag = `${D}/elt-case${l === "en" ? "-en" : ""}.html`;
  const hp = fs.existsSync(pag) ? fs.readFileSync(pag, "utf8") : "";
  const naam = (hp.match(new RegExp(`socialnow-bf-elt-case-5x4-${l}(-v\\d+)?\\.mp4`)) || [`socialnow-bf-elt-case-5x4-${l}.mp4`])[0];
  const mp4 = `${D}/${naam}`, poster = `${D}/${(hp.match(/poster="\/video\/black-friday\/([^"]+)"/) || [, `socialnow-bf-elt-case-5x4-${l}-poster.jpg`])[1]}`;
  eis(fs.existsSync(mp4) && fs.statSync(mp4).size > 1e6 && fs.statSync(mp4).size < 12e6, `${l}: video staat er (1–12 MB)`);
  eis(fs.existsSync(poster), `${l}: poster staat er`);
  const h = fs.existsSync(pag) ? fs.readFileSync(pag, "utf8") : "";
  eis(h.includes(`lang="${taal}"`) && h.includes(`src="/video/black-friday/${naam}"`) && h.includes("noindex"), `${l}: speelpagina met video, juiste taal, noindex`);
  eis(h.includes(knop) && h.includes(`href="${boek}`), `${l}: knop "${knop}" naar ${boek}`);
}
if (process.argv.includes("--online")) {
  for (const p of ["elt-case.html", "elt-case-en.html", "socialnow-bf-elt-case-5x4-nl.mp4", "socialnow-bf-elt-case-5x4-en.mp4"]) {
    const r = await fetch(`https://socialnow.nl/video/black-friday/${p}`, { headers: { Range: "bytes=0-100" } });
    eis([200, 206].includes(r.status) && (p.endsWith(".mp4") ? r.headers.get("content-type").includes("video/mp4") : r.headers.get("content-type").includes("text/html")), `online: ${p} (${r.status} ${r.headers.get("content-type")})`);
  }
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
