// Proef nieuwe hoofdkop (Marinus, 4 december 2026): "From first talk, to a healthy company within 3 months."
// NL: "Van eerste gesprek naar een gezond bedrijf. Binnen 3 maanden." Vervangt "From idea to a healthy company.
// Profitable within 3 months." in alle tien talen, omdat de kop leidt naar een gesprek inplannen.
// Rood op origin/main (oude kop), groen op fix/kop-eerste-gesprek-20261204.
// Leest de bouw in dist/, dus eerst npm run build. PLAYWRIGHT_CORE en BROWSER_CHANNEL=chrome zoals de andere proeven.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const eisen = [];
const eis = (naam, ok) => eisen.push([naam, !!ok]);
const schoon = (s) => (s || "").replace(/\s+/g, " ").trim();

// Per taal de twee regels van de kop zoals ze op de pagina moeten staan. Engels is één zin met één slotpunt.
const KOP = {
  nl: ["Van eerste gesprek naar een gezond bedrijf.", "Binnen 3 maanden."],
  en: ["From first talk, to a healthy company", "within 3 months."],
  de: ["Vom ersten Gespräch zum gesunden Unternehmen.", "Innerhalb von 3 Monaten."],
  fr: ["Du premier échange à une entreprise saine.", "En 3 mois."],
  es: ["De la primera conversación a una empresa sana.", "En 3 meses."],
  it: ["Dalla prima conversazione a un’azienda sana.", "Entro 3 mesi."],
  pt: ["Da primeira conversa a uma empresa saudável.", "Em 3 meses."],
  pl: ["Od pierwszej rozmowy do zdrowej firmy.", "W 3 miesiące."],
  sv: ["Från första samtalet till ett friskt företag.", "Inom 3 månader."],
  da: ["Fra første samtale til en sund virksomhed.", "Inden for 3 måneder."],
};
const ROUTE = (taal) => (taal === "en" ? "/" : `/${taal}/`);
const OUD = /from idea|van idee|profitable within 3|winstgevend binnen 3/i;

// 1. Bron: de h1 en de negen woordenboeken.
const bron = readFileSync("proposal/HomeEnthousiast.tsx", "utf8");
const h1 = schoon((bron.match(/<h1 id="sn-blij-kop">([\s\S]*?)<\/h1>/) || [])[1]);
eis(`bron: h1 is de nieuwe NL-kop (nu "${h1}")`, h1 === `${KOP.nl[0]}<br />${KOP.nl[1]}`);
for (const taal of Object.keys(KOP).filter((t) => t !== "nl")) {
  const w = JSON.parse(readFileSync(`proposal/i18n/${taal}.json`, "utf8"));
  const v = KOP.nl.map((k) => schoon(w[k]));
  eis(`${taal}: woordenboek vertaalt beide regels ("${v.join(" | ")}")`, v[0] === KOP[taal][0] && v[1] === KOP[taal][1]);
}

if (!existsSync("dist/nl/index.html")) {
  console.error("Geen dist/nl/index.html: draai eerst npm run build.");
  process.exit(1);
}

// 2. In de browser: kop per taal op 1440 en 375 px, wit, groene slotpunten, geen weeswoord, geen oude kop meer.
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
try {
  for (const [taal, regels] of Object.entries(KOP)) for (const breedte of [1440, 375]) {
    const context = await browser.newContext({ viewport: { width: breedte, height: 900 } });
    await context.route("**/*", (route) => (new URL(route.request().url()).origin === base ? route.continue() : route.abort()));
    const page = await context.newPage();
    await page.goto(`${base}${ROUTE(taal)}`);
    await page.waitForSelector("#sn-blij-kop", { timeout: 20000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2500);
    const r = await page.evaluate(() => {
      const kop = document.querySelector("#sn-blij-kop");
      if (!kop) return null;
      const w = document.createTreeWalker(kop, NodeFilter.SHOW_TEXT); const ws = []; let n;
      while ((n = w.nextNode())) { const re = /[^\s ]+( [^\s ]+)*/g; let m; while ((m = re.exec(n.data))) { const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); const b = rg.getClientRects()[0]; if (b && b.width) ws.push([Math.round(b.top), m[0]]); } }
      const L = []; for (const [t, x] of ws) { const l = L.find((l) => Math.abs(l.t - t) < 6); l ? l.w.push(x) : L.push({ t, w: [x] }); }
      const hs = getComputedStyle(kop);
      const delen = []; let deel = "";
      for (const c of kop.childNodes) { if (c.nodeName === "BR") { delen.push(deel); deel = ""; } else deel += c.textContent; }
      delen.push(deel);
      return {
        delen, kleur: hs.color, ws: parseFloat(hs.wordSpacing) / parseFloat(hs.fontSize), ls: parseFloat(hs.letterSpacing) || 0,
        punten: [...kop.querySelectorAll(".sn-title-dot")].map((p) => getComputedStyle(p).color),
        lijnen: L.map((l) => l.w.join(" ")), html: document.body.innerText, sw: document.documentElement.scrollWidth, iw: innerWidth,
      };
    });
    const t = `${taal} ${breedte}px`;
    if (!r) { eis(`${t}: kop gevonden`, false); await context.close(); continue; }
    const punten = regels.join(" ").split(".").length - 1;
    eis(`${t}: kop "${regels.join(" / ")}" (nu "${r.delen.map(schoon).join(" / ")}")`, r.delen.length === 2 && schoon(r.delen[0]) === regels[0] && schoon(r.delen[1]) === regels[1]);
    eis(`${t}: kop wit, slotpunten groen #25D366 (${r.punten.length} van ${punten})`, r.kleur === "rgb(255, 255, 255)" && r.punten.length === punten && r.punten.every((c) => c === "rgb(37, 211, 102)"));
    eis(`${t}: geen negatieve letterafstand (${r.ls})`, r.ls >= 0);
    const wees = r.lijnen.length > 1 && r.lijnen.at(-1).replace(/[.,]/g, " ").trim().split(/\s+/).length < 2;
    eis(`${t}: geen weeswoord (${r.lijnen.join(" | ")})`, r.lijnen.length && !wees);
    const los = r.lijnen.filter((l) => /^[^\s.]{1,3}$/.test(l.trim()));
    eis(`${t}: geen kort woord alleen op een regel${los.length ? ` (${los.join(", ")})` : ""}`, !los.length);
    eis(`${t}: oude kop nergens meer zichtbaar`, !OUD.test(r.html));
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
