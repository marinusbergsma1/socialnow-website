#!/usr/bin/env node
// 3 december 2026 (seo-techniek): red/green-proef voor de technische SEO van socialnow.nl.
// Leest alleen de build-uitvoer (na `npm run build`) en vercel.json. Vier eisen, elk met eigen regels:
//   A. favicon en app-iconen: beeldmerk op egaal zwart, vierkant, ondoorzichtig, minimaal 48x48 voor Google;
//   B. elke indexeerbare pagina een eigen titel en beschrijving per taal, niet de oude algemene zin, geen streepjes,
//      geen modelnamen, Odoo nooit "AI-based";
//   C. JSON-LD: Organization en ProfessionalService met adres in Amsterdam en sameAs, nergens eigen reviewsterren;
//   D. sitemap, robots, canonical en hreflang: alleen indexeerbare, zelf-canonieke pagina's met tien talen plus
//      x-default; doorverwijzingen (zoals /gratis-website) staan niet in de sitemap; concept- en klantroutes noindex;
//   E. kerntekst van Marinus (3 december 2026, KERNTEKST-20261203.md): homepage en Organization volgen de openingszin,
//      het OS heet voluit SocialNow Operation and Management System, belofte drie maanden, geen Fincer, oude richting weg.
// Gebruik: node scripts/proef-seo-techniek.mjs [dist] [vercel.json]
// Exitcode 0 = groen, 1 = rood (elke fout op een eigen regel).
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';

