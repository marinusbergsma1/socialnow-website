#!/usr/bin/env node
// 3 december 2026 (Marinus): Google toonde voor /team, /producten, /prijzen (= /diensten) en /contact nog de oude
// teksten ("Vind je expert", "software met echte experts", "prijsindicaties", "plan een kennismaking") en pakte als
// snippet zinnen als "SocialNow verbindt klanten en zelfstandige partners". Alles moet de kerntekst volgen
// (KERNTEKST-20261203.md): AI in je bedrijf en nieuwe AI native bedrijven, winstgevend binnen drie maanden.
// Red/green-proef op de build-uitvoer. Eisen:
//   1. de oude snippetzinnen staan nergens in dist/ (html, js, json, txt, xml);
//   2. /team, /producten, /diensten, /contact en /projecten hebben in alle tien talen een eigen titel die niet gelijk
//      is aan de homepagetitel, max 60 tekens, en een beschrijving van max 155 tekens, zonder streepjes;
//   3. de oude titels en beschrijvingen van die pagina's komen niet meer terug;
//   4. favicon.ico bevat 16, 32 en 48 px, elk met egaal zwarte hoeken (geen witte rand);
//   5. /operation-management en /cases zijn geen pagina's (blijven 404), dus geen eigen titel nodig.
// Gebruik: node scripts/proef-seo-subpaginas.mjs [dist]   Exitcode 0 = groen, 1 = rood.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const dist = process.argv[2] || 'dist';
const TALEN = ['en', 'nl', 'de', 'fr', 'es', 'it', 'pt', 'pl', 'sv', 'da'];
const ROUTES = ['/team', '/producten', '/diensten', '/contact', '/projecten'];
const fouten = [];
const fout = (eis, tekst) => fouten.push(`${eis}. ${tekst}`);
const ontsnap = (t) => t.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// 1. oude zinnen nergens in dist
const OUD = [
  /SocialNow verbindt klanten en zelfstandige partners/i,
  /SocialNow connects (customers|clients) and independent partners/i,
  /SocialNow is een bedrijf en partnernetwerk/i,
  /Connect verbindt klanten en zelfstandige ondernemers/i,
  /Connect brings customers and independent entrepreneurs together/i,
  /Wat is SocialNow\?\s*SocialNow is een bedrijf en partnernetwerk/i,
];
function bestanden(map) {
  return readdirSync(map, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? bestanden(join(map, e.name)) : ['.html', '.js', '.json', '.txt', '.xml'].includes(extname(e.name)) ? [join(map, e.name)] : []);
}
const treffers = new Map();
for (const pad of bestanden(dist)) {
  const tekst = readFileSync(pad, 'utf8');
  for (const re of OUD) if (re.test(tekst)) treffers.set(re.source, [...(treffers.get(re.source) || []), pad.slice(dist.length + 1)]);
}
for (const [zin, paden] of treffers) fout(1, `oude zin "${zin.replace(/\\/g, '')}" in ${paden.length} bestand(en), o.a. ${paden.slice(0, 3).join(', ')}`);

// 2 en 3. eigen titels en beschrijvingen
const OUDE_META = [/Vind je expert/i, /Find your expert/i, /software met echte experts/i, /software with real experts/i, /prijsindicaties/i, /price indications/i,
  /plan een kennismaking in Amsterdam/i, /book an introduction in Amsterdam/i, /strategen, developers, designers/i, /Twee producten, één geheel/i,
  /Management en operations, persoonlijke groei/i, /operations, finance, custom OS, groei/i];
const meta = (pad) => {
  if (!existsSync(pad)) return null;
  const html = readFileSync(pad, 'utf8');
  return {
    titel: ontsnap(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '').trim(),
    beschrijving: ontsnap(html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] || '').trim(),
  };
};
for (const taal of TALEN) {
  const map = taal === 'en' ? dist : join(dist, taal);
  const home = meta(join(map, 'index.html'));
  if (!home) { fout(2, `${taal}: geen homepage`); continue; }
  for (const route of ROUTES) {
    const p = meta(join(map, route, 'index.html'));
    const naam = `${taal}${route}`;
    if (!p) { fout(2, `${naam}: geen pagina`); continue; }
    if (!p.titel) fout(2, `${naam}: lege titel`);
    if (p.titel === home.titel) fout(2, `${naam}: titel gelijk aan de homepage ("${p.titel}")`);
    if (p.titel.length > 60) fout(2, `${naam}: titel ${p.titel.length} tekens (max 60): "${p.titel}"`);
    if (!p.beschrijving) fout(2, `${naam}: lege beschrijving`);
    if (p.beschrijving.length > 155) fout(2, `${naam}: beschrijving ${p.beschrijving.length} tekens (max 155)`);
    if (/[–—]/.test(p.titel + p.beschrijving)) fout(2, `${naam}: streepje in titel of beschrijving`);
    for (const re of OUDE_META) if (re.test(`${p.titel} ${p.beschrijving}`)) fout(3, `${naam}: oude tekst (${re.source}): "${p.titel}"`);
  }
}

// 4. favicon.ico: 16, 32 en 48 px, hoeken egaal zwart
{
  const pad = join(dist, 'favicon.ico');
  if (!existsSync(pad)) fout(4, 'favicon.ico ontbreekt');
  else {
    const b = readFileSync(pad), n = b.readUInt16LE(4), maten = [];
    for (let i = 0; i < n; i++) {
      const e = 6 + i * 16, w = b[e] || 256, h = b[e + 1] || 256, grootte = b.readUInt32LE(e + 8), off = b.readUInt32LE(e + 12);
      maten.push(w);
      if (b.readUInt32BE(off) === 0x89504e47) continue; // png-frame: niet nagekeken op pixels
      const kop = b.readUInt32LE(off), bpp = b.readUInt16LE(off + 14);
      if (bpp !== 32) { fout(4, `favicon.ico ${w}px: ${bpp} bits, verwacht 32`); continue; }
      const px = (x, y) => { const i = off + kop + ((h - 1 - y) * w + x) * 4; return [b[i + 2], b[i + 1], b[i], b[i + 3]]; };
      for (const [x, y] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]]) {
        const [r, g, bl, a] = px(x, y);
        if (a !== 255 || r > 2 || g > 2 || bl > 2) { fout(4, `favicon.ico ${w}px: hoek (${x},${y}) is rgba(${r},${g},${bl},${a}), verwacht zwart`); break; }
      }
      if (grootte < kop) fout(4, `favicon.ico ${w}px: frame te klein`);
    }
    for (const m of [16, 32, 48]) if (!maten.includes(m)) fout(4, `favicon.ico mist ${m}px (heeft ${maten.join(', ')})`);
  }
}

// 5. geen losse pagina's voor /operation-management en /cases
for (const taal of TALEN) for (const route of ['/operation-management', '/cases']) {
  if (existsSync(join(taal === 'en' ? dist : join(dist, taal), route, 'index.html'))) fout(5, `${taal}${route}: bestaat als pagina, geef hem een eigen titel`);
}

if (fouten.length) {
  console.log(`ROOD: ${fouten.length} fout(en)`);
  for (const f of fouten) console.log('  ' + f);
  process.exit(1);
}
console.log(`GROEN: oude zinnen nergens in ${dist}; ${TALEN.length * ROUTES.length} subpagina's met eigen titel (max 60) en beschrijving (max 155); favicon.ico 16, 32 en 48 px op zwart.`);
