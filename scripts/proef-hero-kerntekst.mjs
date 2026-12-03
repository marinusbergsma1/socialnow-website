// Proef hero volgens de kerntekst (3 december 2026). Rood op origin/main, groen op feat/hero-kerntekst-20261203.
// Marinus keurde de LinkedIn-uitgelichttegel goed: blauw kopje in kapitalen "AI IN YOUR COMPANY · AI NATIVE VENTURES",
// witte kop in twee regels "From idea to a healthy company." / "AI native, profitable within 3 months." met groene slotpunten,
// en daaronder: "We help you implement AI in your current company and set up a new one that is healthy and scalable from day one."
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
    kop: ["Van idee naar een gezond bedrijf.", "AI native, winstgevend binnen 3 maanden."],
    zin: "Wij helpen je AI te implementeren in je huidige bedrijf en een nieuw bedrijf gezond en schaalbaar op te zetten, vanaf dag één.",
  },
  en: {
    route: "/", locale: "en-GB",
    kicker: "AI IN YOUR COMPANY · AI NATIVE VENTURES",
    kop: ["From idea to a healthy company.", "AI native, profitable within 3 months."],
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
const BRON = ["AI IN JE BEDRIJF ·", "Van idee naar een gezond bedrijf", "AI native, winstgevend binnen 3 maanden", VERWACHT.nl.zin];
for (const taal of ["en", "de", "fr", "es", "it", "pt", "pl", "sv", "da"]) {
  const w = JSON.parse(readFileSync(`proposal/i18n/${taal}.json`, "utf8"));
  eis(`${taal}: kopje, kop en zin vertaald, "AI native" blijft staan, geen streepjes`, BRON.every((k) => typeof w[k] === "string" && !/[—–]/.test(w[k])) && /AI native/.test(w["AI native, winstgevend binnen 3 maanden"] || ""));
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
try {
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
        while ((n = w.nextNode())) { const re = /\S+/g; let m; while ((m = re.exec(n.data))) { const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); const b = rg.getClientRects()[0]; if (b && b.width) ws.push([Math.round(b.top), m[0]]); } }
        const L = []; for (const [t, x] of ws) { const l = L.find((l) => Math.abs(l.t - t) < 6); l ? l.w.push(x) : L.push({ t, w: [x] }); }
        return L.map((l) => l.w.join(" "));
      };
      const kop = q("#sn-blij-kop"), kicker = q(".sn-kern-kicker"), zin = q(".sn-kern-zin");
      const regels = kop ? [...kop.querySelectorAll(".sn-kern-regel")] : [];
      const punten = kop ? [...kop.querySelectorAll(".sn-alg-punt")].map((p) => getComputedStyle(p).color) : [];
      const ks = kicker ? getComputedStyle(kicker) : null;
      return {
        kicker: kicker?.textContent, regels: regels.map((e) => e.textContent), zin: zin?.textContent,
        kopKleur: kop && getComputedStyle(kop).color, regelKleur: regels.map((e) => getComputedStyle(e).color), punten,
        kickerKleur: ks?.color, kickerLs: ks && parseFloat(ks.letterSpacing) / parseFloat(ks.fontSize), kickerWs: ks && parseFloat(ks.wordSpacing) / parseFloat(ks.fontSize), kickerTt: ks?.textTransform,
        zicht: kop && kicker && zin ? Math.min(...[kop, kicker, zin].map((e) => +getComputedStyle(e).opacity)) : 0,
        lijnen: { kicker: lijnen(kicker), regel1: lijnen(regels[0]), regel2: lijnen(regels[1]), zin: lijnen(zin) },
        sw: document.documentElement.scrollWidth, iw: innerWidth,
      };
    });
    const t = `${taal} ${breedte}px`;
    eis(`${t}: kopje "${v.kicker}"`, schoon(r.kicker) === v.kicker);
    eis(`${t}: kop in twee regels "${v.kop.join(" / ")}"`, r.regels.length === 2 && r.regels.every((x, i) => schoon(x) === v.kop[i]));
    eis(`${t}: zin onder de kop`, schoon(r.zin) === v.zin);
    eis(`${t}: kop wit, slotpunten groen (#25D366)`, r.kopKleur === "rgb(255, 255, 255)" && r.regelKleur.every((c) => c === "rgb(255, 255, 255)") && r.punten.length === 2 && r.punten.every((c) => c === "rgb(37, 211, 102)"));
    eis(`${t}: kopje blauw #7cc8ec in kapitalen, letterafstand 0,08 tot 0,12 em, woordafstand 0,24 em`, r.kickerKleur === "rgb(124, 200, 236)" && r.kickerTt === "uppercase" && r.kickerLs >= 0.08 && r.kickerLs <= 0.12 && Math.abs(r.kickerWs - 0.24) < 0.005);
    eis(`${t}: hero zichtbaar na de in-animatie`, r.zicht === 1);
    if (breedte === 1440) eis(`${t}: elke zin van de kop op één regel`, r.lijnen.regel1.length === 1 && r.lijnen.regel2.length === 1);
    const wees = Object.entries(r.lijnen).filter(([, l]) => l.length > 1 && l.at(-1).replace(/[.]/g, " ").trim().split(/\s+/).length < 2).map(([k]) => k);
    eis(`${t}: geen weeswoord${wees.length ? ` (${wees.join(", ")})` : ""}`, r.regels.length && !wees.length);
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
