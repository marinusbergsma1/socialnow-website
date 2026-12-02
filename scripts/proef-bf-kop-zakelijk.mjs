#!/usr/bin/env node
// Proef, Marinus 2 dec 2026 over de kop op /black-friday: "De letters toch meer gewoon zakelijk zoals hier [homepage-hero]
// misschien iets meer bold of met die effecten en van links naar rechts infaden maar dit ziet er niet uit."
// Gebruik: node scripts/proef-bf-kop-zakelijk.mjs [--online]  (rood op main, groen op de tak)
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const tsx = fs.readFileSync("proposal/BlackFridayKop.tsx", "utf8");
const kop = tsx.slice(tsx.indexOf("export default function BlackFridayKop"), tsx.indexOf("export function ShowcaseKop"));
const css = fs.readFileSync("proposal/gratis-website-wit.css", "utf8");
const regel = (css.match(/h1\.gw2-held\{[^}]*\}/) || [""])[0];
eis(!/useSelectie|useGlitch|gw2-muis|gw2-held-woord/.test(kop), "kop: geen selectiecursor, geen gekleurd (roze) selectievlak, geen glitch");
const woorden = [...kop.matchAll(/<W i=\{\d+\}>([^<]+)<\/W>/g)].map((m) => m[1]);
eis(woorden.length >= 5 && /split\(\/\\s\+\/\)/.test(kop) && /className = "gw2-bw"/.test(kop), `kop: elk woord infaden apart, ook na vertaling (${woorden.join("|")})`);
eis(/Groeien met AI-implementatie/.test(woorden.join(" ")) && /Of een AI-native bedrijf oprichten/.test(woorden.join(" ")), "kop: tekst ongewijzigd");
eis((kop.match(/className="sn-alg-punt"/g) || []).length === 2, "kop: twee groene slotpunten");
eis(/font-weight:700/.test(regel) && /line-height:1\.0[0-9]/.test(regel) && /letter-spacing:0/.test(regel) && /word-spacing:\.2[4-9]em/.test(regel), "stijl: zakelijk als de hero, iets bolder (700), strakke regelafstand, geen letters tegen elkaar");
eis(/@keyframes gw2-kop-links\{from\{[^}]*translateX\(-/.test(css) && /\.gw2-bw\{[^}]*gw2-kop-links/.test(css) && /blur\(/.test(css), "animatie: van links naar rechts infaden met blur");
eis(/prefers-reduced-motion:reduce\)\{\.gw2-bw\{animation:none/.test(css), "reduced motion: geen animatie");
if (process.argv.includes("--online")) {
  const h = await (await fetch("https://socialnow.nl/nl/black-friday", { headers: { "cache-control": "no-cache" } })).text();
  eis(/gw2-kop/.test(h) && !/gw2-muis/.test(h.slice(h.indexOf('id="gw2-kop"'), h.indexOf('id="gw2-kop"') + 3000)), "online: nieuwe kop zonder cursor");
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);
