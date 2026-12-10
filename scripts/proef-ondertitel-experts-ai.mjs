// Proef ondertitel homepage (Marinus, 10 december 2026: "Deze is top voor beide").
// Onder de kop "From first talk, to a healthy company within 3 months." staat nu
// NL "Experts en AI die samen jouw bedrijf laten groeien." en EN "Experts and AI that grow your business together.",
// ter vervanging van "We help you implement AI in your current company and set up a new one that is healthy and
// scalable from day one." De kop zelf blijft ongewijzigd. In alle tien talen, zonder weeswoord op 1440 en 375 px.
// Rood op origin/main, groen op fix/ondertitel-experts-ai-20261210.
// Leest de bouw in dist/, dus eerst npm run build. PLAYWRIGHT_CORE en BROWSER_CHANNEL=chrome zoals de andere proeven.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const eisen = [];
const eis = (naam, ok) => eisen.push([naam, !!ok]);
const NB = " ";
const BRON = `Experts en AI die samen jouw bedrijf laten${NB}groeien.`;
const OUD_NL = "Wij helpen je AI te implementeren in je huidige bedrijf en een nieuw bedrijf gezond en schaalbaar op te zetten, vanaf dag één.";
const VERTAALD = {
  en: `Experts and AI that grow your business${NB}together.`,
  de: `Experten und AI, die gemeinsam Ihr Unternehmen wachsen${NB}lassen.`,
  fr: `Des experts et l’AI qui font grandir votre entreprise${NB}ensemble.`,
  es: `Expertos y AI que hacen crecer tu empresa${NB}juntos.`,
  it: `Esperti e AI che fanno crescere insieme la tua${NB}azienda.`,
  pt: `Especialistas e AI que, juntos, fazem crescer a sua${NB}empresa.`,
  pl: `Eksperci i AI, którzy razem rozwijają Twoją${NB}firmę.`,
  sv: `Experter och AI som tillsammans får ditt företag att${NB}växa.`,
  da: `Eksperter og AI, der sammen får din virksomhed til at${NB}vokse.`,
};
const ROUTE = { nl: "/nl/", en: "/", de: "/de/", fr: "/fr/", es: "/es/", it: "/it/", pt: "/pt/", pl: "/pl/", sv: "/sv/", da: "/da/" };
const VERWACHT = { nl: BRON, ...VERTAALD };
const KOP = { nl: "Van eerste gesprek naar een gezond bedrijf.Binnen 3 maanden.", en: "From first talk, to a healthy company within 3 months." };

// 1. Bron en woordenboeken.
const bron = readFileSync("proposal/HomeEnthousiast.tsx", "utf8");
eis("HomeEnthousiast: nieuwe ondertitel als bron", bron.includes(`<strong>${BRON}</strong>`));
eis("HomeEnthousiast: oude zin weg", !bron.includes(OUD_NL));
for (const [taal, zin] of Object.entries(VERTAALD)) {
  const w = JSON.parse(readFileSync(`proposal/i18n/${taal}.json`, "utf8"));
  eis(`${taal}: ondertitel vertaald ("${zin.replace(NB, " ")}")`, w[BRON.replace(NB, " ")] === zin); // sleutels zonder vaste spatie (context.ts normaliseert \s)
  eis(`${taal}: oude zin niet meer in het woordenboek`, !(OUD_NL in w));
}
const en = JSON.parse(readFileSync("proposal/i18n/en.json", "utf8"));
eis("en: geen \"healthy and scalable from day one\" meer", !Object.values(en).some((v) => /healthy and scalable from day one/.test(v)));

if (!existsSync("dist/index.html")) { console.error("Geen dist/: draai eerst npm run build."); process.exit(1); }

// 2. In de browser: alle tien talen op 1440 en 375 px.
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
const schoon = (s) => (s || "").replace(/[\s ]+/g, " ").trim();
try {
  for (const [taal, zin] of Object.entries(VERWACHT)) for (const breedte of [1440, 375]) {
    const context = await browser.newContext({ viewport: { width: breedte, height: 900 } });
    await context.route("**/*", (route) => (new URL(route.request().url()).origin === base ? route.continue() : route.abort()));
    const page = await context.newPage();
    await page.goto(`${base}${ROUTE[taal]}`);
    await page.waitForSelector(".sn-blij .sn-alg-uitleg strong", { timeout: 20000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2500);
    const r = await page.evaluate(() => {
      const el = document.querySelector(".sn-blij .sn-alg-uitleg strong");
      const kop = document.querySelector("#sn-blij-kop");
      if (!el) return null;
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const ws = []; let n;
      while ((n = w.nextNode())) { const re = /[^\s ]+( [^\s ]+)*/g; let m; while ((m = re.exec(n.data))) { const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); const b = rg.getClientRects()[0]; if (b && b.width) ws.push([Math.round(b.top), m[0]]); } }
      const L = []; for (const [t, x] of ws) { const l = L.find((l) => Math.abs(l.t - t) < 6); l ? l.w.push(x) : L.push({ t, w: [x] }); }
      return { tekst: el.textContent, kop: kop?.textContent, lijnen: L.map((l) => l.w.join(" ")), sw: document.documentElement.scrollWidth, iw: innerWidth };
    });
    const t = `${taal} ${breedte}px`;
    eis(`${t}: ondertitel op de pagina is "${schoon(zin)}"${r ? "" : " (niet gevonden)"}${r && schoon(r.tekst) !== schoon(zin) ? ` (nu "${schoon(r.tekst)}")` : ""}`, r && schoon(r.tekst) === schoon(zin));
    if (KOP[taal]) eis(`${t}: kop ongewijzigd`, r && (r.kop || "").replace(/[\s\u00a0]/g, "") === KOP[taal].replace(/[\s\u00a0]/g, ""));
    const laatste = r?.lijnen.at(-1) || "";
    eis(`${t}: geen weeswoord (${r?.lijnen.length || 0} regels, laatste "${schoon(laatste)}")`, r && (r.lijnen.length === 1 || schoon(laatste).split(" ").length >= 2));
    eis(`${t}: geen zijwaarts scrollen`, r && r.sw <= r.iw);
    if (process.env.SCHERM_MAP && (taal === "nl" || taal === "en")) await page.screenshot({ path: `${process.env.SCHERM_MAP}/ondertitel-${taal}-${breedte}.png` }).catch(() => {});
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
