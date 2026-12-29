// Proef /over-connect (tot 23 december 2026 /connect; daar draait nu Connect zelf). Eerst (M10, 5 november 2026) voor de losse pagina in public/connect; sinds 22 december 2026 is /connect een
// gewone pagina van de app in tien talen. Leest dist/, dus eerst npm run build.
import { existsSync, readFileSync } from "node:fs";

if (!existsSync("dist/over-connect/index.html")) { console.error("Geen dist/over-connect/index.html: draai eerst npm run build."); process.exit(1); }
const html = readFileSync("dist/over-connect/index.html", "utf8");
const nl = existsSync("dist/nl/over-connect/index.html") ? readFileSync("dist/nl/over-connect/index.html", "utf8") : "";
const kaart = readFileSync("dist/sitemap.xml", "utf8");
const zichtbaar = html.replace(/<!--[\s\S]*?-->|<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "");
const eisen = [
  ["lang is en", /<html lang="en"/.test(html)],
  ["Nederlandse versie op /nl/over-connect", /<html lang="nl"/.test(nl) && nl.includes("Van opdracht naar akkoord")],
  ["canonical naar https://socialnow.nl/over-connect", /<link rel="canonical" href="https:\/\/socialnow\.nl\/over-connect"\s*\/?>/.test(html)],
  ["niet op noindex", !/<meta\s+name="(?:robots|googlebot)"\s+content="[^"]*\b(?:noindex|none)\b/i.test(html)],
  ["staat in de sitemap", kaart.includes("<loc>https://socialnow.nl/over-connect</loc>")],
  ["sitemap blijft geldige xml (één urlset)", (kaart.match(/<\/urlset>/g) || []).length === 1],
  ["zegt dat Connect op uitnodiging is", /by invitation/.test(zichtbaar)],
  ["zegt dat Connect geen betalingen verwerkt", /does not process payments/.test(zichtbaar)],
  ["geen aankondiging van 15 november", !/November 15|Coming/i.test(zichtbaar)],
  ["geen open marktplaats", !/marketplace/i.test(zichtbaar)],
  ["knop naar Connect zelf", /<a[^>]+href="\/connect"[^>]*>Open Connect</.test(html) && /<a[^>]+href="\/connect"[^>]*>Open Connect</.test(nl)],
  ["de uitleg staat niet meer ook op /connect", !existsSync("dist/connect/index.html") && !kaart.includes("<loc>https://socialnow.nl/connect</loc>")],
  ["de homepage verwijst met de uitleg naar /over-connect", /href="\/over-connect"[^>]*>Read how Connect works/.test(readFileSync("dist/index.html", "utf8"))],
  ["geen modelnamen", !/\bClaude\b/i.test(zichtbaar)],
];
// 26 december 2026 (Marinus): "kan je de connectpagina op SocialNow.nl door laten linken naar het Connect gedeelte".
const CONNECT = "/connect";
const OPEN = { en: "Open Connect", nl: "Open Connect", de: "Connect öffnen", fr: "Ouvrir Connect", es: "Abrir Connect", it: "Apri Connect", pt: "Abrir o Connect", pl: "Otwórz Connect", sv: "Öppna Connect", da: "Åbn Connect" };
for (const [taal, woord] of Object.entries(OPEN)) {
  const pad = taal === "en" ? "dist/over-connect/index.html" : `dist/${taal}/over-connect/index.html`;
  const pagina = existsSync(pad) ? readFileSync(pad, "utf8") : "";
  eisen.push([`${taal}: knop "${woord}" opent Connect`, new RegExp(`<a[^>]*href="${CONNECT.replaceAll(".", "\\.")}"[^>]*>${woord}</a>`).test(pagina)]);
}
let fout = 0;
for (const [naam, ok] of eisen) { console.log(`${ok ? "groen" : "ROOD "} ${naam}`); if (!ok) fout++; }
console.log(fout ? `${fout} van ${eisen.length} rood` : `alles groen (${eisen.length} eisen)`);
process.exit(fout ? 1 : 0);
