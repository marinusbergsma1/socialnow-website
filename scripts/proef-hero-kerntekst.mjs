// Proef hero volgens de kerntekst (3 december 2026). Rood op origin/main, groen op feat/hero-kerntekst-20261203.
// Marinus keurde de LinkedIn-uitgelichttegel goed: blauw kopje in kapitalen "AI IN YOUR COMPANY · AI NATIVE VENTURES",
// witte kop in twee regels "From idea to a healthy company." / "AI native, profitable within 3 months." met groene slotpunten,
// en daaronder: "We help you implement AI in your current company and set up a new one that is healthy and scalable from day one."
// Daarna (Marinus, 3 december 2026): de opmaak NIET aanpassen. Dus de hero van vóór #303 (tekst links, film rechts,
// grijs kopje met groene stip, oude kopstijl) en alleen de teksten vervangen; de grijze regel "Doelgerichte
// totaaloplossingen..." is weg. Rood op main na #303 (gecentreerd), groen op feat/hero-oude-opmaak-20261203.
// En de in-animatie: per sectie, kort, met de logostrook en de film binnen 1 s in beeld.
// Daarnaast: geen Fincer meer in de gebouwde site, en het blok "Je vraag brengt ons samen" niet meer over
// "branding, content, marketing en software" maar over AI in je bedrijf en nieuwe AI native bedrijven.
// Leest de bouw in dist/, dus eerst npm run build. PLAYWRIGHT_CORE en BROWSER_CHANNEL=chrome zoals de andere proeven.
import { createServer } from "node:http";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const eisen = [];
const eis = (naam, ok) => eisen.push([naam, !!ok]);

const VERWACHT = {
  nl: {
    route: "/nl/", locale: "nl-NL",
    kicker: "AI IN JE BEDRIJF · AI NATIVE VENTURES",
    kop: ["Van idee naar een gezond bedrijf.", "Winstgevend binnen 3 maanden."],
    zin: "Wij helpen je AI te implementeren in je huidige bedrijf en een nieuw bedrijf gezond en schaalbaar op te zetten, vanaf dag één.",
  },
  en: {
    route: "/", locale: "en-GB",
    kicker: "AI IN YOUR COMPANY · AI NATIVE VENTURES",
    kop: ["From idea to a healthy company.", "Profitable within 3 months."],
    zin: "We help you implement AI in your current company and set up a new one that is healthy and scalable from day one.",
  },
};

// 1. BrandConnection: de oude omschrijving is weg in alle tien talen, de nieuwe richting staat er.
const bc = readFileSync("proposal/BrandConnection.tsx", "utf8");
const OUD = [
  "branding, content, marketing en software", "branding, content, marketing and software", "Branding, Content, Marketing und Software",
  "branding, contenu, marketing et logiciels", "branding, contenido, marketing y software", "branding, contenuti, marketing e software",
  "branding, conteúdos, marketing e software", "brandingiem, treściami, marketingiem i oprogramowaniem",
  "varumärke, innehåll, marknadsföring och programvara", "branding, indhold, marketing og software",
];
for (const zin of OUD) eis(`BrandConnection zonder "${zin}"`, !bc.includes(zin));
eis("BrandConnection noemt in alle tien talen AI native", (bc.match(/AI native/g) || []).length >= 10);
eis("BrandConnection NL: AI in je bedrijf en nieuwe AI native bedrijven", bc.includes("SocialNow helpt je AI in je bedrijf te implementeren en nieuwe bedrijven op te richten die AI native werken."));

// 2. Woordenboeken: kopje, kop en zin in alle negen vertaalde talen, zonder streepjes.
const BRON = ["AI IN JE BEDRIJF · AI NATIVE VENTURES", "Van idee naar een gezond bedrijf.", "Winstgevend binnen 3\u00a0maanden.", VERWACHT.nl.zin];
for (const taal of ["en", "de", "fr", "es", "it", "pt", "pl", "sv", "da"]) {
  const w = JSON.parse(readFileSync(`proposal/i18n/${taal}.json`, "utf8"));
  eis(`${taal}: kopje, kop en zin vertaald, kop zonder "AI native", geen streepjes`, BRON.every((k) => typeof w[k] === "string" && !/[—–]/.test(w[k])) && !/AI native/.test(w["Winstgevend binnen 3\u00a0maanden."] || "AI native"));
}

if (!existsSync("dist/nl/index.html")) {
  console.error("Geen dist/nl/index.html: draai eerst npm run build.");
  process.exit(1);
}