const dist = process.argv[2] || 'dist';
const vercelPad = process.argv[3] || 'vercel.json';
const BASE = 'https://socialnow.nl';
const TALEN = ['en', 'nl', 'de', 'fr', 'es', 'it', 'pt', 'pl', 'sv', 'da'];
const fouten = { A: [], B: [], C: [], D: [], E: [] };
const fout = (eis, tekst) => fouten[eis].push(tekst);
const lees = (pad) => readFileSync(pad, 'utf8');
const ontsnap = (t) => t.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// ---------- A. iconen ---------------------------------------------------------------------------------------------
function png(pad) {
  const buf = readFileSync(pad);
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('geen png');
  let pos = 8, breedte, hoogte, diepte, type, interlace; const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos), soort = buf.toString('ascii', pos + 4, pos + 8), data = buf.subarray(pos + 8, pos + 8 + len);
    if (soort === 'IHDR') { breedte = data.readUInt32BE(0); hoogte = data.readUInt32BE(4); diepte = data[8]; type = data[9]; interlace = data[12]; }
    if (soort === 'IDAT') idat.push(data);
    pos += 12 + len;
  }
  const kanalen = { 0: 1, 2: 3, 4: 2, 6: 4 }[type];
  if (diepte !== 8 || !kanalen || interlace) return { breedte, hoogte, pixel: null, type };
  const ruw = inflateSync(Buffer.concat(idat)), rij = breedte * kanalen, uit = Buffer.alloc(rij * hoogte);
  for (let y = 0; y < hoogte; y++) {
    const f = ruw[y * (rij + 1)], bron = ruw.subarray(y * (rij + 1) + 1, (y + 1) * (rij + 1));
    for (let x = 0; x < rij; x++) {
      const a = x >= kanalen ? uit[y * rij + x - kanalen] : 0, b = y ? uit[(y - 1) * rij + x] : 0, c = x >= kanalen && y ? uit[(y - 1) * rij + x - kanalen] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      const voorspel = [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f];
      uit[y * rij + x] = (bron[x] + voorspel) & 255;
    }
  }
  const pixel = (x, y) => {
    const i = y * rij + x * kanalen, v = [...uit.subarray(i, i + kanalen)];
    return kanalen === 4 ? v : kanalen === 3 ? [...v, 255] : kanalen === 2 ? [v[0], v[0], v[0], v[1]] : [v[0], v[0], v[0], 255];
  };
  return { breedte, hoogte, pixel, type };
}
const ICONEN = [['favicon.png', 192], ['favicon-96.png', 96], ['favicon-32.png', 32], ['favicon-16.png', 16], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512], ['icon-maskable-512.png', 512]];
for (const [naam, maat] of ICONEN) {
  const pad = join(dist, naam);
  if (!existsSync(pad)) { fout('A', `${naam}: ontbreekt`); continue; }
  try {
    const { breedte, hoogte, pixel } = png(pad);
    if (breedte !== maat || hoogte !== maat) fout('A', `${naam}: ${breedte}x${hoogte}, verwacht vierkant ${maat}x${maat}`);
    if (!pixel) { fout('A', `${naam}: onleesbare png`); continue; }
    // Egaal zwart vlak: de vier hoeken en de middens van de randen zijn ondoorzichtig #000.
    const m = breedte - 1, h = Math.floor(m / 2);
    for (const [x, y] of [[0, 0], [m, 0], [0, m], [m, m], [h, 0], [0, h], [m, h], [h, m]]) {
      const [r, g, b, a] = pixel(x, y);
      if (a !== 255 || r > 2 || g > 2 || b > 2) { fout('A', `${naam}: rand (${x},${y}) is rgba(${r},${g},${b},${a}), verwacht ondoorzichtig #000`); break; }
    }
    // En er staat wel een beeldmerk op: in het midden zit kleur.
    let kleur = 0;
    for (let y = 0; y < hoogte; y += Math.max(1, hoogte >> 4)) for (let x = 0; x < breedte; x += Math.max(1, breedte >> 4)) { const [r, g, b] = pixel(x, y); if (r + g + b > 120) kleur++; }
    if (!kleur) fout('A', `${naam}: geen beeldmerk zichtbaar`);
  } catch (e) { fout('A', `${naam}: ${e.message}`); }
}
{
  const pad = join(dist, 'favicon.ico');
  if (!existsSync(pad)) fout('A', 'favicon.ico: ontbreekt');
  else {
    const b = readFileSync(pad), n = b.readUInt16LE(4), maten = [];
    for (let i = 0; i < n; i++) maten.push(b[6 + i * 16] || 256);
    if (!maten.includes(48)) fout('A', `favicon.ico: maten ${maten.join(', ')}, Google wil minimaal 48x48`);
  }
  const html = lees(join(dist, 'index.html'));
  const iconen = [...html.matchAll(/<link\s+rel="(?:shortcut )?icon"[^>]*>/g)].map((m) => m[0]);
  if (!iconen.some((l) => /sizes="(48x48|96x96|192x192)"/.test(l) && /href="\/favicon(\.ico|\.png|-96\.png)"/.test(l)) || !iconen.some((l) => /favicon\.ico"/.test(l) && /sizes="48x48"/.test(l)))
    fout('A', 'index.html: geen <link rel="icon" href="/favicon.ico" sizes="48x48"> op een vaste URL');
  const manifest = JSON.parse(lees(join(dist, 'manifest.json')));
  for (const i of manifest.icons || []) if (!existsSync(join(dist, i.src))) fout('A', `manifest.json: ${i.src} ontbreekt`);
  if (manifest.background_color !== '#000000') fout('A', 'manifest.json: background_color is niet #000000');
}

// ---------- pagina's verzamelen ----------------------------------------------------------------------------------
function htmlBestanden(map, rel = '') {
  return readdirSync(join(map, rel), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? htmlBestanden(map, join(rel, e.name)) : e.name === 'index.html' ? [rel] : []);
}
const paginas = htmlBestanden(dist).map((rel) => {
  const html = lees(join(dist, rel, 'index.html'));
  const stukken = rel.split('/').filter(Boolean);
  const taal = TALEN.includes(stukken[0]) && stukken[0] !== 'en' ? stukken.shift() : 'en';
  return {
    rel, taal, route: '/' + stukken.join('/'), html,
    noindex: /name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html),
    titel: ontsnap(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '').trim(),
    beschrijving: ontsnap(html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] || '').trim(),
    canonical: html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1],
  };
});
const kaart = lees(join(dist, 'sitemap.xml'));
if (/\/vacatures\b/.test(kaart)) fout('B', 'Vacatures staan nog in de sitemap');
for (const p of paginas) {
  if (p.route === '/vacatures' || /href=["'](?:\/[a-z]{2})?\/vacatures\b|"@type"\s*:\s*"JobPosting"/i.test(p.html)) {
    fout('B', `${p.rel || '/'}: vacaturepagina, vacaturelink of JobPosting gevonden`);
  }
}
const inKaart = [...kaart.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/\/$/, '') || BASE);
const indexeerbaar = paginas.filter((p) => !p.noindex && inKaart.includes(`${BASE}${p.taal === 'en' ? '' : '/' + p.taal}${p.route === '/' ? '' : p.route}`.replace(/\/$/, '') || BASE));

