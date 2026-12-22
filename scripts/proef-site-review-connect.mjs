// Proef /connect. Eerst (M10, 5 november 2026) voor de losse pagina in public/connect; sinds 22 december 2026 is /connect een
// gewone pagina van de app in tien talen. Leest dist/, dus eerst npm run build.
import { existsSync, readFileSync } from "node:fs";

if (!existsSync("dist/connect/index.html")) { console.error("Geen dist/connect/index.html: draai eerst npm run build."); process.exit(1); }
const html = readFileSync("dist/connect/index.html", "utf8");
const nl = existsSync("dist/nl/connect/index.html") ? readFileSync("dist/nl/connect/index.html", "utf8") : "";
const kaart = readFileSync("dist/sitemap.xml", "utf8");
const zichtbaar = html.replace(/<!--[\s\S]*?-->|<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "");
const eisen = [
  ["lang is en", /<html lang="en"/.test(html)],
  ["Nederlandse versie op /nl/connect", /<html lang="nl"/.test(nl) && nl.includes("Van opdracht naar akkoord")],
  ["canonical naar https://socialnow.nl/connect", /<link rel="canonical" href="https:\/\/socialnow\.nl\/connect"\s*\/?>/.test(html)],
  ["niet op noindex", !/<meta\s+name="(?:robots|googlebot)"\s+content="[^"]*\b(?:noindex|none)\b/i.test(html)],
  ["staat in de sitemap", kaart.includes("<loc>https://socialnow.nl/connect</loc>")],
  ["sitemap blijft geldige xml (één urlset)", (kaart.match(/<\/urlset>/g) || []).length === 1],
  ["zegt dat Connect op uitnodiging is", /by invitation/.test(zichtbaar)],
  ["zegt dat Connect geen betalingen verwerkt", /does not process payments/.test(zichtbaar)],
  ["geen aankondiging van 15 november", !/November 15|Coming/i.test(zichtbaar)],
  ["geen open marktplaats", !/marketplace/i.test(zichtbaar)],
  ["geen modelnamen", !/\bClaude\b/i.test(zichtbaar)],
];
let fout = 0;
for (const [naam, ok] of eisen) { console.log(`${ok ? "groen" : "ROOD "} ${naam}`); if (!ok) fout++; }
console.log(fout ? `${fout} van ${eisen.length} rood` : `alles groen (${eisen.length} eisen)`);
process.exit(fout ? 1 : 0);