// 3. Geen Fincer in de gebouwde HTML.
const htmls = [];
const loop = (d) => { for (const n of readdirSync(d)) { const p = path.join(d, n); if (statSync(p).isDirectory()) loop(p); else if (n.endsWith(".html")) htmls.push(p); } };
loop("dist");
const metFincer = htmls.filter((p) => /fincer/i.test(readFileSync(p, "utf8")));
eis(`geen Fincer in de gebouwde HTML (${htmls.length} pagina's${metFincer.length ? `, nu in ${metFincer.slice(0, 5).join(", ")}` : ""})`, htmls.length > 50 && !metFincer.length);

// 4. In de browser: de hero op 1440 en 375 px, nl en en.
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".otf": "font/otf", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".json": "application/json", ".mp4": "video/mp4" };
const server = createServer((req, res) => {
  let p = path.join("dist", decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (existsSync(p) && statSync(p).isDirectory()) p = path.join(p, "index.html");
  if (!existsSync(p)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright");
const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}) });
const schoon = (s) => (s || "").replace(/\s+/g, " ").trim();
// Effectieve dekking: het element en al zijn ouders samen.
const dekking = (sel) => { let el = document.querySelector(sel); if (!el) return 0; let o = 1; for (; el; el = el.parentElement) o *= +getComputedStyle(el).opacity; return o; };
// Welke in-animatieklassen ooit op een element komen, vanaf het eerste moment.
const volgKlassen = () => {
  window.__ia = new Set();
  new MutationObserver((ms) => { for (const m of ms) for (const c of m.target.classList || []) if (c.startsWith("ia-")) window.__ia.add(c); })
    .observe(document, { attributes: true, attributeFilter: ["class"], subtree: true });
};
try {
  // In-animatie (Marinus, 3 december 2026): "iets te traag", logostrook en film meteen bij het landen, per sectie.
  for (const [taal, v] of Object.entries(VERWACHT)) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: v.locale });
    await context.route("**/*", (route) => (new URL(route.request().url()).origin === base ? route.continue() : route.abort()));
    await context.addInitScript(volgKlassen);
    const page = await context.newPage();
    await page.goto(`${base}${v.route}`, { waitUntil: "load" });
    await page.waitForTimeout(1000);
    const z = await page.evaluate(([f]) => { const d = eval(f); return { kop: d("#sn-blij-kop"), logos: d(".sn-blij .sn-alg-keur"), film: d(".sn-blij .sn-alg-wrap > :nth-child(2)") }; }, [dekking.toString()]);
    eis(`${taal}: kop, logostrook en film zichtbaar binnen 1 s na laden (kop ${z.kop.toFixed(2)}, logo's ${z.logos.toFixed(2)}, film ${z.film.toFixed(2)})`, z.kop > 0.99 && z.logos > 0.99 && z.film > 0.99);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } });
    await page.waitForTimeout(800);
    const klassen = await page.evaluate(() => [...window.__ia]);
    eis(`${taal}: in-animatie per sectie, geen losse tekstregels, beelden of logo's (${klassen.join(", ") || "geen"})`, klassen.includes("ia-sectie") && !klassen.some((c) => /^ia-(tekst|beeld|logo)$/.test(c)));
    await context.close();
  }
  for (const [taal, v] of Object.entries(VERWACHT)) for (const breedte of [1440, 375]) {
    const context = await browser.newContext({ viewport: { width: breedte, height: 900 }, locale: v.locale });
    await context.route("**/*", (route) => (new URL(route.request().url()).origin === base ? route.continue() : route.abort()));
    const page = await context.newPage();
    await page.goto(`${base}${v.route}`);
    await page.waitForSelector("#sn-blij-kop", { timeout: 20000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(3000); // de in-animatie (InAnimatie.tsx) is dan klaar
    const r = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const lijnen = (el) => {
        if (!el) return [];
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const ws = []; let n;
        while ((n = w.nextNode())) { const re = /[^\s\u00a0]+(\u00a0[^\s\u00a0]+)*/g; let m; while ((m = re.exec(n.data))) { const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); const b = rg.getClientRects()[0]; if (b && b.width) ws.push([Math.round(b.top), m[0]]); } }
        const L = []; for (const [t, x] of ws) { const l = L.find((l) => Math.abs(l.t - t) < 6); l ? l.w.push(x) : L.push({ t, w: [x] }); }
        return L.map((l) => l.w.join(" "));
      };
      const kop = q("#sn-blij-kop"), kicker = q(".sn-blij .sn-alg-label"), uitleg = q(".sn-blij .sn-alg-uitleg"), film = q(".sn-blij .sn-alg-wrap > :nth-child(2)");
      const ks = kicker && getComputedStyle(kicker), hs = kop && getComputedStyle(kop);
      const vak = (e) => e && e.getBoundingClientRect();
      return {
        kicker: kicker?.textContent, kickerStip: !!kicker?.querySelector("i"), kickerKleur: ks?.color, kickerFont: ks?.fontFamily, kickerGewicht: ks && +ks.fontWeight,
        kop: kop?.textContent, kopBr: kop ? kop.querySelectorAll("br").length : 0, kopWs: hs && parseFloat(hs.wordSpacing) / parseFloat(hs.fontSize), kopKleur: hs?.color,
        punten: kop ? [...kop.querySelectorAll(".sn-title-dot,.sn-alg-punt")].map((p) => getComputedStyle(p).color) : [],
        sterk: uitleg?.querySelector("strong")?.textContent, uitleg: uitleg?.textContent,
        kolommen: (getComputedStyle(q(".sn-blij .sn-alg-wrap")).gridTemplateColumns || "").split(" ").length,
        uitlijning: [kicker, kop, uitleg].map((e) => e && getComputedStyle(e).textAlign),
        links: [kicker, kop, uitleg, q(".sn-blij .sn-alg-acties")].map((e) => e && Math.round(vak(e).left)),
        tekstRechts: Math.round(vak(q(".sn-blij .sn-alg-tekst"))?.right ?? 9999), film: film && { left: Math.round(vak(film).left), bottom: Math.round(vak(film).bottom) }, kopTop: kop && Math.round(vak(kop).top),
        zicht: kop && kicker && uitleg ? Math.min(...[kop, kicker, uitleg].map((e) => +getComputedStyle(e).opacity)) : 0,
        lijnen: { kicker: lijnen(kicker), kop: lijnen(kop), zin: lijnen(uitleg) },
        sw: document.documentElement.scrollWidth, iw: innerWidth,
      };
    });
    const t = `${taal} ${breedte}px`;
    eis(`${t}: kopje "${v.kicker}" in de oude stijl (grijs, mono, groene stip)`, schoon(r.kicker) === v.kicker && r.kickerStip && r.kickerKleur === "rgb(195, 204, 200)" && r.kickerGewicht >= 700 && /mono/i.test(r.kickerFont || ""));
    eis(`${t}: kop "${v.kop.join(" ")}" in twee zinnen, wit, oude woordafstand (nu ${r.kopWs?.toFixed(2)} em)`, schoon(r.kop) === v.kop.join("") && r.kopBr === 1 && r.kopKleur === "rgb(255, 255, 255)" && r.kopWs < 0.1);
    eis(`${t}: slotpunten groen (#25D366)`, r.punten.length === 2 && r.punten.every((c) => c === "rgb(37, 211, 102)"));
    eis(`${t}: vetgedrukte regel is de nieuwe zin, geen "Doelgerichte totaaloplossingen" meer`, schoon(r.sterk) === v.zin && schoon(r.uitleg) === v.zin);
    eis(`${t}: hero zichtbaar`, r.zicht === 1);
    eis(`${t}: links uitgelijnd op één linkerlijn (${r.links.join(", ")})`, r.uitlijning.every((a) => a === "left" || a === "start") && r.links.every((x) => x !== null && Math.abs(x - r.links[0]) <= 1));
    if (breedte === 1440) eis(`${t}: twee kolommen, tekst links en film rechts (tekst tot ${r.tekstRechts}, film vanaf ${r.film?.left})`, r.kolommen === 2 && r.film && r.tekstRechts <= r.film.left && r.film.left > r.iw * 0.4 && r.kopTop < r.film.bottom);
    const wees = Object.entries(r.lijnen).filter(([, l]) => l.length > 1 && l.at(-1).replace(/[.]/g, " ").trim().split(/\s+/).length < 2).map(([k]) => k);
    eis(`${t}: geen weeswoord${wees.length ? ` (${wees.join(", ")})` : ""}`, r.lijnen.kop.length && !wees.length);
    eis(`${t}: geen zijwaarts scrollen (${r.sw} op ${r.iw})`, r.sw <= r.iw);
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

let fout = 0;
for (const [naam, ok] of eisen) { console.log(`${ok ? "groen" : "ROOD "} ${naam}`); if (!ok) fout++; }
console.log(fout ? `${fout} rood` : "alles groen");
process.exit(fout ? 1 : 0);