// ---------- B. titels en beschrijvingen --------------------------------------------------------------------------
const OUDE_ZINNEN = [/verbindt klanten en zelfstandige (partners|ondernemers)/i, /brings customers and independent entrepreneurs together/i, /GRATIS tot 10 GB/, /Coming November 15th/i];
const VERBODEN = [[/[–—]|\s-\s/, 'streepje'], [/\b(Claude|Anthropic|ChatGPT|GPT-?\d|OpenAI|Gemini|Llama|Mistral)\b/i, 'modelnaam'], [/Odoo[^.|]{0,40}\bAI[- ]?(based|gestuurd)/i, 'Odoo als AI-based'], [/→/, 'pijl']];
// Kernroutes: hier moet de tekst passen bij wat de pagina laat zien. Zaak- en blogpagina's hebben al eigen teksten.
const KERN = ['/', '/producten', '/het-os', '/team', '/diensten', '/contact', '/projecten', '/black-friday', '/gratis-os-demo', '/security', '/blog', '/veiligheid'];
for (const taal of TALEN) {
  const groep = indexeerbaar.filter((p) => p.taal === taal);
  for (const [veld, naam] of [['titel', 'titel'], ['beschrijving', 'beschrijving']]) {
    const gezien = new Map();
    for (const p of groep) {
      if (!p[veld]) { fout('B', `${p.rel || '/'}: lege ${naam}`); continue; }
      if (gezien.has(p[veld])) fout('B', `${taal}: ${naam} van ${p.route} is gelijk aan die van ${gezien.get(p[veld])}: "${p[veld].slice(0, 70)}"`);
      else gezien.set(p[veld], p.route);
    }
  }
  for (const p of groep.filter((p) => KERN.includes(p.route))) {
    const tekst = `${p.titel} ${p.beschrijving}`;
    for (const oud of OUDE_ZINNEN) if (oud.test(tekst)) fout('B', `${taal}${p.route}: oude algemene tekst (${oud.source.slice(0, 40)})`);
    for (const [regel, naam] of VERBODEN) if (regel.test(tekst.replace(/ \| SocialNow/g, ''))) fout('B', `${taal}${p.route}: ${naam} in titel of beschrijving`);
    if (!/SocialNow/.test(p.titel)) fout('B', `${taal}${p.route}: titel noemt SocialNow niet`);
  }
  for (const route of KERN) if (!groep.some((p) => p.route === route)) fout('B', `${taal}${route}: geen indexeerbare pagina`);
}

