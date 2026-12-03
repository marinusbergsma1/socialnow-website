#!/usr/bin/env node
// Proef, Marinus 3 dec 2026: "zet ook de nieuwe Engelse video overal live" (NL v43, andere talen EN v45) en over het roze
// vlak achter kopwoorden: "Dit effect weghalen." Gebruik: node scripts/proef-bf-en-v45-overal.mjs  (rood op main, groen op de tak)
import fs from "node:fs";
import { execSync } from "node:child_process";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const EN = "/video/black-friday/socialnow-bf-elt-case-5x4-en-v45.mp4", ENP = "/video/black-friday/socialnow-bf-elt-case-5x4-en-v45-poster.jpg";
for (const f of ["proposal/HeaderAlgemeen.tsx", "proposal/BlackFridayBlok.tsx"]) {
  const s = fs.readFileSync(f, "utf8");
  eis(s.includes(EN) && s.includes(ENP) && s.includes("nl-v43.mp4") && /language === "nl"/.test(s), `${f}: NL v43, andere talen EN v45`);
}
eis(fs.readFileSync("public/video/black-friday/elt-case-en.html", "utf8").includes('src="' + EN + '"'), "elt-case-en.html speelt EN v45");
eis(fs.existsSync("public" + EN) && fs.existsSync("public" + ENP), "EN v45-bestanden staan in public/");
const effect = execSync("git grep -n -E 'useSelectie|gw2-held-woord|gw2-muis|--selectie' -- proposal || true").toString().trim();
eis(!effect, `geen roze selectie-effect meer achter kopwoorden${effect ? ":\n" + effect : ""}`);
eis(!/::selection\s*\{[^}]*(#e5397a|#d14a7a|pink)/i.test(fs.readFileSync("index.css", "utf8")), "::selection niet roze");
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