// ---------- C. JSON-LD -------------------------------------------------------------------------------------------
const knopen = (html) => [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
  try { const d = JSON.parse(m[1]); return (Array.isArray(d) ? d : [d]).flatMap((x) => x['@graph'] || [x]); } catch { return [{ kapot: true }]; }
});
const sterren = (x) => JSON.stringify(x).match(/"(aggregateRating|reviewRating|AggregateRating)"/);
for (const p of indexeerbaar) {
  const n = knopen(p.html);
  if (n.some((x) => x.kapot)) fout('C', `${p.rel || '/'}: ongeldige JSON-LD`);
  if (n.some(sterren)) fout('C', `${p.rel || '/'}: eigen reviewsterren (aggregateRating) in JSON-LD`);
}
for (const taal of TALEN) for (const route of ['/', '/contact']) {
  const p = indexeerbaar.find((x) => x.taal === taal && x.route === route);
  if (!p) continue;
  const n = knopen(p.html);
  const org = n.find((x) => x['@type'] === 'Organization');
  const lokaal = n.find((x) => ['ProfessionalService', 'LocalBusiness'].includes(x['@type']));
  for (const [knoop, naam] of [[org, 'Organization'], [lokaal, 'ProfessionalService']]) {
    if (!knoop) { fout('C', `${taal}${route}: geen ${naam}`); continue; }
    if (knoop.name !== 'SocialNow') fout('C', `${taal}${route}: ${naam} zonder naam SocialNow`);
    if (!knoop.logo) fout('C', `${taal}${route}: ${naam} zonder logo`);
    const a = knoop.address || {};
    if (a.addressLocality !== 'Amsterdam' || !/Amstelstraat 43G/.test(a.streetAddress || '') || !/1017\s?DA/.test(a.postalCode || '') || a.addressCountry !== 'NL') fout('C', `${taal}${route}: ${naam} zonder volledig adres in Amsterdam`);
    if (!Array.isArray(knoop.sameAs) || !knoop.sameAs.length) fout('C', `${taal}${route}: ${naam} zonder sameAs`);
  }
}

// ---------- D. sitemap, robots, canonical, hreflang, noindex ----------------------------------------------------
const robots = lees(join(dist, 'robots.txt'));
if (!/Sitemap:\s*https:\/\/socialnow\.nl\/sitemap\.xml/.test(robots)) fout('D', 'robots.txt: geen Sitemap-regel');
if (/^Disallow:\s*\/\s*$/m.test(robots)) fout('D', 'robots.txt: blokkeert de hele site');
const vercel = JSON.parse(lees(vercelPad));
const doorverwezen = (vercel.redirects || []).filter((r) => !r.has).map((r) => r.source);
for (const bron of ['/gratis-website', '/prijzen']) {
  if (!doorverwezen.includes(bron)) fout('D', `vercel.json: ${bron} verwijst niet door`);
  if (inKaart.some((u) => u.endsWith(bron))) fout('D', `sitemap: ${bron} is een doorverwijzing en hoort er niet in (${inKaart.filter((u) => u.endsWith(bron)).length} keer)`);
}
if (new Set(inKaart).size !== inKaart.length) fout('D', 'sitemap: dubbele urls');
for (const url of inKaart) {
  const pad = url.replace(BASE, '') || '/';
  const bestand = join(dist, pad, 'index.html');
  if (!existsSync(bestand)) { fout('D', `sitemap: ${pad} heeft geen pagina`); continue; }
  const p = paginas.find((x) => join(dist, x.rel, 'index.html') === bestand);
  if (p.noindex) { fout('D', `sitemap: ${pad} staat erin maar is noindex`); continue; }
  if ((p.canonical || '').replace(/\/$/, '') !== url.replace(/\/$/, '')) fout('D', `${pad}: canonical ${p.canonical} is niet zelf-canoniek`);
  if (pad === '/connect') continue; // losse pagina zonder taalversies
  const route = TALEN.includes(pad.split('/')[1]) ? '/' + pad.split('/').slice(2).join('/') : pad;
  for (const t of [...TALEN, 'x-default']) {
    const doel = `${BASE}${t === 'en' || t === 'x-default' ? '' : '/' + t}${route === '/' ? (t === 'en' || t === 'x-default' ? '/' : '') : route}`;
    const m = p.html.match(new RegExp(`<link rel="alternate" hreflang="${t}" href="([^"]+)"`));
    if (!m || m[1].replace(/\/$/, '') !== doel.replace(/\/$/, '')) { fout('D', `${pad}: hreflang ${t} ontbreekt of wijst niet naar ${doel}`); break; }
  }
}
for (const p of paginas) if (/^\/(voorstel|antwoord-aanvragen)(\/|$)/.test(p.route) && !p.noindex) fout('D', `${p.rel}: concept- of klantroute zonder noindex`);

// ---------- E. kerntekst ------------------------------------------------------------------------------------------
const KERN_EN = 'In 3 months, AI becomes part of how you run and grow your business. We handle branding, websites, marketing and automation in one custom AI system that runs locally.';
const KERN_NL = 'Binnen 3 maanden is AI onderdeel van hoe je je bedrijf runt en laat groeien. We verzorgen je branding, website, marketing en automatisering met één lokaal AI-systeem op maat.';
const KOP = { en: 'SocialNow Amsterdam | AI and Growth Partner', nl: 'SocialNow Amsterdam | Partner voor AI en groei' };
for (const [taal, zin] of [['en', KERN_EN], ['nl', KERN_NL]]) {
  const p = indexeerbaar.find((x) => x.taal === taal && x.route === '/');
  if (!p) { fout('E', `${taal}/: geen homepage`); continue; }
  if (p.titel !== KOP[taal]) fout('E', `${taal}/: titel is "${p.titel}", verwacht "${KOP[taal]}"`);
  if (p.beschrijving !== zin) fout('E', `${taal}/: beschrijving is niet de openingszin van de kerntekst`);
  const org = knopen(p.html).find((x) => x['@type'] === 'Organization');
  if (!org || !(org.description || '').startsWith(zin)) fout('E', `${taal}/: Organization-omschrijving begint niet met de kerntekst`);
}
for (const p of indexeerbaar.filter((x) => KERN.includes(x.route))) {
  const tekst = `${p.titel} ${p.beschrijving}`;
  // Fincer: titel, beschrijving en de Organization van SocialNow zelf. De partnertegel op /team (zichtbaar en als
  // eigen Organization-knoop uit partner-entities.mjs) valt buiten deze PR en staat als open punt in de beschrijving.
  const eigenOrg = knopen(p.html).find((x) => x['@id'] === 'https://socialnow.nl/#organization');
  if (/Fincer/i.test(tekst + JSON.stringify(eigenOrg || {}))) fout('E', `${p.taal}${p.route}: noemt Fincer`);
  if (/\b(one|a|één|een|ein|un|una|um|jeden|en|ét)\s+(month|maand|Monat|mois|mes|mese|mês|miesiąc|månad|måned)\b/i.test(tekst)) fout('E', `${p.taal}${p.route}: belofte van een maand in plaats van drie maanden`);
  if (p.route === '/' && /growth, websites|groei, websites|branding, content, marketing/i.test(tekst)) fout('E', `${p.taal}/: oude richting in titel of beschrijving`);
  if (p.route === '/het-os' && !p.titel.includes('SocialNow Operation and Management System')) fout('E', `${p.taal}/het-os: titel zonder SocialNow Operation and Management System`);
}

// ---------- uitslag -----------------------------------------------------------------------------------------------
const namen = { A: 'favicon en app-iconen', B: 'titels en beschrijvingen', C: 'JSON-LD', D: 'sitemap, robots, canonical, hreflang', E: 'kerntekst' };
let totaal = 0;
for (const eis of Object.keys(fouten)) {
  const lijst = fouten[eis]; totaal += lijst.length;
  console.log(`${lijst.length ? 'ROOD ' : 'GROEN'} ${eis}. ${namen[eis]}: ${lijst.length} fouten`);
  for (const r of lijst.slice(0, 12)) console.log(`      ${r}`);
  if (lijst.length > 12) console.log(`      … en nog ${lijst.length - 12}`);
}
console.log(`[proef-seo-techniek] ${indexeerbaar.length} indexeerbare pagina's, ${inKaart.length} urls in de sitemap, ${totaal} fouten`);
process.exit(totaal ? 1 : 0);
